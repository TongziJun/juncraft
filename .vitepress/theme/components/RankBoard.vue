<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'

// 数据来源可通过 themeConfig.rank 配置：
//   dataUrl   —— 默认 /rank/data.json，可指向游戏服提供的 HTTP 接口（需允许跨域）
//   refreshMs —— 自动刷新间隔，默认 60 秒
const { theme } = useData()
const cfg = computed(() => theme.value.rank || {})
const dataUrl = computed(() => cfg.value.dataUrl || '/rank/data.json')
const refreshMs = computed(() => cfg.value.refreshMs ?? 60000)

const boards = [
  { key: 'overall', label: '总榜', icon: '🏅' },
  { key: 'parkour', label: '跑酷榜', icon: '🏃' },
  { key: 'werewolf', label: '狼人杀榜', icon: '🐺' },
  { key: 'minigame', label: '小游戏榜', icon: '🎲' }
]

const active = ref('overall')
const state = ref('loading') // loading | ready | error
const payload = ref(null)
let timer = null

const rows = computed(() => {
  const list = payload.value?.boards?.[active.value]
  return Array.isArray(list) ? list : []
})
const isOverall = computed(() => active.value === 'overall')
const updatedText = computed(() => {
  const t = payload.value?.updatedAt
  if (!t) return ''
  const d = new Date(t)
  if (Number.isNaN(d.getTime())) return String(t)
  return d.toLocaleString('zh-CN', { hour12: false })
})
const isEmpty = computed(() => state.value === 'ready' && rows.value.length === 0)

function medal(index) {
  return ['🥇', '🥈', '🥉'][index] || String(index + 1)
}

async function load() {
  try {
    const res = await fetch(`${dataUrl.value}?t=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    payload.value = await res.json()
    state.value = 'ready'
  } catch (e) {
    state.value = 'error'
  }
}

onMounted(() => {
  load()
  timer = setInterval(load, refreshMs.value)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="rank">
    <div class="rank__tabs" role="tablist">
      <button
        v-for="b in boards"
        :key="b.key"
        type="button"
        role="tab"
        class="rank__tab"
        :class="{ 'is-active': active === b.key }"
        :aria-selected="active === b.key"
        @click="active = b.key"
      >
        <span class="rank__tab-icon">{{ b.icon }}</span>{{ b.label }}
      </button>
    </div>

    <div v-if="state === 'loading'" class="rank__state">榜单加载中…</div>

    <div v-else-if="state === 'error'" class="rank__state rank__state--warn">
      ⚠️ 暂时读不到榜单数据，请稍后刷新；如持续报错，请到官方群反馈。
    </div>

    <div v-else-if="isEmpty" class="rank__state">
      <p class="rank__state-title">榜单尚未开放</p>
      <p class="rank__state-desc">活动开始后，这里会实时更新总榜与各分榜；目前还没有积分数据。</p>
    </div>

    <table v-else class="rank__table">
      <thead>
        <tr>
          <th class="rank__col-rank">排名</th>
          <th class="rank__col-name">玩家</th>
          <template v-if="isOverall">
            <th class="rank__col-num">跑酷</th>
            <th class="rank__col-num">狼人杀</th>
            <th class="rank__col-num">小游戏</th>
            <th class="rank__col-num">总积分</th>
          </template>
          <th v-else class="rank__col-num">积分</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="row.name + i">
          <td class="rank__col-rank">{{ medal(i) }}</td>
          <td class="rank__col-name">{{ row.name }}</td>
          <template v-if="isOverall">
            <td class="rank__col-num">{{ row.parkour ?? 0 }}</td>
            <td class="rank__col-num">{{ row.werewolf ?? 0 }}</td>
            <td class="rank__col-num">{{ row.minigame ?? 0 }}</td>
            <td class="rank__col-num rank__col-total">{{ row.total ?? row.score ?? 0 }}</td>
          </template>
          <td v-else class="rank__col-num rank__col-total">{{ row.score ?? 0 }}</td>
        </tr>
      </tbody>
    </table>

    <p class="rank__meta">
      <span v-if="updatedText">最后更新：{{ updatedText }}</span>
      <span v-else>数据来源：{{ dataUrl }}</span>
      <span class="rank__meta-sep">·</span>
      <span>每 {{ Math.round(refreshMs / 1000) }} 秒自动刷新</span>
    </p>
  </div>
</template>

<style scoped>
.rank {
  margin: 20px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.rank__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.rank__tab {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s;
}

.rank__tab:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-2);
}

.rank__tab.is-active {
  background: var(--vp-c-brand-3);
  border-color: var(--vp-c-brand-3);
  color: #fff;
}

.rank__tab-icon {
  font-size: 14px;
}

.rank__state {
  padding: 40px 20px;
  text-align: center;
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.rank__state--warn {
  color: var(--vp-c-warning-1);
}

.rank__state-title {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
}

.rank__state-desc {
  margin: 8px 0 0;
  font-size: 13px;
}

.rank__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  /* 覆盖 VitePress 默认表格样式 */
  display: table !important;
}

.rank__table th,
.rank__table td {
  padding: 10px 14px;
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
}

.rank__table thead th {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.rank__table tbody tr:last-child td {
  border-bottom: none;
}

.rank__table tbody tr:hover {
  background: var(--vp-c-brand-soft);
}

.rank__col-rank {
  width: 68px;
  text-align: center;
}

.rank__col-name {
  font-weight: 500;
}

.rank__col-num {
  width: 88px;
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.rank__col-total {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.rank__meta {
  margin: 0;
  padding: 10px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.rank__meta-sep {
  margin: 0 6px;
}

@media (max-width: 640px) {
  .rank__table th,
  .rank__table td {
    padding: 8px 10px;
    font-size: 13px;
  }

  .rank__col-num {
    width: 64px;
  }
}
</style>
