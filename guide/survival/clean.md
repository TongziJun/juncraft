---
title: 实体清理
description: JUNCRAFT 生存服 USweeper 实体清理教程：/clean 投票清理、/cleanadmin 管理员清理与实体分析、白名单保护规则、清理时间与当前配置。
---

# 🧹 实体清理（USweeper）

<p class="jf-lead">
掉落物和普通生物堆太多会让服务器变卡，<strong>USweeper</strong> 会定时或通过玩家投票清理实体。
它不是清背包，也不是清箱子——只清理世界里的实体。<br>
普通玩家可以 <code>/clean</code> 发起投票；管理员可用 <code>/cleanadmin</code>。
</p>

<div class="jf-tags">
  <span class="jf-pill">USweeper 1.3.0</span>
  <span class="jf-pill jf-pill--soft">白名单模式</span>
  <span class="jf-pill jf-pill--soft">/clean</span>
  <span class="jf-pill jf-pill--soft">10 分钟定时</span>
</div>

## 🕒 什么时候会清理

| 触发方式 | 当前配置 |
|:---|:---|
| **定时清理** | 每 **10 分钟**一次 |
| **实体数量超限** | 每 30 秒检查一次，可清理实体超过 **200** 个时触发 |
| **玩家投票** | `/clean` 发起或参与，投票 **30 秒** |
| **管理员手动** | `/cleanadmin` |
| **TPS 过低自动清理** | 当前关闭（USweeper 配置 `tps.enabled=false`；UEsssential 已提供 TPS 接口） |

清理开始前有 **15 秒**预告，结束后有 **60 秒**安全冷却，避免短时间内反复清。

## 🗳️ 玩家投票 `/clean`

- 输入 `/clean` 打开清理投票菜单：可以发起投票，或参与正在进行的投票；
- 投票时长 30 秒，赞成率达到 **70%** 会立即通过；
- 通过后会按配置进行清理；超时或未通过则不会清理；
- 清理前会全服广播倒计时，看到提示请及时捡起地上的东西。

## 🛡️ 哪些东西不会被清

当前是**白名单模式**：

- **命名保护**：用命名牌命名的实体不会被清；
- **驯服 / 信任保护**：已驯服的狼、猫、马等，以及信任玩家的生物；
- **装备保护**：身上有装备、主手拿着物品的实体受保护；
- **白名单实体**：村民、常见动物、铁傀儡、雪傀儡、凋灵、船、矿车、盔甲架、潜影贝等（完整名单以配置为准）；
- 列入白名单的物品掉落物也会保留。

被清掉的多是普通掉落物、普通怪物和不在白名单的实体。重要的生物记得**命名**，贵重掉落物记得及时捡。

## 🛠️ 管理员命令

| 指令 | 作用 |
|:---|:---|
| <CopyValue text="/cleanadmin" label="复制" /> | 立即执行清理（并终止正在进行的投票） |
| <CopyValue text="/cleanadmin analyse" label="复制" /> | 打开实体占用分析面板：看全服实体数量、可清理数、各保护规则命中；可逐层查看实体类型与详情、幽灵实体（长期远离玩家的实体） |

## 🧷 常见问题

- **我放在地上的东西突然没了？** 可能正好赶上定时清理或投票清理。清理前有 15 秒预告，贵重物品请放进箱子。
- **我的宠物 / 村民会被清吗？** 已命名、已驯服、已装备的实体和多数白名单实体受保护；没名字的普通怪物/掉落物会被清。
- **为什么 `/clean` 点了没反应？** 已经有投票进行中就去投票；刚清理完的 60 秒冷却内不能重复触发。
- **TPS 自动清理怎么不工作？** 当前 USweeper 配置 `tps.enabled=false`，所以 TPS 触发清理未开启（UEssential 已安装并已提供 TPS 接口）；仍可使用投票 `/clean` 与管理员 `/cleanadmin`。
- **查看当前实体数量**：用 `/cleanadmin analyse`（管理员），普通玩家看 `/clean` 的投票提示。

<p class="jf-next">
  <a href="/guide/survival/">← 生存服入门</a>
  <a href="/guide/survival/social">好友与黑名单 →</a>
  <a href="/guide/survival/commands">全部指令 →</a>
</p>

<GuideMeta />
