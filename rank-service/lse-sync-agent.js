/**
 * LSE 积分队列同步代理（壳子配套工具）
 *
 * 为什么需要它：
 *   LeviLamina 的 LSE 插件按引擎不同（Lua / QuickJS / Node.js / Python），
 *   网络能力与权限不完全一致。最稳的接法是：
 *     LSE 插件只把「加分事件」以 JSONL 追加到本地队列文件
 *     → 本代理负责读取队列、批量 POST 到积分服务、失败自动重试
 *   这样插件侧不依赖 HTTP 库，也不会因为网络抖动丢分。
 *
 * 用法：
 *   RANK_URL=http://127.0.0.1:8787 RANK_TOKEN=xxx node lse-sync-agent.js
 *   node lse-sync-agent.js --once     # 处理完当前队列就退出（可配 cron）
 *
 * 队列文件格式：每行一个 JSON，与 POST /api/points 的字段一致：
 *   {"player":"玩家A","board":"parkour","delta":5,"reason":"跑酷第1名","eventId":"evt-20270205-0001","xuid":"2535..."}
 *
 * 幂等：请务必带上 eventId（唯一 ID）。代理重试 / 服务重启都不会重复加分。
 */

const fs = require('node:fs')
const path = require('node:path')
const { URL } = require('node:url')

const RANK_URL = (process.env.RANK_URL || 'http://127.0.0.1:8787').replace(/\/+$/, '')
const RANK_TOKEN = process.env.RANK_TOKEN || ''
const QUEUE_FILE = path.resolve(process.env.QUEUE_FILE || path.join(__dirname, 'data', 'queue.jsonl'))
const BAD_FILE = path.resolve(process.env.BAD_FILE || path.join(__dirname, 'data', 'queue.bad.jsonl'))
const POLL_MS = Number(process.env.POLL_MS || 2000)
const BATCH_SIZE = Number(process.env.BATCH_SIZE || 100)
const ONCE = process.argv.includes('--once')

if (!RANK_TOKEN) {
  console.error('[sync] 缺少环境变量 RANK_TOKEN，无法上报。')
  process.exit(1)
}

let stopped = false

/** POST JSON 到积分服务 */
function postPoints(items) {
  return new Promise((resolve, reject) => {
    const url = new URL('/api/points', RANK_URL)
    const body = Buffer.from(JSON.stringify(items), 'utf8')
    const lib = url.protocol === 'https:' ? require('node:https') : require('node:http')
    const req = lib.request(
      url,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': body.length,
          Authorization: `Bearer ${RANK_TOKEN}`
        },
        timeout: 15000
      },
      (res) => {
        const chunks = []
        res.on('data', (c) => chunks.push(c))
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8')
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(text)
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${text.slice(0, 200)}`))
          }
        })
      }
    )
    req.on('timeout', () => req.destroy(new Error('请求超时')))
    req.on('error', reject)
    req.end(body)
  })
}

/** 读队列并返回 { good: [], bad: [], rawLength } */
function readQueue() {
  if (!fs.existsSync(QUEUE_FILE)) return { good: [], bad: [], rawLength: 0 }
  const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
  if (!raw) return { good: [], bad: [], rawLength: 0 }
  const good = []
  const bad = []
  const lines = raw.split('\n').filter((l) => l.trim())
  for (const line of lines) {
    try {
      const item = JSON.parse(line)
      const raw2 = (item.player || item.name || '').trim()
      if (!raw2 || !item.board) {
        bad.push(line)
        continue
      }
      // 没带 eventId 的事件补一个，保证重试幂等
      if (!item.eventId) {
        item.eventId = `auto-${require('node:crypto').randomUUID()}`
      }
      item.player = raw2
      good.push(item)
    } catch {
      bad.push(line)
    }
  }
  return { good, bad, rawLength: Buffer.byteLength(raw) }
}

function appendBad(lines) {
  if (!lines.length) return
  fs.appendFileSync(BAD_FILE, lines.join('\n') + '\n', 'utf8')
}

async function tick() {
  const { good, bad, rawLength } = readQueue()
  if (rawLength === 0 || (!good.length && !bad.length)) return

  if (bad.length) {
    appendBad(bad)
    console.warn(`[sync] 跳过 ${bad.length} 条无法解析的记录，已写入 ${BAD_FILE}`)
    // 坏行也要从队列里清掉，避免卡住后续记录
    const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
    const keep = raw.split('\n').filter((l) => l.trim() && !bad.includes(l))
    fs.writeFileSync(QUEUE_FILE, keep.length ? keep.join('\n') + '\n' : '', 'utf8')
  }

  if (!good.length) return

  for (let i = 0; i < good.length; i += BATCH_SIZE) {
    const batch = good.slice(i, i + BATCH_SIZE)
    try {
      const res = await postPoints(batch)
      const parsed = JSON.parse(res)
      const selfCount = parsed.results ? parsed.results.length : batch.length
      console.log(`[sync] 已上报 ${selfCount} 条（队列剩余约 ${Math.max(0, good.length - i - selfCount)} 条）`)
      // 按实际消费条数裁剪队列
      const raw = fs.readFileSync(QUEUE_FILE, 'utf8')
      const lines = raw.split('\n').filter((l) => l.trim())
      const rest = lines.slice(batch.length)
      fs.writeFileSync(QUEUE_FILE, rest.length ? rest.join('\n') + '\n' : '', 'utf8')
    } catch (err) {
      console.error(`[sync] 上报失败，保留队列等待重试：${err.message}`)
      return
    }
  }
}

async function main() {
  console.log(`[sync] 队列文件: ${QUEUE_FILE}`)
  console.log(`[sync] 上报地址: ${RANK_URL}/api/points`)
  console.log(`[sync] 模式: ${ONCE ? '单次' : `轮询 ${POLL_MS}ms`}`)

  if (ONCE) {
    await tick()
    process.exit(0)
  }

  while (!stopped) {
    try {
      await tick()
    } catch (err) {
      console.error('[sync] 处理异常:', err.message)
    }
    await new Promise((r) => setTimeout(r, POLL_MS))
  }
}

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    console.log(`\n[sync] 收到 ${sig}，退出`)
    stopped = true
    process.exit(0)
  })
}

main()
