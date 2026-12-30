---
title: 领地系统
description: JUNCRAFT 生存服 ULand 领地教程：/land 主菜单、木锄选区、2D/3D 计费、/land claim 快捷圈地、成员权限与子领地租赁。
---

# 🛡️ 领地系统（ULand）

<p class="jf-lead">
在生存服，辛苦盖好的家要用<strong>领地</strong>保护起来。圈地、购买、成员与权限都在 <code>/land</code> 主菜单里完成；
现在由 <strong>ULand</strong> 提供，2D 与 3D 领地都支持。
</p>

<div class="jf-tags">
  <span class="jf-pill">ULand 1.0.0</span>
  <span class="jf-pill jf-pill--soft">/land</span>
  <span class="jf-pill jf-pill--soft">木锄选区</span>
  <span class="jf-pill jf-pill--soft">2D / 3D</span>
</div>

## 🧭 三步圈一块地

1. **开始选区**：输入 `/land mode 2d`（或 `/land mode 3d`）进入选点模式；也可以直接输入 `/land` 打开向导。
2. **选两个点**：手持**木锄**左键 / 右键点击方块设置两个对角点；也可以用 `/land pos1`、`/land pos2` 设置当前脚下的点。
3. **买下**：确认界面中的面积、体积和价格后，用 `/land buy [名称]` 购买；不想圈了就用 `/land cancel` 退出并清除选区。

想快一点：站在想要的中心，直接 `/land claim <边长> [2d|3d]`（例如 `/land claim 20 2d`）可以一键划定以脚下为中心的正方形/正方体选区，再确认购买。

::: tip 选区工具现在是木锄
旧版领地用的是木斧；**现在 ULand 的默认选区工具是木锄**。手里拿木斧的请改拿木锄，或直接用坐标指令。
:::

## 💰 价格与限制（2026-12-31 配置）

| 项目 | 当前配置 |
|:---|:---|
| **主世界 2D** | **10 金币 / 格**（按 XZ 面积） |
| **主世界 3D** | 面积 × **2** + 体积 × **0.5** 金币 |
| **下界 2D** | **15 金币 / 格** |
| **下界 3D** | 面积 × **3** + 体积 × **0.8** 金币 |
| 末地 | **未开放圈地** |
| 尺寸（主世界） | 长宽 4 ~ 256 格；3D 高度 4 ~ 256 格；Y 范围 -64 ~ 319 |
| 尺寸（下界） | 长宽 4 ~ 128 格；3D 高度 4 ~ 128 格；Y 范围 0 ~ 127 |
| 每人领地上限 | 最多 **5 块**，总面积最多 **50000 格** |
| 子领地 | 支持；每块主领地最多 **20 块**，最小边长 2，创建费 0 |
| 租赁上限 | 每人最多承租 5 块；租期 1 ~ 720 小时 |
| 维护税 / 长期闲置回收 | 当前**关闭** |
| 市场交易 | 可挂牌出售 / 出租，税率 5% |

> 价格按当前配置，计算后向上取整；实际金额以购买确认界面为准。
> 例：主世界一块 **20×20** 的 2D 领地是 400 格 → `400 × 10 = 4000` 金币。
> 例：主世界一块 20×20×10 的 3D 领地 → 面积 400×2 + 体积 4000×0.5 = **2800** 金币。
> 新手礼包 3000 金币刚好够圈一块 17×17 的 2D 地（2890），20×20 就要再攒一点。

## 🗂️ 常用命令

| 指令 | 作用 |
|:---|:---|
| <CopyValue text="/land" label="复制" /> | 打开领地管理主菜单 |
| <CopyValue text="/land mode 2d" label="复制" /> / <CopyValue text="/land mode 3d" label="复制" /> | 开始 / 切换 2D、3D 选点模式 |
| <CopyValue text="/land pos1" label="复制" /> / <CopyValue text="/land pos2" label="复制" /> | 用当前脚下的方块设置选区点 |
| <CopyValue text="/land claim 20 2d" label="复制" /> | 以脚下为中心一键划定边长为 20 的选区（边长 4 ~ 256） |
| <CopyValue text="/land buy" label="复制" /> | 购买当前选区（可带领地名称） |
| <CopyValue text="/land cancel" label="复制" /> | 放弃当前选区并退出选点模式 |
| <CopyValue text="/land info" label="复制" /> | 查看脚下所在领地的信息 |
| <CopyValue text="/land border" label="复制" /> | 点亮所在领地的边界粒子 |
| <CopyValue text="/land tp" label="复制" /> | 打开领地快捷传送菜单；`/land tp 名称` 可直接传送 |
| <CopyValue text="/land trust 玩家名" label="复制" /> | 把玩家加入当前脚下领地的信任成员 |
| <CopyValue text="/land untrust 玩家名" label="复制" /> | 把玩家移出信任成员 |
| <CopyValue text="/land settp" label="复制" /> | 设置当前领地的传送点 |
| <CopyValue text="/land list" label="复制" /> | 查看我的领地列表 |
| <CopyValue text="/land help" label="复制" /> | 查看领地指令帮助 |

管理员还可用：`/land admin`（免保护 / 免费用建地开关）、`/land reload`、`/land backup`、`/land import`、`/land importfile <文件>`、`/land restore <备份>`。

## 👥 成员与权限

- **进入管理**：`/land` 打开主菜单 → 选自己的领地 → 成员 / 权限设置；旧版的 `/land perm`、`/land add` 已不再使用。
- **快速加信任成员**：站在自己领地内，`/land trust <玩家名>`；`/land untrust <玩家名>` 移除。
- **权限体系**：ULand 提供 39 项细粒度访客权限，以及「私有家园 / 商业店铺 / 公共参观 / 共享农场」等预设模板；在 `/land` 菜单里按提示选即可。
- **子领地**：支持在主领地内划分子领地并出租；租期、续租、收回、到期策略在领地市场 / 我的领地里操作。
- **领地市场**：`/land` 主菜单可以进入「领地交易与租赁市场」「公开参观领地」「快捷传送」等。
- 不想让外人破坏或乱拿东西：把领地设为私有，或在权限里关掉容器、红石、建造、PVP 等；**默认访客受保护**，具体以权限界面为准。

## 🧷 常见问题

- **提示「已经有选区了」**：先 `/land buy` 买下，或 `/land cancel` 取消当前选区再重新圈。
- **木斧选了没反应？** 现在默认工具是**木锄**；换木锄，或 `/land pos1`、`/land pos2`。
- **末地提示未开放圈地**：当前末地维度未启用（主世界、下界可用）。
- **金币不足**：`/menu` →「个人」顶部看金币，或 `/wallet`；缩小范围或先去签到 / 回收。
- **领地能重叠吗？** 不能；提示重叠就换位置或缩小。
- **要加很多成员 / 调权限**：建议在 `/land` 的图形菜单里操作，不用记命令。
- **在网页上管理领地**：WebHub 网页面板有「领地系统」入口（我的领地 / 市场），见[网页平台](/guide/webhub)。
- **被其他人破坏了**：先确认对方不在成员 / 权限内，保留截图，到官方群 **837940467** 反馈。

<p class="jf-next">
  <a href="/guide/survival/">← 生存服入门</a>
  <a href="/guide/survival/economy">金币与商店 →</a>
  <a href="/guide/survival/commands">指令速查 →</a>
</p>

<GuideMeta />
