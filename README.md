# JUNCRAFT 官网源码

菌工艺（JUNCRAFT）官方网站：<https://mc.juncraft.xyz>

当前站点主题：**2027 新年庆典**（限时特别活动），使用 [VitePress](https://vitepress.dev) 构建，托管在 GitHub Pages（自定义域名 `mc.juncraft.xyz`）。

- 活动服务器：`juncraft.xyz`，端口 `42001`，基岩版 Minecraft（最新版本）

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
│           └── Countdown.vue      # 庆典倒计时组件
├── public/                        # 静态资源（原样拷贝到站点根目录）
│   ├── images/                    # 站点图片（本地化，不依赖外部图床）
│   ├── die.html                   # 旧「停服公告」地址 → /event 的重定向
│   ├── CNAME                      # 自定义域名
│   └── .nojekyll                  # 关闭 Jekyll 处理
├── index.md                       # 首页（庆典主题）
├── event.md                       # ⭐ 庆典活动页：流程 / 规则 / 奖励
├── join.md                        # 服务器连接指南（juncraft.xyz:42001）
├── notice.md, tos.md, optos.md    # 公告与规范
├── lj.md, team.md, picture.md     # 链接公示 / 管理团队 / 往昔影像
├── zanzhu.md, builder.md          # 赞助榜 / 田园筑梦（存档）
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
<Countdown target="2027-02-05T20:00:00+08:00" date-text="2027.02.05 20:00" label="预计开服（除夕）" />
```

**改服务器地址/端口**：`join.md` 与首页 `index.md`（特性卡「服务器信息」、tagline），以及 `.vitepress/theme/components/NewYearBanner.vue`、`.vitepress/config.mjs` 的 `description`。

**新增页面**：新建 `xxx.md`，再到 `config.mjs` 的 `nav` / `sidebar` 里加一项即可。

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
