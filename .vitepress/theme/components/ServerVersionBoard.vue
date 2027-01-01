<template>
  <section class="sv-board" aria-label="服务器信息与客户端版本支持">
    <div class="sv-heading">
      <div>
        <span class="sv-kicker">SERVER INFORMATION</span>
        <h2 class="sv-title">版本信息，一页看清。</h2>
        <p class="sv-lead">先选 <strong>1.26.60</strong> 最稳妥。使用其他受支持版本时，CrossBind 会处理协议差异。</p>
      </div>
      <span class="sv-checked">运行配置核验 · 2027-01-02</span>
    </div>

    <div class="sv-address">
      <span class="sv-address__label">服务器地址</span>
      <code>110.42.109.24</code>
      <span class="sv-address__ports">大厅 42001 · 生存 42010 · 小游戏 42006</span>
    </div>

    <div class="sv-facts">
      <div v-for="fact in facts" :key="fact.label" class="sv-fact">
        <span>{{ fact.label }}</span>
        <strong>{{ fact.value }}</strong>
        <small>{{ fact.note }}</small>
      </div>
    </div>

    <div class="sv-servers">
      <article v-for="server in servers" :key="server.name" class="sv-server">
        <header class="sv-server__head">
          <span class="sv-server__index">{{ server.index }}</span>
          <span class="sv-server__role">{{ server.tag }}</span>
        </header>
        <div class="sv-server__name"><h3>{{ server.name }}</h3><code>{{ server.port }}</code></div>
        <dl>
          <div v-for="row in server.rows" :key="row[0]"><dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd></div>
        </dl>
        <p>{{ server.note }}</p>
      </article>
    </div>

    <div class="sv-matrix-heading">
      <div>
        <span class="sv-kicker">SUPPORTED CLIENTS</span>
        <h2 class="sv-title">客户端版本支持清单</h2>
      </div>
      <span class="sv-route-note"><i aria-hidden="true"></i>CrossBind 实际启用 · 所有转换路由 → 协议 2225</span>
    </div>

    <div class="sv-groups">
      <article v-for="group in groups" :key="group.title" class="sv-protocol-group" :class="'is-' + group.tone">
        <header>
          <div><span class="sv-group-range">{{ group.range }}</span><h3>{{ group.title }}</h3></div>
          <span class="sv-count">{{ group.rows.length }} 组协议</span>
        </header>
        <p class="sv-group-note">{{ group.note }}</p>
        <div class="sv-protocol-list">
          <div v-for="row in group.rows" :key="row.protocol" class="sv-protocol-row" :class="{ 'is-native': row.native }">
            <div class="sv-version-group">
              <strong>{{ row.versions.join(' / ') }}</strong>
              <span v-if="row.native" class="sv-native-badge">推荐客户端</span>
            </div>
            <div class="sv-protocol-meta">
              <span class="sv-mode">{{ row.native ? '原生直连' : 'CrossBind 接入' }}</span>
              <span class="sv-protocol">协议 <code>{{ row.protocol }}</code></span>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div class="sv-notes">
      <article class="sv-note sv-note--primary">
        <span class="sv-note__label">最稳妥的选择</span>
        <h3>原生 1.26.60 · 协议 2225</h3>
        <p>与服务器核心同版本，无需协议转换。首次游玩、遇到登录问题或准备跨服时，优先使用这一版本。</p>
      </article>
      <article class="sv-note">
        <span class="sv-note__label">支持范围说明</span>
        <h3>按协议清单，不是连续版本区间</h3>
        <p>清单之外的版本不保证能够接入。同协议别名均可使用；CrossBind 只转换协议，不代表新版附加包、物品、实体和跨服传输在旧版客户端上都能完整重现。</p>
      </article>
    </div>

    <p class="sv-foot">核对依据：两服已安装的 crossbind v1.0.2 覆盖清单与启动日志；大厅由 Nukkit-MOT 提供多版本接入，不经过上述 CrossBind 转换。</p>
  </section>
</template>

<script setup>
const facts = [
  { label: '推荐客户端', value: '1.26.60', note: '基岩版 · 协议 2225 · 原生直连' },
  { label: '原生运行核心', value: '1.26.60.6', note: 'BDS · LeviLamina 26.60.14' },
  { label: '跨版本组件', value: '1.0.2', note: 'CrossBind · Pier 26.60.2' },
  { label: '可接入协议', value: '12 组', note: '含原生基线 · 11 条转换路由' }
]

const servers = [
  { index: '01', name: '大厅', port: '42001', tag: '入口', rows: [['运行核心', 'Nukkit-MOT · git-aaf4bf5'], ['版本接入', '多版本兼容'], ['接入记录', '1.26.60 / 1.26.70']], note: '先连接大厅，再由 NPC 或 /menu 前往各玩法服。大厅不经过 CrossBind 转换。' },
  { index: '02', name: '生存服', port: '42010', tag: '长期经营', rows: [['运行核心', 'BDS 1.26.60.6 · 协议 2225'], ['加载器', 'LeviLamina 26.60.14'], ['跨版本', 'CrossBind 1.0.2 · 已启用']], note: '原生 1.26.60 最稳妥；清单内其他版本由 CrossBind 接入。' },
  { index: '03', name: '小游戏服', port: '42006', tag: '随时开局', rows: [['运行核心', 'BDS 1.26.60.6 · 协议 2225'], ['加载器', 'LeviLamina 26.60.14'], ['跨版本', 'CrossBind 1.0.2 · 已启用']], note: '与生存服使用同一套版本支持策略，清单内客户端均可接入。' }
]

const groups = [
  { title: '1.21 系列', range: 'LEGACY', tone: 'amber', note: '较早版本通过逐跳协议转换接入。', rows: [
    { versions: ['1.21.120'], protocol: 859 }, { versions: ['1.21.124'], protocol: 860 }, { versions: ['1.21.130'], protocol: 898 }
  ] },
  { title: '1.26 系列', range: 'CURRENT', tone: 'red', note: '含多个同协议版本组；标亮项为服务器原生版本。', rows: [
    { versions: ['1.26.0'], protocol: 924 }, { versions: ['1.26.10', '1.26.12'], protocol: 944 },
    { versions: ['1.26.20'], protocol: 975 }, { versions: ['1.26.30', '1.26.32'], protocol: 1001 },
    { versions: ['1.26.40'], protocol: 2168 }, { versions: ['1.26.45'], protocol: 2169 },
    { versions: ['1.26.50', '1.26.51'], protocol: 2193 }, { versions: ['1.26.60'], protocol: 2225, native: true },
    { versions: ['1.26.70'], protocol: 2259 }
  ] }
]
</script>

<style scoped>
.sv-board { display: grid; gap: 20px; margin: 26px 0 18px; }
.sv-heading, .sv-matrix-heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 18px; flex-wrap: wrap; }
.sv-kicker { display: block; margin-bottom: 7px; color: var(--vp-c-brand-1); font: 700 11px/1.3 ui-monospace, Consolas, monospace; letter-spacing: .16em; }
.vp-doc .sv-title { margin: 0; padding: 0; border: 0; font-size: clamp(24px, 3.1vw, 32px); line-height: 1.3; letter-spacing: -.025em; }
.sv-lead { max-width: 690px; margin: 10px 0 0 !important; color: var(--jc-ink-soft, var(--vp-c-text-2)); font-size: 15px !important; line-height: 1.75 !important; }
.sv-lead strong { color: var(--vp-c-text-1); }
.sv-checked { flex: none; padding: 6px 11px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 999px; background: var(--jc-surface, var(--vp-c-bg-soft)); color: var(--vp-c-text-3); font-size: 11px; letter-spacing: .03em; }
.sv-address { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 14px; padding: 13px 17px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 12px; background: var(--jc-surface, var(--vp-c-bg-soft)); }
.sv-address__label { color: var(--vp-c-text-2); font-size: 12px; font-weight: 650; letter-spacing: .05em; }
.sv-address code { padding: 2px 8px; border-radius: 6px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 15px; font-weight: 700; }
.sv-address__ports { margin-left: auto; color: var(--vp-c-text-2); font-size: 13px; }
.sv-facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.sv-fact { display: flex; flex-direction: column; min-width: 0; padding: 17px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 13px; background: var(--jc-surface, var(--vp-c-bg-soft)); box-shadow: var(--jc-shadow, none); }
.sv-fact > span { color: var(--vp-c-text-2); font-size: 12px; letter-spacing: .02em; }
.sv-fact strong { margin: 7px 0 3px; color: var(--vp-c-text-1); font-size: clamp(19px, 2vw, 23px); line-height: 1.3; font-variant-numeric: tabular-nums; }
.sv-fact small { color: var(--vp-c-text-3); font-size: 11.5px; line-height: 1.5; letter-spacing: 0; }
.sv-servers { display: grid; grid-template-columns: 1fr; gap: 10px; }
.sv-server { display: grid; grid-template-columns: 176px minmax(0, 1fr); column-gap: 20px; min-width: 0; padding: 18px 20px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 14px; background: var(--jc-surface, var(--vp-c-bg-soft)); box-shadow: var(--jc-shadow, none); }
.sv-server__head { grid-column: 1; grid-row: 1; display: flex; align-items: center; gap: 9px; }
.sv-server__index { color: var(--vp-c-brand-1); font: 800 12px/1 ui-monospace, Consolas, monospace; letter-spacing: .06em; }
.sv-server__role { padding: 3px 9px; border-radius: 999px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-size: 11px; font-weight: 600; }
.sv-server__name { grid-column: 1; grid-row: 2; display: flex; align-items: baseline; gap: 9px; margin-top: 8px; }
.sv-server__name h3 { margin: 0; color: var(--vp-c-text-1); font-size: 23px; font-weight: 750; letter-spacing: -.01em; }
.sv-server__name code { padding: 2px 7px; border-radius: 6px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-2); font-size: 12px; }
.sv-server dl { grid-column: 2; grid-row: 1 / span 2; align-self: center; display: grid; gap: 0; margin: 0; }
.sv-server dl > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; padding: 6px 0; border-bottom: 1px solid var(--jc-line, var(--vp-c-divider)); }
.sv-server dt { flex: none; color: var(--vp-c-text-3); font-size: 12px; }
.sv-server dd { margin: 0; color: var(--vp-c-text-1); font-size: 12.5px; font-weight: 550; text-align: right; }
.vp-doc .sv-server > p { grid-column: 1 / -1; margin: 11px 0 0 !important; padding-top: 10px; border-top: 1px dashed var(--jc-line, var(--vp-c-divider)); color: var(--vp-c-text-3); font-size: 12px !important; line-height: 1.7 !important; }
.sv-route-note { display: inline-flex; align-items: center; gap: 7px; color: var(--vp-c-text-3); font-size: 12px; }
.sv-route-note i { width: 7px; height: 7px; border-radius: 50%; background: var(--vp-c-brand-2); }
.sv-groups { display: grid; grid-template-columns: minmax(230px, .72fr) minmax(0, 1.28fr); gap: 14px; align-items: start; }
.sv-protocol-group { min-width: 0; padding: 20px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 14px; background: var(--jc-surface, var(--vp-c-bg-soft)); box-shadow: var(--jc-shadow, none); }
.sv-protocol-group > header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.sv-group-range { color: var(--vp-c-brand-1); font: 700 10px/1.3 ui-monospace, Consolas, monospace; letter-spacing: .15em; }
.vp-doc .sv-protocol-group h3 { margin: 4px 0 0; color: var(--vp-c-text-1); font-size: 19px; line-height: 1.35; }
.sv-count { flex: none; padding: 3px 9px; border-radius: 999px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-2); font-size: 11px; }
.vp-doc .sv-group-note { margin: 10px 0 13px !important; color: var(--vp-c-text-3); font-size: 12px !important; line-height: 1.65 !important; }
.sv-protocol-list { display: grid; gap: 5px; }
.sv-protocol-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; padding: 8px 10px; border: 1px solid transparent; border-radius: 9px; }
.sv-protocol-row:hover { background: var(--vp-c-bg-soft); }
.sv-protocol-row.is-native { border-color: rgba(198, 40, 40, .22); background: linear-gradient(100deg, rgba(198, 40, 40, .08), rgba(255, 179, 0, .07)); }
.sv-version-group { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; }
.sv-version-group strong { color: var(--vp-c-text-1); font-size: 14px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.sv-native-badge { padding: 2px 7px; border-radius: 999px; background: var(--vp-c-brand-2); color: #fff; font-size: 10px; font-weight: 650; white-space: nowrap; }
.sv-protocol-meta { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 7px; }
.sv-mode { color: var(--vp-c-text-3); font-size: 10.5px; white-space: nowrap; }
.is-native .sv-mode { color: var(--vp-c-brand-1); font-weight: 650; }
.sv-protocol { display: inline-flex; align-items: baseline; gap: 4px; color: var(--vp-c-text-3); font-size: 10px; white-space: nowrap; }
.sv-protocol code { min-width: 43px; padding: 2px 5px; border-radius: 5px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-2); font-size: 11px; text-align: center; }
.sv-notes { display: grid; grid-template-columns: .83fr 1.17fr; gap: 12px; }
.sv-note { min-width: 0; padding: 18px 20px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 13px; background: var(--vp-c-bg-soft); }
.sv-note--primary { border-color: rgba(198, 40, 40, .23); background: linear-gradient(115deg, rgba(198, 40, 40, .075), rgba(255, 179, 0, .055)); }
.sv-note__label { color: var(--vp-c-brand-1); font-size: 11px; font-weight: 700; letter-spacing: .06em; }
.vp-doc .sv-note h3 { margin: 6px 0 5px; color: var(--vp-c-text-1); font-size: 16px; line-height: 1.45; }
.vp-doc .sv-note p { margin: 0 !important; color: var(--vp-c-text-2); font-size: 13px !important; line-height: 1.75 !important; }
.vp-doc .sv-foot { margin: 0 !important; padding-top: 2px; color: var(--vp-c-text-3); font-size: 11.5px !important; line-height: 1.7 !important; }
@media (max-width: 980px) {
  .sv-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sv-groups { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .sv-board { gap: 14px; margin-top: 18px; }
  .sv-heading { align-items: flex-start; flex-direction: column; gap: 10px; }
  .sv-address { padding: 12px 13px; }
  .sv-address__ports { width: 100%; margin-left: 0; }
  .sv-facts { gap: 8px; }
  .sv-fact { padding: 13px; }
  .sv-protocol-group { padding: 15px; }
  .sv-server { display: block; padding: 15px; }
  .sv-server__head { justify-content: space-between; }
  .sv-server dl { margin: 14px 0 10px; }
  .sv-server dl > div { padding: 0 0 7px; }
  .vp-doc .sv-server > p { margin-top: 0 !important; padding-top: 0; border-top: 0; }
  .sv-groups, .sv-notes { grid-template-columns: 1fr; }
  .sv-route-note { line-height: 1.6; }
  .sv-protocol-row { align-items: flex-start; flex-direction: column; gap: 4px; padding: 9px 8px; }
  .sv-protocol-meta { width: 100%; justify-content: space-between; }
  .sv-notes { gap: 9px; }
}
</style>
