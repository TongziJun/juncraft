---
title: 决斗与其他玩法
description: JUNCRAFT 生存服更多玩法：/duel 决斗、铁块电梯、随机传送 /tpr、玩家互传 /tpa、/redpacket 红包、公告及社交与个性化功能。
---

# 决斗与其他玩法

<p class="jf-lead">
除了挖矿盖家，生存服还有一些「找点事做」的玩法。多数功能都能从 <code>/menu</code> 的「个人」「玩法」「设置」进入，也可以直接使用下面的指令。
</p>

## 决斗 `/duel`

输入 `/duel` 打开决斗系统，向玩家发起挑战或接受挑战。

- 可以下注金币：当前配置下注范围约 **10～10000 金币**，默认 100；
- 开局有 **5 秒**倒计时，单局时限 **300 秒**；
- 开始前会重置双方血量、保留背包物品，并允许其他玩家观战；
- 只结算双方赌注；系统额外的胜利、平局奖励已取消，不再额外产出金币。

::: tip 友好切磋
决斗前先说好规则与赌注，不要强迫别人。利用决斗漏洞刷奖励属于违规行为。
:::

## 铁块电梯

服内启用了方块电梯插件（elevator），当前可用的电梯方块是 **铁块**：

1. 站到铁块上，**跳跃**会传送到上方最近的铁块；
2. **潜行（下蹲）**会传送到下方最近的铁块；
3. 单座电梯最多跨 **50 层**，中间不能隔其他方块。

## 随机传送 `/tpr`

在配置范围内随机传送到安全位置，支持主世界、下界、末地：

- 范围 **±5000 格**；
- 每次 **50 金币**，成功后冷却 **300 秒**；
- 传送失败会按规则退费。

## 玩家互传 `/tpa`

输入 `/tpa` 打开传送请求菜单，向在线玩家发送申请。

- 每次 **1 金币**（以界面为准），请求 **60 秒**内有效；
- 对方用 `/ac` 同意、`/de` 拒绝；
- 发起方可用 `/tpacancel` 取消请求，用 `/tpaset` 开关是否接收请求；
- 接受后即时传送。

## 红包 `/redpacket`

红包已独立为 **UEssentialRedPacket**，不再放在经济菜单里。输入 `/redpacket`，别名 `/hongbao`、`/hb`，也可从 `/menu` →「玩法」→「红包中心」打开。

- 支持 **免口令红包、口令红包、猜谜红包**；口令红包的口令长度为 **2–20 字**。
- 红包 **120 秒内有效**，单个最多 **50 份**，每人每个红包限领一次，每人同时最多发出 3 个红包。
- 单个红包总金额上限 **1,000,000 金币**。
- 发红包与领到的金额都使用生存服金币；旧 `/rp` 命令已停用。

## 公告 `/notice`

输入 `/notice` 查看开服、田园筑梦、新春庆典等服务器公告。进服时会自动弹出未读公告，可在公告界面关闭自动弹出；公告内容由管理组发布。

## 社交与个性化

| 指令 | 作用 |
|:---|:---|
| <CopyValue text="/mail" label="复制" /> | 邮件系统，详见[邮件教程](/guide/survival/mail) |
| <CopyValue text="/friends" label="复制" /> | 好友与私信，详见[社交教程](/guide/survival/social) |
| <CopyValue text="/myblacklist" label="复制" /> | 黑名单管理 |
| <CopyValue text="/titleshop" label="复制" /> | 购买、佩戴称号 |
| <CopyValue text="/pvp" label="复制" /> | 开启或关闭 PVP；该开关不在个人菜单里，请直接输入命令 |
| <CopyValue text="/dance" label="复制" /> | 开启或关闭扭扭舞动作特效，别名 `/twist` |
| <CopyValue text="/viewshare" label="复制" /> | 打开视角分享菜单 |
| <CopyValue text="/back" label="复制" /> | 回到上次死亡点 |

## 便利与个性化

| 指令 | 作用 |
|:---|:---|
| <CopyValue text="/bag" label="复制" /> | 打开背包管理（多背包） |
| <CopyValue text="/clock" label="复制" /> | 领取「菌菜单」钟表（进服已自动发放） |
| <CopyValue text="/cleanpack" label="复制" /> | 一键整理背包与容器（也可 `/menu` →「设置」→「整理背包」） |
| <CopyValue text="/fm" label="复制" /> | 打开连锁采集设置（也可 `/menu` →「设置」→「连锁采集」） |
| <CopyValue text="/dmayfly" label="复制" /> | 生存飞行：兑换时长与开关飞行（也可 `/menu` →「个人」→「生存飞行」） |
| <CopyValue text="/changewt" label="复制" /> | 花费金币改变天气 |
| <CopyValue text="/gwhr" label="复制" /> | 开关头顶信息显示 |
| <CopyValue text="/headcontrol" label="复制" /> | 开关大头动画效果 |
| <CopyValue text="/scale [数值]" label="复制" /> | 调整角色体型，例如 `/scale 1` 恢复；以界面/权限为准 |
| <CopyValue text="/cdk" label="复制" /> | 输入 CDK 兑换码 |
| <CopyValue text="/tps" label="复制" /> | 查看服务器 TPS 与运行状态 |
| <CopyValue text="/ai 菜单" label="复制" /> | 使用 AI 助手（购买、召唤、跟随等，以界面为准） |
| <CopyValue text="/suicide" label="复制" /> | 快速回到出生点，会按死亡处理，慎用 |

> 日常委托使用 `/ikdor`，每日顶贴任务使用 `/dt`；它们可在 `/menu` →「任务」进入。投影在 `/menu` →「玩法」→「投影」进入，进入后可查看投影状态、文件列表、材质统计与投影设置。称号奖励与活动内容见[2027 新春专栏](http://110.42.109.24:42005/)。

<GuideMeta />
