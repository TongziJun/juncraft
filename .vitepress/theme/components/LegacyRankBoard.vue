<script setup>
import { computed, onMounted, ref } from 'vue'

const state = ref('loading')
const payload = ref(null)
const active = ref('money')
const expanded = ref(false)

const boards = computed(() => payload.value?.boards || [])
const current = computed(() => boards.value.find((b) => b.key === active.value) || boards.value[0] || null)
const rows = computed(() => current.value?.rows || [])
const visibleRows = computed(() => (expanded.value ? rows.value : rows.value.slice(0, 10)))
const summary = computed(() => payload.value?.summary || {})
const snapshot = computed(() => payload.value?.snapshot || '')
const isTruncated = computed(() => rows.value.length > 10)

function fmt(n) {
  return Number(n || 0).toLocaleString('zh-CN')
}

const stats = computed(() => {
  const s = summary.value
  return [
    { icon: '👥', label: '有记录玩家', value: fmt(s.players), unit: '位' },
  { icon: '🪙', label: '第七周目金币总额', value: fmt(s.coins), unit: '金币' },
    { icon: '⏳', label: '累计在线', value: fmt(s.onlineMinutes), unit: '分钟', sub: '约 ' + fmt(Math.round((s.onlineMinutes || 0) / 60)) + ' 小时' },
    { icon: '⛏️', label: '挖掘方块', value: fmt(s.blocksMined), unit: '块' },
    { icon: '🧱', label: '放置方块', value: fmt(s.blocksPlaced), unit: '块' },
    { icon: '⚔️', label: '击杀生物', value: fmt(s.mobKills), unit: '只' },
    { icon: '💀', label: '玩家死亡', value: fmt(s.playerDeaths), unit: '次' },
    { icon: '💬', label: '聊天消息', value: fmt(s.chatMessages), unit: '条' },
    { icon: '🦘', label: '跳跃', value: fmt(s.jumps), unit: '次' },
    { icon: '🍗', label: '进食', value: fmt(s.foodEaten), unit: '次' },
    { icon: '🗑️', label: '丢弃物品', value: fmt(s.itemsDropped), unit: '次' },
    { icon: '🧿', label: '消耗图腾', value: fmt(s.totemsUsed), unit: '次' }
  ]
})

function medal(i) {
  return ['🥇', '🥈', '🥉'][i] || String(i + 1)
}

function barWidth(value) {
  const top = rows.value[0]?.value || 0
  if (!top) return 0
  return Math.max(4, Math.round((Number(value) / top) * 100))
}

function pick(key) {
  active.value = key
  expanded.value = false
}

onMounted(async () => {
  try {
    const res = await fetch('/rank/legacy.json', { cache: 'no-store' })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    payload.value = await res.json()
    state.value = 'ready'
  } catch (e) {
    state.value = 'error'
  }
})
</script>

<template>
  <div class="legacy">
    <div v-if="state === 'loading'" class="legacy__state">第七周目榜单正在加载…</div>
    <div v-else-if="state === 'error'" class="legacy__state legacy__state--warn">
      暂时读取不到第七周目榜单数据，请刷新页面重试。
    </div>
    <template v-else>
      <div class="legacy__head">
        <div>
          <span class="legacy__kicker">RANKING ARCHIVE</span>
          <h2>第七周目数据总览</h2>
        </div>
        <span class="legacy__snap">数据快照 · {{ snapshot }}</span>
      </div>

      <div class="legacy__stats" aria-label="第七周目统计数据">
        <div v-for="s in stats" :key="s.label" class="legacy__stat">
          <span class="legacy__stat-icon">{{ s.icon }}</span>
          <span class="legacy__stat-label">{{ s.label }}</span>
          <span class="legacy__stat-value">{{ s.value }}<small>{{ s.unit }}</small></span>
          <span v-if="s.sub" class="legacy__stat-sub">{{ s.sub }}</span>
        </div>
      </div>

      <div class="legacy__board">
        <div class="legacy__tabs" role="tablist" aria-label="第七周目排行榜分类">
          <button
            v-for="b in boards"
            :key="b.key"
            type="button"
            role="tab"
            class="legacy__tab"
            :class="{ 'is-active': active === b.key }"
            :aria-selected="active === b.key"
            @click="pick(b.key)"
          >
            <span>{{ b.icon }}</span>{{ b.name }}
          </button>
        </div>

        <div v-if="current" class="legacy__board-body">
          <div class="legacy__board-title">
            <div>
              <h3>{{ current.icon }} {{ current.name }}</h3>
              <p>{{ current.description }}</p>
            </div>
            <div class="legacy__board-total">
              <span>参与玩家</span>
              <b>{{ fmt(current.players) }} 位</b>
              <span>全服累计</span>
              <b>{{ fmt(current.total) }} {{ current.unit }}</b>
            </div>
          </div>

          <div class="legacy__table-wrap">
            <table class="legacy__table">
              <thead>
                <tr>
                  <th class="legacy__col-rank">排名</th>
                  <th>玩家</th>
                  <th class="legacy__col-value">数值 / {{ current.unit }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in visibleRows" :key="row.name + '-' + row.rank">
                  <td class="legacy__col-rank">{{ medal(i) }}</td>
                  <td class="legacy__col-name">{{ row.name }}</td>
                  <td class="legacy__col-value">
                    <div class="legacy__value-line">
                      <span class="legacy__num">{{ fmt(row.value) }}</span>
                      <span class="legacy__unit">{{ current.unit }}</span>
                    </div>
                    <div class="legacy__bar" aria-hidden="true">
                      <span :style="{ width: barWidth(row.value) + '%' }"></span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="isTruncated" class="legacy__more">
            <button type="button" @click="expanded = !expanded">
              {{ expanded ? '收起，只看前 10 名' : '展开第 11–' + rows.length + ' 名' }}
            </button>
          </div>
          <p class="legacy__meta">
            <span>每榜展示前 {{ rows.length }} 名</span>
            <span class="legacy__dot">·</span>
            <span>数据来自第七周目 Ranking-Data / LegacyMoney 存档</span>
            <span class="legacy__dot">·</span>
            <span>第七周目历史快照，不代表当前生存服数据</span>
          </p>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.legacy {
  margin: 22px 0 30px;
}

.legacy__state {
  padding: 40px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  text-align: center;
  font-size: 14px;
}

.legacy__state--warn {
  color: var(--vp-c-warning-1);
}

.legacy__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.legacy__kicker {
  display: block;
  margin-bottom: 4px;
  color: var(--vp-c-brand-1);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.16em;
}

.legacy__head h2 {
  margin: 0;
  border-top: none;
  padding-top: 0;
  line-height: 1.3;
}

.legacy__snap {
  padding: 4px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.legacy__stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.legacy__stat {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 12px 14px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background:
    radial-gradient(circle at 100% 0%, var(--vp-c-brand-soft), transparent 60%),
    var(--vp-c-bg);
}

.legacy__stat-icon {
  margin-bottom: 3px;
  font-size: 17px;
  line-height: 1.2;
}

.legacy__stat-label {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.legacy__stat-value {
  margin-top: 3px;
  color: var(--vp-c-text-1);
  font-size: clamp(17px, 2vw, 22px);
  font-weight: 800;
  line-height: 1.25;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.legacy__stat-value small {
  margin-left: 3px;
  color: var(--vp-c-text-3);
  font-size: 11px;
  font-weight: 500;
}

.legacy__stat-sub {
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.legacy__board {
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.legacy__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  padding: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.legacy__tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}

.legacy__tab:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-2);
}

.legacy__tab.is-active {
  border-color: var(--vp-c-brand-3);
  background: var(--vp-c-brand-3);
  color: #fff;
}

.legacy__board-body {
  padding: 16px 16px 0;
}

.legacy__board-title {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}

.legacy__board-title h3 {
  margin: 0 0 4px;
  padding-top: 0;
  border-top: none;
  color: var(--vp-c-text-1);
  font-size: 18px;
}

.legacy__board-title p {
  max-width: 520px;
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.65;
}

.legacy__board-total {
  display: grid;
  grid-template-columns: auto auto;
  gap: 1px 9px;
  padding: 8px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  font-size: 11px;
  line-height: 1.65;
}

.legacy__board-total span {
  color: var(--vp-c-text-3);
}

.legacy__board-total b {
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-align: right;
  white-space: nowrap;
}

.legacy__table-wrap {
  overflow-x: auto;
  margin: 0 -16px;
}

.legacy__table {
  width: 100%;
  margin: 0;
  display: table !important;
  border-collapse: collapse;
  font-size: 14px;
}

.legacy__table th,
.legacy__table td {
  padding: 9px 16px;
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  background: transparent;
  text-align: left;
  vertical-align: middle;
}

.legacy__table thead th {
  color: var(--vp-c-text-3);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.legacy__table tbody tr:last-child td {
  border-bottom: none;
}

.legacy__table tbody tr:hover td {
  background: var(--vp-c-brand-soft);
}

.legacy__col-rank {
  width: 56px;
  text-align: center !important;
  white-space: nowrap;
}

.legacy__col-name {
  min-width: 120px;
  color: var(--vp-c-text-1);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.legacy__col-value {
  width: 38%;
  min-width: 180px;
  text-align: right !important;
}

.legacy__value-line {
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 4px;
}

.legacy__num {
  color: var(--vp-c-brand-1);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}

.legacy__unit {
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.legacy__bar {
  height: 4px;
  margin-top: 4px;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  overflow: hidden;
}

.legacy__bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--vp-c-brand-2), var(--vp-c-brand-1));
}

.legacy__more {
  margin: 12px 0 4px;
  text-align: center;
}

.legacy__more button {
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  cursor: pointer;
}

.legacy__more button:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.legacy__meta {
  margin: 0 -16px;
  padding: 10px 16px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-3);
  font-size: 11px;
  line-height: 1.7;
}

.legacy__dot {
  margin: 0 6px;
}

@media (max-width: 760px) {
  .legacy__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .legacy__tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 10px;
    scrollbar-width: thin;
  }

  .legacy__board-body {
    padding: 13px 12px 0;
  }

  .legacy__table-wrap,
  .legacy__meta {
    margin-left: -12px;
    margin-right: -12px;
  }

  .legacy__table th,
  .legacy__table td {
    padding: 8px 12px;
    font-size: 13px;
  }

  .legacy__col-value {
    min-width: 150px;
  }
}
</style>
