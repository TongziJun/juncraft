# LSE（LegacyScriptEngine）插件适配说明

活动服的玩法服大概率是 **LeviLamina + LSE 插件**（Lua / QuickJS / Node.js / Python 引擎）。
LSE 各引擎的 HTTP 能力、权限和 `io` 支持并不一致，所以这里给两条接法，**推荐 A**。

---

## 接法 A（推荐）：插件写队列文件 + 本代理上报

```
LSE 插件（任意引擎）            lse-sync-agent.js                rank-service
   加分 → 追加 JSONL 队列行  →   轮询读取 / 批量上报 / 失败重试  →   POST /api/points
```

**好处**

- 插件侧只需要「往文件追加一行」，不依赖 HTTP 库，换引擎也不用改玩法逻辑；
- 网络抖动、积分服务重启都不会丢分（代理保留队列、自动重试）；
- 队列处理有幂等（见下），重复上报不会重复加分。

**队列文件格式**（每行一个 JSON，UTF-8）：

```json
{"player":"玩家A","board":"parkour","delta":5,"reason":"跑酷第1名","eventId":"evt-20270205-0001","xuid":"2535000000001"}
{"player":"玩家B","board":"minigame","delta":6,"reason":"狼人阵营胜利","eventId":"evt-20270205-0002","xuid":"2535000000002"}
```

| 字段 | 必填 | 说明 |
|:---|:---:|:---|
| `player` | ✅ | 游戏内玩家名（排行榜显示名） |
| `board` | ✅ | `parkour` / `minigame` |
| `delta` | ✅ | 正整数加分；纠错用负整数 |
| `reason` | 推荐 | 加分原因，便于排查（如「跑酷第1名」） |
| `eventId` | **强烈推荐** | 唯一事件 ID；服务端 7 天内去重，代理会为缺失的行自动补 |
| `xuid` | 可选 | 基岩版 XUID，便于多服身份对齐 |

**插件侧示例（伪代码，按引擎 API 调整）**

```lua
-- LSE Lua 引擎示例：玩家拿到跑酷第 1 名
local QUEUE = "/opt/juncraft/rank-service/data/queue.jsonl"

local function award_points(playerName, xuid, board, delta, reason)
    local eventId = string.format("evt-%s-%s", os.time(), math.random(100000, 999999))
    local line = string.format(
        '{"player":"%s","board":"%s","delta":%d,"reason":"%s","eventId":"%s","xuid":"%s"}\n',
        playerName, board, delta, reason, eventId, xuid or ""
    )
    local f = assert(io.open(QUEUE, "a"))
    f:write(line)
    f:close()
end

award_points("玩家A", "2535000000001", "parkour", 5, "跑酷第1名")
```

```js
// LSE Node.js / QuickJS 引擎示例
const fs = require('fs')
const QUEUE = '/opt/juncraft/rank-service/data/queue.jsonl'

function awardPoints(playerName, xuid, board, delta, reason) {
  const line = JSON.stringify({
    player: playerName,
    board,
    delta,
    reason,
    xuid,
    eventId: `evt-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
  })
  fs.appendFileSync(QUEUE, line + '\n', 'utf8')
}
```

> 若你们的 LSE 版本限制了文件写入，可改用 `ll` / `ll.import` 暴露的文件 API，或让 LSE 插件直接走接法 B。

**启动代理**（与服务同机、或能访问队列文件与积分服务的机器均可）：

```bash
RANK_URL=http://127.0.0.1:8787 \
RANK_TOKEN=<同一个令牌> \
QUEUE_FILE=/opt/juncraft/rank-service/data/queue.jsonl \
node lse-sync-agent.js

# 或交给 cron / 定时任务单次处理：
node lse-sync-agent.js --once
```

建议用 systemd / pm2 / 宝塔守护进程托管，开机自启。

---

## 接法 B：LSE 插件直接 POST

只有 **Node.js 引擎**（能用内置 `http`/`https`）时推荐；QuickJS / Lua / Python 引擎请优先用接法 A。

```js
const http = require('http')

function report(point) {
  const body = JSON.stringify(point)
  const req = http.request(
    {
      host: '127.0.0.1',
      port: 8787,
      path: '/api/points',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        Authorization: 'Bearer ' + process.env.RANK_TOKEN
      }
    },
    (res) => res.resume()
  )
  req.on('error', () => {
    /* 失败就写队列，交给 lse-sync-agent 补传 —— 两条接法可以混用 */
  })
  req.end(body)
}
```

---

## 幂等与重试（重要）

- 每条加分事件**必须带 `eventId`**（建议 `evt-<时间戳>-<随机>` 或「房间号+局数+名次」这类可复现的 ID）；
- 服务端保存最近 7 天的 `eventId`，重复请求返回 `duplicate: true` 且不再加分；
- 代理收到失败（非 2xx / 网络错误）会**保留队列**，下一轮自动重试；
- 因此「代理重试 + 服务重启」都不会导致重复加分或丢分。

## 多服与身份

- 排行榜按 `player`（游戏内名字）聚合；同一玩家在不同服名字一致即可自动合并；
- 传 `xuid` 便于后续做改名/跨服身份对齐（当前壳子只保存最近一次上报的 XUID）；
- 三个服建议共用同一个积分服务与同一个 `RANK_TOKEN`；如需按服限流/吊销，可后续改成每服一个令牌（见 TODO）。

## 与官网排行榜的关系

代理上报成功后，`GET /api/leaderboard` 立即反映新分数；官网 `/rank` 页面默认每 60 秒拉取一次。
