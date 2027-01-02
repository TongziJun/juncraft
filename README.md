# JUNCRAFT 官网源码

菌工艺（JUNCRAFT）官方网站：<https://mc.juncraft.xyz>

当前站点主题：**2027 新年庆典**（限时特别活动），使用 [VitePress](https://vitepress.dev) 构建，托管在 GitHub Pages（自定义域名 `mc.juncraft.xyz`）。

- 活动服务器：`110.42.109.24`，端口 `42001`，基岩版 Minecraft 1.26.60

## 目录结构

```
.
├── .github/workflows/deploy.yml   # 自动构建与部署工作流
├── .vitepress/
│   ├── config.mjs                 # 站点配置：标题、导航、侧边栏、搜索、页脚、404
│   ├── data/guide.mjs             # 游戏指南单一数据源：三服、11 个游戏、指令表、新手清单
│   └── theme/
│       ├── index.js               # 主题入口（注册全局组件）
│       ├── style.css              # 新年主题：中国红 + 鎏金配色与节日元素
│       ├── guide.css              # 游戏指南页面公共样式
│       └── components/
│           ├── NewYearBanner.vue  # 全站顶部庆典横幅
│           ├── Countdown.vue      # 庆典倒计时组件
│           ├── RankBoard.vue      # 活动积分榜（小游戏榜 + 自动刷新）
│           ├── CopyValue.vue      # 点击复制
│           ├── CommandTable.vue   # 可搜索/分类筛选/复制的指令表
│           ├── GameCards.vue      # 小游戏图鉴（按人数分组筛选）
│           ├── ServerCards.vue    # 三服服务器卡片
│           ├── GuideDirectory.vue # 指南首页分类目录
│           ├── GuideChecklist.vue # 新手清单（localStorage 本地进度）
│           └── GuideMeta.vue      # 页脚「核对日期」说明
├── public/                        # 静态资源（原样拷贝到站点根目录）
│   ├── images/                    # 站点图片（本地化，不依赖外部图床）
│   ├── rank/data.json             # 积分榜数据（默认静态快照，可换成外部接口）
│   ├── die.html                   # 旧「停服公告」地址 → /event 的重定向
│   ├── features.html              # 旧「三服特色」地址 → 游戏指南三服介绍
│   ├── player-rules.html          # 旧「玩家规则」地址 → 游戏规则玩家大会指南
│   ├── CNAME                      # 自定义域名
│   └── .nojekyll                  # 关闭 Jekyll 处理
├── index.md                       # 首页（庆典主题）
├── event.md                       # ⭐ 庆典活动页：流程 / 规则 / 奖励
├── rank.md                        # 小游戏积分榜页面
├── join.md                        # 服务器连接指南（110.42.109.24:42001）
├── guide/                         # 游戏指南（29 页）
│   ├── index.md                   # 游戏指南总览 / 路线卡 / 分类目录
│   ├── lobby.md                   # 大厅指南
│   ├── survival/                  # 生存服 12 页（入门、指令、经济、领地、公会、社交、行为日志、玩法等）
│   ├── minigame/                  # 小游戏总览 + games/ 下 11 个玩法详情页
│   ├── webhub.md                  # 玩家面板（WebHub）
│   ├── faq.md                     # 常见问题（现象→原因→解决）
│   └── cheatsheet.md              # 一页速查卡
├── notice.md, tos.md, optos.md    # 公告、游戏规则与管理规范
├── lj.md, team.md, picture.md     # 链接公示 / 管理团队 / 往昔影像
├── zanzhu.md, builder.md          # 赞助榜 / 田园筑梦建筑激励计划
├── rank-service/                  # 积分服务壳子（Node.js）：服务端 + LSE 队列同步代理 + 接入文档
├── package.json
└── package-lock.json
```

## 如何补充庆典内容（重点）

**只需要改 `event.md`**，结构与占位都搭好了：

| 想补什么 | 在 `event.md` 里找 |
|---|---|
| 活动时间 / 开场时间 | 「活动概览」表格的 `活动时间` 行，以及顶部倒计时 |
| 流程与时间表 | 「🗓️ 活动流程」表格，把 `待定` 换成具体时间与环节 |
| 每个玩法的规则 | 「🎮 活动玩法与规则」下四个小节，逐条补充 |
| 奖励清单 | 「🏆 奖励设置」表格 |
| 更新记录 | 「🗒️ 更新日志」追加一行 |

**改倒计时时间**：`event.md` 顶部这一行，两个参数分别是机器可读时间和页面上显示的时间文案：

```md
<Countdown target="2027-02-05T19:30:00+08:00" date-text="2027.02.05 19:30" label="预计开服（除夕）" />
```

**改服务器地址/端口**：`join.md` 与首页 `index.md`（特性卡「服务器信息」、tagline），以及 `.vitepress/theme/components/NewYearBanner.vue`、`.vitepress/config.mjs` 的 `description`。

**新增页面**：新建 `xxx.md`，再到 `config.mjs` 的 `nav` / `sidebar` 里加一项即可。

## 游戏指南维护（改服务端后请看这里）

指南页在 `guide/`，由两部分组成：

1. **数据**：`.vitepress/data/guide.mjs` 里的 `servers`（三服地址/端口/人数）、`games`（11 个游戏与人数分组）、
   `commands`（生存服指令表）、`checklist`（新手清单）。端口、游戏名单、指令等优先改这里，
   相关页面与组件会自动跟着变。
2. **页面**：`guide/` 下的 Markdown。改了服务端玩法/价格/规则后，同步改对应页面里的说明文字。

**核对日期**：`guide.mjs` 顶部的 `verifiedAt`（当前 `2027-01-02`）会显示在每个指南页底部的 `<GuideMeta />` 里。
每次核对完服务端配置后记得更新它。

**容易写错的当前入口**：`/hub`、`/wallet`、`/rp` 已停用；回大厅用 `/servers` 的跨服菜单，经济用 `/moneysystem`，红包用 `/redpacket`。
玩家互传统一走 `/tpa`，PVP 用 `/pvp`。修改玩法说明时，先对照 `servers/` 下的当前配置与源码，再同步 `guide.mjs` 与对应页面。

**不要公开的内容**：管理指令（如 `/fear:startgame`、`fear:dev`、`fear:reloadmap`、`/backup`、`/restore`）、
内部端口（9001 / 8787 / 8788 / 9010）、ConnectKey/Token、服务器文件路径、rank-service 接入文档。
`config.mjs` 的 `srcExclude` 已把 `rank-service/**` 排除在站点构建外。

**新增小游戏**：在 `guide.mjs` 的 `games` 里加一条（`id`、`name`、`en`、`players`、`minPlayers`、`groups`、`tags`、
`summary`、`path`），新建 `guide/minigame/games/<id>.md`，并在 `config.mjs` 的 `guideSidebar` 里加链接。

**新增/修改组件**：组件在 `.vitepress/theme/components/`，注册在 `.vitepress/theme/index.js` 的 `enhanceApp` 里，
页面里直接写 `<CopyValue text="..." />` 这样的标签即可。

**改完验证**：`node node_modules/vitepress/bin/vitepress.js build`（本机可用 `_tools\\node\\node-v22.12.0-win-x64\\node.exe`），
确认构建通过；本地 `docs:preview` 逐页看一遍桌面与手机宽度。

## 活动积分排行榜接入

榜单页面 `/rank` 由 `RankBoard.vue` 渲染，数据源可配置（`config.mjs` → `themeConfig.rank`）：

```js
rank: {
  // 优先读环境变量 RANK_DATA_URL（GitHub 仓库 Variables 配置），否则用静态快照
  dataUrl: process.env.RANK_DATA_URL || '/rank/data.json',
  refreshMs: 60000 // 页面自动刷新间隔（毫秒）
}
```

积分服务（接收各服上报、输出排行榜 JSON）的壳子在 `rank-service/` 目录，使用方式见 [rank-service/README.md](rank-service/README.md)。

> 活动积分只用于本次活动排名与奖励评定，**不是服务器货币**，不可交易或兑换。

### 数据格式

接口 / 文件需返回如下 JSON（`overall` 用于总榜，其余三个用于分榜；分数按名次排序由后端排好）：

```json
{
  "updatedAt": "2027-02-05T21:30:00+08:00",
  "boards": {
    "overall":  [{ "name": "玩家A", "parkour": 12, "minigame": 6, "total": 18 }],
    "parkour":  [{ "name": "玩家A", "score": 12 }],
    "minigame": [{ "name": "玩家C", "score": 6 }]
  }
}
```

### 两种接入方式

| 方式 | 做法 | 实时性 | 需要什么 |
|:---|:---|:---|:---|
| **A. 静态快照**（默认） | 定时把最新数据写入 `public/rank/data.json` 并提交，CI 自动发布 | 延迟 = 一次构建+发布（约 1~2 分钟） | 无额外服务 |
| **B. 实时接口**（推荐） | 部署 `rank-service`，然后在仓库 Variables 配置 `RANK_DATA_URL=https://<你的域名>/api/leaderboard` | 页面每 60 秒拉取一次 | 一台常开的服务器 + 允许跨域 |

### 服务器侧建议流程（方案 B）

1. 各玩法服（生存 / 小游戏）的 LeviLamina 插件在玩家按规则获得积分时，`POST` 到积分服务：
   ```bash
   curl -X POST https://<积分服务>/api/points \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <SERVICE_TOKEN>" \
     -d '{"player":"玩家A","board":"parkour","delta":5,"reason":"跑酷第1名"}'
   ```
2. 积分服务负责鉴权、去重、累计，并持久化（SQLite / MySQL 均可）；
3. 对外提供 `GET /api/leaderboard`，返回上面的 JSON 结构，并设置 `Access-Control-Allow-Origin`；
4. 页面把 `dataUrl` 指向该接口即可实时展示。

> 如果三服积分能直接做成「全服互通统一积分库」，则第 1 步可以省掉，直接由积分库导出排行榜 JSON 给页面读取。

## 如何改内容并发布

1. 在 GitHub 网页上打开要改的 `.md`，点右上角铅笔图标编辑；
2. 提交到 `main` 分支；
3. GitHub Actions 会自动构建并发布，1~2 分钟后刷新 <https://mc.juncraft.xyz> 即可。

本地预览（可选）：

```bash
npm ci
npm run docs:dev      # http://localhost:5173
npm run docs:build    # 只构建，产物在 .vitepress/dist
```

## 自动部署说明

`.github/workflows/deploy.yml` 的执行流程：

1. 检出 `main` 分支源码；
2. 安装依赖并执行 `npm run docs:build`；
3. 用 `peaceiris/actions-gh-pages` 把 `.vitepress/dist` 发布到 **`gh-pages` 分支**（每次强制重建）；
4. GitHub Pages 从 `gh-pages` 分支发布，自定义域名由 `public/CNAME` 维持。

> ⚠️ 请不要手动修改 `gh-pages` 分支的内容，它每次构建都会被覆盖。所有改动都提交到 `main`。

## 说明

- 站点由 2026.12 起从「停服纪念站」改版为「2027 新年庆典」活动站；旧的 `/die` 地址会通过 `public/die.html` 自动跳转到 `/event`。
- 更早版本的 `be.html` / `java.html` / `year.html` 属于历史遗留产物（源码早已不存在），改版时已清理；如需取回可查 git 历史（`136ccee` 之前的提交）。
