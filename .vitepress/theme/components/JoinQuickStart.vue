<template>
  <section class="jg-hero" aria-labelledby="join-guide-heading">
    <div class="jg-hero__intro">
      <span class="jg-kicker">JOIN JUNCRAFT</span>
      <h2 id="join-guide-heading">从大厅出发，和大家一起玩。</h2>
      <p>一个面向基岩版玩家的社区服务器。大厅集合、生存经营、小游戏随时开局，三种节奏由你选择。</p>
      <div class="jg-tags" aria-label="服务器特点">
        <span>基岩版</span><span>三服独立</span><span>跨版本兼容</span>
      </div>
    </div>
    <div class="jg-connect">
      <div class="jg-connect__head"><span>大厅入口</span><span class="jg-online"><i aria-hidden="true"></i>推荐从这里开始</span></div>
      <div class="jg-ip"><strong>110.42.109.24</strong><CopyValue text="110.42.109.24" label="复制 IP" /></div>
      <div class="jg-port">大厅端口 <b>42001</b> <CopyValue text="42001" label="复制端口" /></div>
      <div class="jg-actions">
        <a class="jg-btn jg-btn--primary" :href="quickAdd">一键添加服务器</a>
        <a class="jg-btn" href="#versions">查看版本支持</a>
      </div>
    </div>
  </section>

  <div class="jg-notice">
    <strong>请用 IP 直连，不要填写域名</strong>
    <p>域名 <code>juncraft.xyz</code> 会在 NetherNet 信令握手时被拦截，出现 <code>Terracotta / InitialConnection-149</code>。地址请填写 <code>110.42.109.24</code>，端口是 <code>42001</code>，不是默认的 19132。</p>
  </div>

  <div class="jg-tipbar">
    <span>客户端</span><b>基岩版 1.26.60</b>
    <span>支持平台</span><b>iOS / Android / Windows / 主机</b>
    <span>快捷跳转</span><a href="/guide/lobby">先看大厅指南 →</a>
  </div>
</template>

<script setup>
const quickAdd = 'minecraft://?addExternalServer=JUNCRAFT%202027||110.42.109.24:42001'
</script>

<style scoped>
.jg-hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(250px, .92fr);
  gap: 22px;
  margin: 12px 0 14px;
  padding: clamp(22px, 3.4vw, 32px);
  overflow: hidden;
  border: 1px solid rgba(198, 40, 40, .22);
  border-radius: 17px;
  background:
    radial-gradient(420px 220px at 6% -10%, rgba(255, 179, 0, .19), transparent 70%),
    linear-gradient(135deg, rgba(198, 40, 40, .085), rgba(255, 179, 0, .045) 66%, transparent);
  box-shadow: var(--jc-shadow, none);
}
.jg-kicker { color: var(--vp-c-brand-1); font: 700 11px/1.3 ui-monospace, Consolas, monospace; letter-spacing: .16em; }
.vp-doc .jg-hero h2 { margin: 9px 0 10px; padding: 0; border: 0; color: var(--vp-c-text-1); font-size: clamp(25px, 3vw, 34px); line-height: 1.25; letter-spacing: -.03em; }
.vp-doc .jg-hero__intro > p { margin: 0; max-width: 390px; color: var(--vp-c-text-2); font-size: 14px; line-height: 1.85; }
.jg-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 15px; }
.jg-tags span { padding: 3px 9px; border: 1px solid rgba(198, 40, 40, .17); border-radius: 999px; background: rgba(198, 40, 40, .055); color: var(--vp-c-brand-1); font-size: 11px; font-weight: 600; }
.jg-connect { align-self: stretch; display: flex; flex-direction: column; justify-content: center; gap: 10px; min-width: 0; padding: 17px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 13px; background: color-mix(in srgb, var(--vp-c-bg) 72%, transparent); backdrop-filter: blur(8px); }
.jg-connect__head { display: flex; justify-content: space-between; align-items: center; gap: 8px; color: var(--vp-c-text-2); font-size: 11px; font-weight: 650; letter-spacing: .06em; }
.jg-online { display: inline-flex; align-items: center; gap: 5px; color: var(--vp-c-brand-1); font-weight: 500; letter-spacing: 0; }
.jg-online i { width: 6px; height: 6px; border-radius: 50%; background: var(--vp-c-brand-2); }
.jg-ip { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 5px; }
.jg-ip > strong { color: var(--vp-c-text-1); font: 750 clamp(21px, 2.3vw, 26px)/1.25 ui-monospace, Consolas, monospace; letter-spacing: -.03em; white-space: nowrap; }
.jg-port { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; color: var(--vp-c-text-2); font-size: 12px; }
.jg-port > b { margin-right: 2px; color: var(--vp-c-text-1); font: 700 15px/1.4 ui-monospace, Consolas, monospace; }
.jg-connect :deep(.jf-copy__text) { display: none; }
.jg-connect :deep(.jf-copy__btn) { padding: 2px 7px; border-color: var(--jc-line, var(--vp-c-divider)); background: var(--jc-surface, var(--vp-c-bg-soft)); font-size: 11px; }
.jg-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.vp-doc .jg-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 38px; padding: 7px 12px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 9px; background: var(--jc-surface, var(--vp-c-bg-soft)); color: var(--vp-c-text-1); font-size: 12.5px; font-weight: 650; line-height: 1.3; text-decoration: none; transition: border-color .2s, transform .2s; }
.vp-doc .jg-btn:hover { border-color: var(--vp-c-brand-2); color: var(--vp-c-text-1); transform: translateY(-1px); text-decoration: none; }
.vp-doc .jg-btn--primary { border-color: #a42e30; background: #b73435; color: #fff; box-shadow: 0 3px 0 #7d2426; }
.vp-doc .jg-btn--primary:hover { border-color: #a42e30; color: #fff; }
.jg-notice { margin: 0 0 12px; padding: 13px 16px; border: 1px solid color-mix(in srgb, var(--jc-warn, #d29922) 36%, var(--jc-line, var(--vp-c-divider))); border-left: 3px solid var(--jc-warn, #d29922); border-radius: 10px; background: color-mix(in srgb, var(--jc-warn, #d29922) 8%, transparent); }
.jg-notice strong { display: block; margin-bottom: 3px; color: var(--vp-c-text-1); font-size: 13px; }
.vp-doc .jg-notice p { margin: 0; color: var(--vp-c-text-2); font-size: 12.5px; line-height: 1.75; }
.jg-notice code { padding: 1px 5px; border-radius: 4px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.jg-tipbar { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 10px; margin-bottom: 27px; padding: 10px 14px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 10px; background: var(--jc-surface, var(--vp-c-bg-soft)); font-size: 12px; }
.jg-tipbar span { color: var(--vp-c-text-3); font-size: 11px; }
.jg-tipbar span:not(:first-child) { margin-left: 5px; }
.jg-tipbar b { color: var(--vp-c-text-1); font-weight: 600; }
.vp-doc .jg-tipbar a { margin-left: auto; color: var(--vp-c-brand-1); font-weight: 650; text-decoration: none; }
@media (max-width: 820px) {
  .jg-hero { grid-template-columns: 1fr; gap: 16px; }
}
@media (max-width: 640px) {
  .jg-hero { padding: 19px 16px; border-radius: 14px; }
  .jg-connect { padding: 14px; }
  .jg-ip > strong { font-size: 23px; }
  .jg-actions .jg-btn { flex: 1 1 auto; }
  .jg-tipbar { align-items: flex-start; }
  .vp-doc .jg-tipbar a { width: 100%; margin-left: 0; }
}
</style>
