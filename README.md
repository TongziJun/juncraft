# JUNCRAFT 官网源码

菌工艺（JUNCRAFT）官方网站：<https://mc.juncraft.xyz>

本站是已停运的 Minecraft 基岩版服务器 **JUNCRAFT** 的纪念站点，使用 [VitePress](https://vitepress.dev) 构建，托管在 GitHub Pages（自定义域名 `mc.juncraft.xyz`）。

## 目录结构

```
.
├── .github/workflows/deploy.yml   # 自动构建与部署工作流
├── .vitepress/
│   ├── config.mjs                 # 站点配置：标题、导航、侧边栏、搜索、页脚
│   └── theme/
│       ├── index.js               # 自定义主题入口
│       └── style.css              # 品牌配色与样式覆盖
├── public/                        # 静态资源（原样拷贝到站点根目录）
│   ├── images/                    # 站点图片（本地化，不再依赖外部图床）
│   ├── CNAME                      # 自定义域名
│   └── .nojekyll                  # 关闭 Jekyll 处理
├── index.md                       # 首页
├── die.md                         # 停服公告
├── notice.md                      # 社区公告
├── tos.md                         # 服务器管理条例
├── optos.md                       # 管理组工作规范
├── lj.md                          # 链接公示
├── join.md                        # 服务器信息（存档）
├── team.md                        # 管理团队
├── picture.md                     # 往昔影像
├── zanzhu.md                      # 赞助榜单
├── builder.md                     # 田园筑梦（存档）
├── package.json
└── package-lock.json
```

## 如何修改内容

1. 在 GitHub 网页上直接打开要改的 `.md` 文件，点右上角铅笔图标编辑；
2. 提交到 `main` 分支（Commit changes）；
3. 等 1~2 分钟，GitHub Actions 会自动构建并发布，刷新 <https://mc.juncraft.xyz> 即可看到。

常用文件：

| 想改什么 | 改哪个文件 |
|---|---|
| 首页文案/按钮/卡片 | `index.md` |
| 顶部导航、侧边栏 | `.vitepress/config.mjs` |
| 主题色、字体样式 | `.vitepress/theme/style.css` |
| 新增一个页面 | 新建 `xxx.md`，并在 `config.mjs` 的 `nav` / `sidebar` 里加一项 |
| 换图片 | 把图片放进 `public/images/`，用 `/images/xxx.jpg` 引用 |

## 本地预览（可选）

```bash
npm ci
npm run docs:dev      # 打开 http://localhost:5173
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

- 页面 `be.html` / `java.html` / `year.html` 属于更早版本的遗留产物（源码已不存在），已在 2026-12 的改版中移除；如需找回，可从 git 历史（提交 `136ccee` 之前）取回旧 HTML。
- 服务器已于 2026 年 4 月 13 日停运，站内相关链接与公告均按「存档」口径处理。
