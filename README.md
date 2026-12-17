# JUNCRAFT 官网源码

菌工艺（JUNCRAFT）官方网站：<https://mc.juncraft.xyz>

当前站点主题：**2027 新年庆典**（限时特别活动），使用 [VitePress](https://vitepress.dev) 构建，托管在 GitHub Pages（自定义域名 `mc.juncraft.xyz`）。

- 活动服务器：`110.42.109.24`，端口 `42001`，基岩版 Minecraft（最新版本）

## 目录结构

```
.
├── .github/workflows/deploy.yml   # 自动构建与部署工作流
├── .vitepress/
│   ├── config.mjs                 # 站点配置：标题、导航、侧边栏、搜索、页脚、404
│   └── theme/
│       ├── index.js               # 主题入口（注册顶部横幅与倒计时组件）
│       ├── style.css              # 新年主题：中国红 + 鎏金配色与节日元素
│       └── components/
│           ├── NewYearBanner.vue  # 全站顶部庆典横幅
│           ├── Countdown.vue      # 庆典倒计时组件
│           └── RankBoard.vue      # 活动积分榜（总榜 / 分榜 + 自动刷新）
├── public/                        # 静态资源（原样拷贝到站点根目录）
│   ├── images/                    # 站点图片（本地化，不依赖外部图床）
│   ├── rank/data.json             # 积分榜数据（默认静态快照，可换成外部接口）
│   ├── die.html                   # 旧「停服公告」地址 → /event 的重定向
│   ├── CNAME                      # 自定义域名
│   └── .nojekyll                  # 关闭 Jekyll 处理
├── index.md                       # 首页（庆典主题）
├── event.md                       # ⭐ 庆典活动页：流程 / 规则 / 奖励
├── rank.md                        # 活动积分榜页面（总榜 / 生存 / 小游戏）
├── player-rules.md                # 玩家大会订立的《玩家规则》公示页（独立于管理条例）
├── join.md                        # 服务器连接指南（110.42.109.24:42001）
├── notice.md, tos.md, optos.md    # 公告与规范
├── lj.md, team.md, picture.md     # 链接公示 / 管理团队 / 往昔影像
├── zanzhu.md, builder.md          # 赞助榜 / 田园筑梦（存档）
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
