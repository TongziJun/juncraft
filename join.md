---
title: 加入我们
description: JUNCRAFT 服务器连接指南：填写地址与端口、三步进入大厅，查看运行核心、CrossBind 客户端版本支持、子服跳转方式和常见问题。
---

# 加入我们

<p class="jg-page-lead">第一次来到 JUNCRAFT？从这里拿到服务器地址，选好客户端，三步进入大厅。玩法和版本信息也都整理在同一页。</p>

<JoinQuickStart />

## 三步进服 {#steps}

<p class="jg-section-lead">推荐先进入大厅，再前往想玩的服务器。</p>

<ol class="jc-steps jg-steps">
  <li><span>01</span><h3>准备客户端</h3><p>优先更新到基岩版 <strong>1.26.60</strong>。其他受支持版本可在<a href="#versions">版本支持</a>中核对。</p></li>
  <li><span>02</span><h3>添加服务器</h3><p>打开「游戏 → 服务器 → 添加服务器」，地址填 <code>110.42.109.24</code>，端口填 <code>42001</code>。</p></li>
  <li><span>03</span><h3>进入大厅</h3><p>保存并加入，等待资源包下载完成；再通过传送 NPC 或 <code>/menu</code> 前往生存服与小游戏服。</p></li>
</ol>

## 服务器与版本支持 {#versions}

<ServerVersionBoard />

## 服务器架构 {#network}

<p class="jg-section-lead">只需连接大厅 <code>42001</code>，其他玩法从大厅进入，不需要逐个添加。</p>

<div class="jg-routes">
  <article class="jg-route">
    <span class="jg-route__tag">从大厅出发</span>
    <h3>大厅 → 生存 / 小游戏</h3>
    <p>点击出生点旁的<strong>传送 NPC</strong>，或输入 <code>/menu</code> 选择目标服务器。</p>
    <a href="/guide/lobby">了解大厅玩法 →</a>
  </article>
  <article class="jg-route">
    <span class="jg-route__tag">从生存返回</span>
    <h3>生存 → 大厅</h3>
    <p>输入 <code>/servers</code>，在跨服菜单中选择「大厅」。</p>
    <a href="/guide/survival/">生存服入门 →</a>
  </article>
  <article class="jg-route jg-route--notice">
    <span class="jg-route__tag">小游戏返回提示</span>
    <h3>别回错大厅</h3>
    <p>小游戏里的「返回大厅」回到 FearCube 主大厅，仍在 <code>42006</code>。回 JUNCRAFT 大厅请退出后重新连接 <code>42001</code>。</p>
    <a href="/guide/minigame/">小游戏玩法 →</a>
  </article>
</div>

<div class="jg-mini-note">
  <strong>关于新春积分榜</strong>
  <p>小游戏、大厅与每日任务积分会汇总到 <a href="http://110.42.109.24:42005/" target="_blank" rel="noopener noreferrer">2027 新春专栏</a> 并自动更新。仅在除夕 19:00 至次日 00:30 正常结算的小局按 FearCube 原生结算分 10:1 换算，每个真实 XUID 每天最多 30 分；赛事榜按小游戏分核定现金名次，综合榜仅展示汇总。具体口径见<a href="/guide/minigame/#points">新春积分说明</a>。积分只用于活动排名，不是服务器货币，也不能与金币互兑换。若大厅提示维护或传送失败，请到官方群反馈。</p>
</div>

## 常见问题 {#faq}

<div class="jg-faq-list">
  <details open>
    <summary>提示版本不匹配或无法连接？</summary>
    <div class="jg-faq-body">
      <ul>
        <li>优先使用原生基岩版 <strong>1.26.60</strong>；其他版本请对照<a href="#versions">版本支持清单</a>，适配不代表逐版实测。</li>
        <li>检查地址与端口是否为 <code>110.42.109.24</code> 和 <code>42001</code>，尤其不要使用默认端口。</li>
        <li>换一个网络环境重试；仍然失败时，把报错截图和客户端版本发到官方群。</li>
      </ul>
    </div>
  </details>
  <details>
    <summary>进入后很卡，或资源包下载很慢？</summary>
    <div class="jg-faq-body">
      <ul>
        <li>首次进服需要下载资源包，请耐心等待完成。</li>
        <li>关闭后台占用带宽的程序，或在非高峰时段进入。</li>
      </ul>
    </div>
  </details>
  <details>
    <summary>需要购买正版账号吗？</summary>
    <div class="jg-faq-body">
      <p>服务器目前没有开启 Xbox 在线验证（<code>xbox-auth=off</code>），正常启动基岩版客户端并按提示进入即可，不需要购买任何东西。请使用正规渠道的客户端并注意账号安全。</p>
    </div>
  </details>
  <details>
    <summary>活动结束以后还能玩吗？</summary>
    <div class="jg-faq-body">
      <p>本次是<strong>限时特别活动</strong>，不在活动时间内服务器可能不开放，请留意公告。活动存档由管理组备份保管。</p>
    </div>
  </details>
</div>

## 获取帮助与最新消息 {#contact}

<div class="jg-help-grid">
  <a class="jg-help-card" href="https://qm.qq.com/q/e5Hpz4ElZC" target="_blank" rel="noopener noreferrer"><span>玩家交流</span><strong>官方 QQ 群</strong><small>837940467 · 点击加入 ↗</small></a>
  <a class="jg-help-card" href="http://110.42.109.24:42009/" target="_blank" rel="noopener noreferrer"><span>网页服务</span><strong>玩家面板（WebHub）</strong><small>游戏内输入 /web 注册 ↗</small></a>
  <a class="jg-help-card" href="http://110.42.109.24:42008/" target="_blank" rel="noopener noreferrer"><span>社区支持</span><strong>反馈举报</strong><small>问题与建议都有记录 ↗</small></a>
  <a class="jg-help-card" href="http://110.42.109.24:42008/penalties" target="_blank" rel="noopener noreferrer"><span>公开公示</span><strong>处罚公示</strong><small>查看管理组的处罚记录 ↗</small></a>
  <a class="jg-help-card" href="http://110.42.109.24:42005/" target="_blank" rel="noopener noreferrer"><span>活动专栏</span><strong>2027 新春庆典</strong><small>积分排行与活动内容 ↗</small></a>
  <a class="jg-help-card" href="/tos"><span>社区规则</span><strong>游戏规则</strong><small>玩家大会、处罚与申诉 →</small></a>
</div>

<nav class="jg-next" aria-label="继续阅读">
  <a href="/guide/"><span>CONTINUE READING</span><strong>游戏指南</strong><small>从连接到三服玩法 →</small></a>
  <a href="/guide/lobby"><span>NEXT STEP</span><strong>大厅指南</strong><small>传送、答题、签到 →</small></a>
  <a href="/guide/faq"><span>TROUBLESHOOTING</span><strong>连接问题排查</strong><small>版本不匹配、卡顿与报错 →</small></a>
</nav>

<GuideMeta />
