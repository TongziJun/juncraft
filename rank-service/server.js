/**
 * JUNCRAFT 活动积分服务（壳子 / skeleton）
 *
 * 作用：接收各玩法服（跑酷 / 狼人杀 / 小游戏）上报的积分，聚合后对外提供排行榜 JSON，
 *      供官网 /rank 页面实时读取。
 *
 * 无第三方依赖，Node.js ≥ 18 直接运行：
 *   RANK_TOKEN=xxx node server.js
 *   node --env-file=.env server.js
 *
 * 接口：
 *   GET  /health                     健康检查
 *   GET  /api/leaderboard            排行榜 JSON（官网页面用这个）
 *   GET  /api/players/:name          单个玩家积分
 *   POST /api/points                 上报积分（需要 Bearer Token），支持单个或数组批量
 *
 * 重要：这是「壳子」，持久化用的是本地 JSON 文件，单进程即可；
 *      正式上线前请按 TODO 换成数据库 / 加审计日志 / 加正式鉴权。
 */

const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')

const PORT = Number(process.env.PORT || 8787)
const HOST = process.env.HOST || '0.0.0.0'
const RANK_TOKEN = process.env.RANK_TOKEN || ''
const DATA_FILE = path.resolve(process.env.DATA_FILE || path.join(__dirname, 'data', 'scores.json'))
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*'
const RATE_LIMIT_PER_MIN = Number(process.env.RATE_LIMIT_PER_MIN || 120)

/** 允许上报的榜单 */
const BOARDS = ['parkour', 'werewolf', 'minigame']

/** 内存态：{ updatedAt, players: { [name]: { parkour, werewolf, minigame, xuid? } }, seen: { [eventId]: ts } } */
let store = { updatedAt: null, players: {}, seen: {} }
let writeQueue = Promise.resolve()
const rateBuckets = new Map()

/** 幂等去重窗口：同一个 eventId 在 7 天内只记一次 */
const IDEMPOTENCY_TTL_MS = 7 * 24 * 60 * 60 * 1000

/* ------------------------------- 存储 ------------------------------- */

function loadStore() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && parsed.players && typeof parsed.players === 'object') {
      store = {
        updatedAt: parsed.updatedAt || null,
        players: parsed.players,
        seen: parsed.seen && typeof parsed.seen === 'object' ? parsed.seen : {}
      }
      pruneSeen()
    }
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.warn(`[rank] 读取数据文件失败，将以空数据启动：${err.message}`)
    }
  }
}

/** 清理过期的幂等记录 */
function pruneSeen() {
  const now = Date.now()
  for (const [key, ts] of Object.entries(store.seen)) {
    if (!ts || now - ts > IDEMPOTENCY_TTL_MS) delete store.seen[key]
  }
}

/** 串行写盘，避免并发写坏文件（TODO: 生产环境换数据库） */
function persist() {
  writeQueue = writeQueue.then(async () => {
    const dir = path.dirname(DATA_FILE)
    await fs.promises.mkdir(dir, { recursive: true })
    const tmp = `${DATA_FILE}.${process.pid}.tmp`
    await fs.promises.writeFile(tmp, JSON.stringify(store, null, 2), 'utf8')
    await fs.promises.rename(tmp, DATA_FILE)
  })
  return writeQueue
}

/* ----------------------------- 排行榜计算 ----------------------------- */

function totalOf(scores) {
  return BOARDS.reduce((sum, b) => sum + (Number(scores[b]) || 0), 0)
}

function buildBoards() {
  const names = Object.keys(store.players)
  const rows = names.map((name) => {
    const s = store.players[name] || {}
    return {
      name,
      parkour: Number(s.parkour) || 0,
      werewolf: Number(s.werewolf) || 0,
      minigame: Number(s.minigame) || 0,
      total: totalOf(s)
    }
  })

  const byTotal = [...rows].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name))
  const boards = {
    overall: byTotal.map((r) => ({
      name: r.name,
      parkour: r.parkour,
      werewolf: r.werewolf,
      minigame: r.minigame,
      total: r.total
    }))
  }
  for (const board of BOARDS) {
    boards[board] = [...rows]
      .filter((r) => r[board] > 0)
      .sort((a, b) => b[board] - a[board] || a.name.localeCompare(b.name))
      .map((r) => ({ name: r.name, score: r[board] }))
  }
  return boards
}

/* ------------------------------- 工具 ------------------------------- */

function json(res, status, body) {
  const text = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(text),
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Cache-Control': 'no-store'
  })
  res.end(text)
}

function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error('请求体过大'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (!chunks.length) return resolve(null)
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        reject(new Error('JSON 解析失败'))
      }
    })
    req.on('error', reject)
  })
}

function safeEqual(a, b) {
  const ba = Buffer.from(String(a))
  const bb = Buffer.from(String(b))
  if (ba.length !== bb.length) return false
  return crypto.timingSafeEqual(ba, bb)
}

function checkToken(req) {
  if (!RANK_TOKEN) return false // 未配置令牌时拒绝所有写入
  const header = req.headers.authorization || ''
  const match = header.match(/^Bearer\s+(.+)$/i)
  return Boolean(match) && safeEqual(match[1].trim(), RANK_TOKEN)
}

function rateLimited(ip) {
  const now = Date.now()
  const bucket = rateBuckets.get(ip) || { windowStart: now, count: 0 }
  if (now - bucket.windowStart > 60_000) {
    bucket.windowStart = now
    bucket.count = 0
  }
  bucket.count += 1
  rateBuckets.set(ip, bucket)
  return bucket.count > RATE_LIMIT_PER_MIN
}

/** 校验并规整一条上报 */
function normalizePoint(input) {
  if (!input || typeof input !== 'object') throw new Error('缺少积分数据')
  const name = String(input.player || input.name || '').trim()
  if (!name || name.length > 32) throw new Error('player 需为 1~32 字符')
  if (!/^[\w\u4e00-\u9fa5.\-*]+$/.test(name)) throw new Error('player 含非法字符')
  const board = String(input.board || '')
  if (!BOARDS.includes(board)) throw new Error(`board 只能是 ${BOARDS.join(' / ')}`)
  const delta = Number(input.delta)
  if (!Number.isFinite(delta) || !Number.isInteger(delta)) throw new Error('delta 需为整数')
  if (Math.abs(delta) > 1_000_000) throw new Error('delta 超出允许范围')
  const eventId = input.eventId ? String(input.eventId).slice(0, 64) : ''
  const xuid = input.xuid ? String(input.xuid).slice(0, 32) : ''
  return { name, board, delta, reason: String(input.reason || '').slice(0, 120), eventId, xuid }
}

function applyPoint({ name, board, delta, reason, eventId, xuid }) {
  // 幂等：插件重试 / 队列重投同一事件时只记一次
  if (eventId && store.seen[eventId]) {
    console.log(`[rank] 跳过重复事件 ${eventId}`)
    return { player: name, board, duplicate: true }
  }

  const player = store.players[name] || { parkour: 0, werewolf: 0, minigame: 0 }
  const before = Number(player[board]) || 0
  const after = Math.max(0, before + delta)
  player[board] = after
  if (xuid) player.xuid = xuid // 记录 XUID，便于多服身份对齐
  store.players[name] = player
  store.updatedAt = new Date().toISOString()
  if (eventId) store.seen[eventId] = Date.now()
  // TODO: 正式环境把这条写进审计日志（谁在什么时候加了多少分）
  console.log(
    `[rank] +${delta} ${board} -> ${name} (${before} => ${after})` +
      `${xuid ? ` | xuid=${xuid}` : ''}${reason ? ` | ${reason}` : ''}`
  )
  return { player: name, board, before, after, total: totalOf(player), duplicate: false }
}

/* ------------------------------- 路由 ------------------------------- */

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  const { pathname } = url

  if (req.method === 'OPTIONS') {
    json(res, 204, {})
    return
  }

  if (req.method === 'GET' && (pathname === '/health' || pathname === '/')) {
    json(res, 200, {
      ok: true,
      service: 'juncraft-rank',
      players: Object.keys(store.players).length,
      updatedAt: store.updatedAt,
      uptime: Math.round(process.uptime())
    })
    return
  }

  if (req.method === 'GET' && pathname === '/api/leaderboard') {
    json(res, 200, { updatedAt: store.updatedAt, boards: buildBoards() })
    return
  }

  if (req.method === 'GET' && pathname.startsWith('/api/players/')) {
    const name = decodeURIComponent(pathname.slice('/api/players/'.length))
    const scores = store.players[name]
    if (!scores) {
      json(res, 404, { ok: false, error: '没有这个玩家的积分记录' })
      return
    }
    json(res, 200, {
      name,
      scores: { parkour: scores.parkour || 0, werewolf: scores.werewolf || 0, minigame: scores.minigame || 0 },
      total: totalOf(scores),
      ...(scores.xuid ? { xuid: scores.xuid } : {})
    })
    return
  }

  if (req.method === 'POST' && pathname === '/api/points') {
    const ip = req.socket.remoteAddress || 'unknown'
    if (rateLimited(ip)) {
      json(res, 429, { ok: false, error: '上报过于频繁，请稍后重试' })
      return
    }
    if (!RANK_TOKEN) {
      json(res, 503, { ok: false, error: '服务端未配置 RANK_TOKEN，暂不接受上报' })
      return
    }
    if (!checkToken(req)) {
      json(res, 401, { ok: false, error: '鉴权失败' })
      return
    }
    let body
    try {
      body = await readBody(req)
    } catch (err) {
      json(res, 400, { ok: false, error: err.message })
      return
    }
    try {
      const list = Array.isArray(body) ? body : [body]
      if (list.length === 0 || list.length > 200) throw new Error('单次上报条数需在 1~200 之间')
      const results = list.map((item) => applyPoint(normalizePoint(item)))
      pruneSeen()
      await persist()
      json(res, 200, { ok: true, count: results.length, results })
    } catch (err) {
      json(res, 400, { ok: false, error: err.message })
    }
    return
  }

  json(res, 404, { ok: false, error: '接口不存在' })
}

/* ------------------------------- 启动 ------------------------------- */

loadStore()
const server = http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    console.error('[rank] 未处理的错误:', err)
    try {
      json(res, 500, { ok: false, error: '服务内部错误' })
    } catch {
      /* ignore */
    }
  })
})

server.listen(PORT, HOST, () => {
  console.log(`[rank] 积分服务已启动: http://${HOST}:${PORT}`)
  console.log(`[rank] 数据文件: ${DATA_FILE}`)
  console.log(`[rank] 上报鉴权: ${RANK_TOKEN ? '已启用' : '未配置 RANK_TOKEN（只读模式）'}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    console.log(`\n[rank] 收到 ${signal}，正在关闭…`)
    writeQueue.finally(() => server.close(() => process.exit(0)))
  })
}
