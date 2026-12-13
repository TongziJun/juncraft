# JUNCRAFT 活动积分服务（壳子）

给官网排行榜页面（<https://mc.juncraft.xyz/rank>）提供数据的后端壳子：

- 接收各玩法服（跑酷 / 小游戏）上报的积分；
- 聚合后对外提供排行榜 JSON（总榜 / 跑酷榜 / 小游戏榜）；
- 官网页面默认每 60 秒拉取一次，实现「实时更新」。

> 这是**壳子**：单进程 + 本地 JSON 文件持久化，够跑活动；正式上线前请按文末 TODO 加固。
> MC 服务器侧的插件以后再做，本服务只约定接口。
> 活动积分仅用于本次活动排名，与服务器金币 / 点券等货币无关，不可交易或兑换。

> 🔌 玩法服是 **LeviLamina + LSE** 插件时，请先看 [LSE-ADAPTER.md](LSE-ADAPTER.md)（队列上报 + 幂等 + XUID 适配）。

## 快速开始

```bash
cd rank-service
cp .env.example .env          # 改里面的 RANK_TOKEN
node --env-file=.env server.js
# 或者：RANK_TOKEN=xxx node server.js
```

默认监听 `0.0.0.0:8787`，数据写到 `data/scores.json`（首次运行自动创建）。

自测：

```bash
# 上报 5 分（parkour）
curl -X POST http://127.0.0.1:8787/api/points \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <你的 RANK_TOKEN>" \
  -d '{"player":"Tongzi_Jun","board":"parkour","delta":5,"reason":"跑酷第1名"}'

# 读排行榜
curl http://127.0.0.1:8787/api/leaderboard
```

## 接口

### `POST /api/points` — 上报积分

请求头：`Authorization: Bearer <RANK_TOKEN>`

单个：

```json
{ "player": "Tongzi_Jun", "board": "parkour", "delta": 5, "reason": "跑酷第1名", "eventId": "evt-20270205-0001", "xuid": "2535000000001" }
```

批量（数组，最多 200 条）：

```json
[
  { "player": "A", "board": "parkour", "delta": 5 },
  { "player": "B", "board": "minigame", "delta": 3 }
]
```

- `board`：只能是 `parkour` / `minigame`
- `delta`：整数，可为负（用于纠错），累加结果不会小于 0
- `player`：1~32 字符，允许中英文、数字、`_ . - *`
- `eventId`（推荐）：唯一事件 ID，7 天内同一个 ID 只记一次 → **插件重试/队列重投不会重复加分**
- `xuid`（可选）：基岩版玩家 XUID，会随玩家记录保存，便于多服身份对齐

返回：

```json
{
  "ok": true,
  "count": 1,
  "results": [{ "player": "Tongzi_Jun", "board": "parkour", "before": 0, "after": 5, "total": 5, "duplicate": false }]
}
```

### `GET /api/leaderboard` — 排行榜（官网页面用）

```json
{
  "updatedAt": "2027-02-05T21:30:00.000Z",
  "boards": {
    "overall":  [{ "name": "Tongzi_Jun", "parkour": 5, "minigame": 0, "total": 5 }],
    "parkour":  [{ "name": "Tongzi_Jun", "score": 5 }],
        "minigame": []
  }
}
```

已按分数从高到低排好；分榜只包含该榜分数 > 0 的玩家。

### `GET /api/players/:name` — 单个玩家

```json
{ "name": "Tongzi_Jun", "scores": { "parkour": 5, "minigame": 0 }, "total": 5, "xuid": "2535000000001" }
```

### `GET /health` — 健康检查

```json
{ "ok": true, "service": "juncraft-rank", "players": 3, "updatedAt": "...", "uptime": 42 }
```

## 环境变量

| 变量 | 默认值 | 说明 |
|:---|:---|:---|
| `PORT` | `8787` | 监听端口 |
| `HOST` | `0.0.0.0` | 监听地址 |
| `RANK_TOKEN` | 空 | 上报令牌；**为空则拒绝所有上报**（只读模式） |
| `DATA_FILE` | `./data/scores.json` | 数据文件路径 |
| `CORS_ORIGIN` | `*` | 允许跨域的来源，建议设为 `https://mc.juncraft.xyz` |
| `RATE_LIMIT_PER_MIN` | `120` | 单 IP 每分钟上报次数上限 |

## 部署

**方式一：直接跑 Node**（需要 Node ≥ 18，无需安装依赖）

```bash
RANK_TOKEN=xxx DATA_FILE=/var/lib/juncraft-rank/scores.json node server.js
```

建议放到活动服所在机器 / 一台常开的服务器上，用 systemd / pm2 / 宝塔守护进程托管。

**方式二：Docker**

```bash
docker build -t juncraft-rank .
docker run -d --name juncraft-rank -p 8787:8787 \
  -e RANK_TOKEN=xxx -e CORS_ORIGIN=https://mc.juncraft.xyz \
  -v $(pwd)/data:/app/data juncraft-rank
```

> 公网暴露时建议放在 Nginx / Caddy 后面，走 HTTPS，并限制 `/api/points` 只对内网或指定 IP 开放。

## 官网如何接上

两种方式，任选其一：

1. **静态快照**（零后端）：定时把 `GET /api/leaderboard` 的结果写进仓库的 `public/rank/data.json` 并提交，CI 自动发布。适合人少、实时性要求不高。
2. **实时接口**：在 GitHub 仓库的 **Variables** 里加 `RANK_DATA_URL=https://<你的域名>/api/leaderboard`，工作流构建时会把它写进 `themeConfig.rank.dataUrl`，页面每 60 秒拉一次。

接口需允许跨域（本服务默认已加 CORS 头）。

## MC 插件侧约定（以后实现）

各玩法服插件在玩家按规则获得积分时调用一次上报即可：

```text
玩家完成跑酷第 1 名 → POST /api/points { player, board: "parkour", delta: 5, reason: "跑酷第1名" }
小游戏名次     → POST /api/points { player, board: "minigame", delta: 6, reason: "小游戏名次" }
小游戏单局第 2 名   → POST /api/points { player, board: "minigame", delta: 4, reason: "小游戏-抢凳子" }
```

建议：

- 插件侧做**本地队列 + 重试**，网络抖动时不要丢分；
- 上报带唯一 `reason` + 时间戳便于事后排查（当前壳子只记日志）；
- 纠错用负 `delta`，不要直接改文件。

## TODO（正式上线前）

- [ ] 持久化换成 SQLite / MySQL（带事务）
- [ ] 上报写审计日志表（玩家、分值、原因、时间、来源服务器）
- [ ] 每个玩法服一个独立令牌，便于按服限流与吊销
- [ ] 幂等键（防止插件重试导致重复加分）
- [ ] 管理接口：查询玩家、手工纠错、导出 CSV
- [ ] 部署在 HTTPS 后并限制来源 IP
- [ ] 可选：接一个定时任务把快照写回仓库（静态快照模式）
