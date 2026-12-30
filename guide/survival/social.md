---
title: 好友与黑名单
description: JUNCRAFT 生存服 USocial 社交教程：/friends 好友申请与好友列表、好友私信；/myblacklist 黑名单管理；与伴侣系统的区别。
---

# 👥 好友与黑名单（USocial）

<p class="jf-lead">
想找固定队友？用 <code>/friends</code> 加好友、处理申请、发好友私信；
不想被某人打扰，就用 <code>/myblacklist</code> 拉黑。<br>
这是 <strong>USocial</strong> 提供的好友与黑名单系统，和情侣的 <code>/couple</code> 是两个独立系统。
</p>

<div class="jf-tags">
  <span class="jf-pill">USocial 1.0.0</span>
  <span class="jf-pill jf-pill--soft">/friends</span>
  <span class="jf-pill jf-pill--soft">/myblacklist</span>
  <span class="jf-pill jf-pill--soft">好友 30 · 黑名单 50</span>
</div>

## 🤝 好友系统 `/friends`

输入 `/friends` 打开好友菜单：

| 功能 | 怎么用 |
|:---|:---|
| 添加好友 | 从在线玩家列表选一个人发送申请；对方同意后成为好友 |
| 待处理申请 | 查看别人发给你的申请，可以同意或拒绝 |
| 我的好友 | 查看好友列表和好友详情 |
| 好友私信 | 打开好友详情 →「发送私信」，输入内容即可；聊天记录保留 7 天 |
| 每日赠送金币 | 配置为每天可给一位好友赠送 100 金币（当前依赖 UEssential，**暂不可用**） |

- 好友上限 **30 人**；
- 申请发出后要等对方处理，对方拒绝不会扣东西；
- 如果对方拉黑了你、或你的黑名单里有对方，好友申请可能无法发送。

## 🚫 黑名单 `/myblacklist`

输入 `/myblacklist` 打开黑名单菜单：

- 「管理我的黑名单」：查看、点击移除已拉黑的玩家；
- 「拉黑玩家（在线列表）」：从在线玩家中选择；
- 拉黑后对方无法向你发送好友申请，你也不会收到对方的消息；
- 黑名单上限 **50 人**；
- 不能拉黑自己；同一个玩家不能重复添加。

## ⚠️ 当前不可用的子功能

以下功能依赖前置插件 **UEssential**，本服目前没有安装，所以现在不可用：

- 通过“全服离线搜索”添加好友 / 拉黑离线玩家；
- 好友「每日赠送金币」。

在线添加好友、好友申请、好友列表、好友私信和在线拉黑都可以正常使用。进入游戏后以界面提示为准。

## 🧷 常见问题

- **找不到离线好友？** 本服未安装 UEssential，离线搜索暂不可用；让好友先上线，用在线玩家列表添加。
- **为什么不能给好友送金币？** 每日赠送依赖 UEssential 的金币接口，当前不可用。
- **好友和伴侣是一回事吗？** 不是。`/friends` 是好友与私信；情侣关系在 `/couple`。
- **被拉黑了会怎样？** 对方无法向你发送好友申请、也无法私信你；解除黑名单后恢复。
- **黑名单 / 好友满了**：在菜单里删掉一些再添加。

<p class="jf-next">
  <a href="/guide/survival/">← 生存服入门</a>
  <a href="/guide/survival/mail">邮件系统 →</a>
  <a href="/guide/survival/clean">实体清理 →</a>
  <a href="/guide/survival/commands">全部指令 →</a>
</p>

<GuideMeta />
