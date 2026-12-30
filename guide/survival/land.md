---
title: 领地系统
description: JUNCRAFT 生存服 IKLand 领地教程：/land new 圈地、木斧选区、/land buy 购买、价格与大小限制、权限设置与成员管理。
---

# 🛡️ 领地系统（IKLand）

<p class="jf-lead">
在生存服，辛苦盖好的家要用<strong>领地</strong>保护起来。圈地、购买、加队友、调权限，
全部通过 <code>/land</code> 完成，也可以在 <code>/menu</code> →「领地」里点按钮进入。
</p>

<div class="jf-tags">
  <span class="jf-pill">IKLand 3.4.0</span>
  <span class="jf-pill jf-pill--soft">/land new</span>
  <span class="jf-pill jf-pill--soft">木斧选区</span>
  <span class="jf-pill jf-pill--soft">最多 5 块领地</span>
</div>

## 🧭 三步圈一块地

1. **开始选区**：输入 `/land new`，按提示选择领地类型（2D 按水平面积计费，3D 按空间体积计费）。
2. **选两个点**：
   - 手持**木斧**：**左键**点方块设点 1（A 点），**右键**点方块设点 2（B 点）；
   - 也可以直接用 `/land pos1`、`/land pos2` 设置两个点。
   系统会显示选区的体积与 2D / 3D 两种价格。
3. **购买**：确认价格后输入 `/land buy` 完成购买；不想要了用 `/land giveup` 放弃选区。

::: tip 手上没有木斧？
领地插件默认使用**木斧**作为选区工具。可以先做一把木斧，或者用 `/land pos1` `/land pos2` 的坐标方式选区。
:::

## 💰 价格与限制（2026-12-30 配置）

| 项目 | 当前配置 |
|:---|:---|
| **2D 领地** | 基础价 **3000** 金币 + **1 金币 / 格**（按 XZ 平面面积计） |
| **3D 领地** | 基础价 **1000** 金币 + **0.2 金币 / 格**（按 XYZ 体积计） |
| 最低价格 | 100 金币（计算后不足 100 按 100 收） |
| 大领地折扣 | 计费格数超过 5000 后有小幅折扣（以界面最终报价为准） |
| 单人领地上限 | 最多 **5 块** |
| 单块领地大小 | 最小 **100** 格，最大 **10000** 格 |
| 成员上限 | 每块领地最多 **10 名成员** |
| 子领地 | 支持，每块主领地最多 **10 块子领地** |
| 可用维度 | 主世界、下界、末地（Y 范围 -64 ~ 320） |
| 额外成员费用 | 50 金币/人（以游戏内扣费为准） |

> 举例：一块 20×20 的 2D 领地是 400 格，价格约为 **3000 + 400×1 = 3400** 金币。
> 新手礼包送的 3000 金币刚好差一点——先 `/sign` 签到或卖点东西，攒够了再买。
> Config 里的价格可能随运营调整，**以购买界面实际显示为准**。

## 🗂️ 常用子命令

| 指令 | 作用 |
|:---|:---|
| <CopyValue text="/land" label="复制" /> / <CopyValue text="/land gui" label="复制" /> | 打开图形化的领地管理界面 |
| <CopyValue text="/land new" label="复制" /> | 开始圈地选区 |
| <CopyValue text="/land buy" label="复制" /> | 购买当前选区 |
| <CopyValue text="/land giveup" label="复制" /> | 放弃当前未购买的选区 |
| <CopyValue text="/land pos1" label="复制" /> / <CopyValue text="/land pos2" label="复制" /> | 设置选区两个点 |
| <CopyValue text="/land list" label="复制" /> | 查看我的领地列表 |
| <CopyValue text="/land perm" label="复制" /> | 设置领地权限 |
| <CopyValue text="/land help" label="复制" /> | 查看完整的领地指令帮助 |

## 👥 成员与权限

- **加成员**：`/land add <领地名> <玩家名>`（要先有领地；在领地管理界面里也能加）
- **移出成员**：`/land remove <领地名> <玩家名>`
- **细调权限**：`/land perm` 打开权限设置，可分别控制访客/成员能否建造、破坏、使用容器、红石、PVP 等
- 默认的**访客**基本只能逛、开关门和使用床等，不能破坏、放方块或打开箱子；
  给了成员身份后，默认可以正常建造和使用容器（仍可单独收紧）
- 只想让朋友临时进来看？在领地管理界面调整权限组即可，不用把领地转给对方

## 🧷 常见问题

- **提示「已经有选区了」**：先用 `/land buy` 买下，或用 `/land giveup` 放弃，再重新圈地。
- **提示金币不足**：看下自己的金币（`/menu` →「我的档案」或 `/moneygui`），减少选区范围或先攒钱。
- **领地之间能重叠吗？** 不能；如果提示重叠，换个位置或缩小范围。
- **被其他人破坏了怎么办？** 先确认对方不是你的成员、你没有把相应权限放开；保留截图并通过官方群 **837940467** 联系管理。
- **能不能让领地里没有怪物？** 保护设置里可以控制部分爆炸与刷怪行为；具体开关以 `/land perm` 界面为准。

<p class="jf-next">
  <a href="/guide/survival/">← 生存服入门</a>
  <a href="/guide/survival/economy">金币与商店 →</a>
  <a href="/guide/survival/commands">指令速查 →</a>
</p>

<GuideMeta />
