<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { commands, verifiedAt } from '../../data/guide.mjs'

const query = ref('')
const group = ref('全部')
const groups = ['全部', ...new Set(commands.map((c) => c.group))]

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return commands.filter((c) => {
    if (group.value !== '全部' && c.group !== group.value) return false
    if (!q) return true
    const haystack = [c.cmd, c.alias, c.desc, c.note, c.group].filter(Boolean).join(' ').toLowerCase()
    return haystack.includes(q)
  })
})

const copied = ref('')
let resetTimer = null

function legacyCopy(value) {
  try {
    const ta = document.createElement('textarea')
    ta.value = value
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-9999px'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch (e) {
    return false
  }
}

async function copy(cmd) {
  let ok = false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(cmd)
      ok = true
    }
  } catch (e) {
    ok = false
  }
  if (!ok) ok = legacyCopy(cmd)
  if (!ok) return
  copied.value = cmd
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = ''
  }, 1600)
}

onUnmounted(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <div class="jf-cmd">
    <div class="jf-cmd__toolbar">
      <input
        v-model="query"
        class="jf-cmd__search"
        type="search"
        placeholder="搜索指令或功能：领地、商店、签到、传送…"
        aria-label="搜索指令或功能"
      />
      <div class="jf-cmd__chips" role="group" aria-label="指令分类">
        <button
          v-for="g in groups"
          :key="g"
          type="button"
          class="jf-cmd__chip"
          :class="{ 'is-active': group === g }"
          :aria-pressed="group === g"
          @click="group = g"
        >
          {{ g }}
        </button>
      </div>
    </div>

    <p class="jf-cmd__count">
      显示 {{ filtered.length }} / {{ commands.length }} 条
      <span class="jf-cmd__dot">·</span>
      依据 {{ verifiedAt }} 服务端配置整理，具体以游戏内提示为准
    </p>

    <div class="jf-cmd__scroll">
      <table class="jf-cmd__table">
        <thead>
          <tr>
            <th>指令</th>
            <th>作用</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.cmd">
            <td class="jf-cmd__cell-cmd">
              <div class="jf-cmd__line">
                <code class="jf-cmd__code">{{ c.cmd }}</code>
                <button
                  type="button"
                  class="jf-cmd__copy"
                  :class="{ 'is-done': copied === c.cmd }"
                  :aria-label="`复制指令 ${c.cmd}`"
                  @click="copy(c.cmd)"
                >
                  {{ copied === c.cmd ? '已复制' : '复制' }}
                </button>
              </div>
              <div v-if="c.alias" class="jf-cmd__alias">别名：{{ c.alias }}</div>
              <div class="jf-cmd__group">{{ c.group }}</div>
            </td>
            <td>{{ c.desc }}</td>
            <td class="jf-cmd__note">{{ c.note || '—' }}</td>
          </tr>
          <tr v-if="filtered.length === 0">
            <td colspan="3" class="jf-cmd__empty">
              没有找到匹配的指令。换个关键词试试，例如「领地」「商店」「签到」。
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.jf-cmd {
  margin: 18px 0;
}

.jf-cmd__toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jf-cmd__search {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  outline: none;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  line-height: 1.5;
  transition: border-color 0.2s;
}

.jf-cmd__search:focus {
  border-color: var(--vp-c-brand-2);
}

.jf-cmd__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.jf-cmd__chip {
  padding: 3px 11px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.6;
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s;
}

.jf-cmd__chip:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.jf-cmd__chip.is-active {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.jf-cmd__count {
  margin: 10px 0 12px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.jf-cmd__dot {
  margin: 0 4px;
}

.jf-cmd__scroll {
  overflow-x: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  -webkit-overflow-scrolling: touch;
}

.jf-cmd__table {
  width: 100%;
  min-width: 620px;
  margin: 0 !important;
  border-collapse: collapse;
  display: table !important;
  font-size: 13px;
}

.jf-cmd__table th,
.jf-cmd__table td {
  padding: 10px 12px;
  border: none;
  border-bottom: 1px solid var(--vp-c-divider);
  text-align: left;
  vertical-align: top;
  line-height: 1.6;
}

.jf-cmd__table th {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.jf-cmd__table tbody tr:last-child td {
  border-bottom: none;
}

.jf-cmd__table tbody tr:nth-child(2n) {
  background: var(--vp-c-bg-soft);
}

.jf-cmd__cell-cmd {
  min-width: 190px;
}

.jf-cmd__line {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.jf-cmd__code {
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.jf-cmd__table tbody tr:nth-child(2n) .jf-cmd__code {
  background: var(--vp-c-bg);
}

.jf-cmd__copy {
  padding: 1px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-3);
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
}

.jf-cmd__copy:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.jf-cmd__copy.is-done {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.jf-cmd__alias {
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 11.5px;
}

.jf-cmd__group {
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.jf-cmd__note {
  color: var(--vp-c-text-2);
}

.jf-cmd__empty {
  padding: 22px 12px !important;
  color: var(--vp-c-text-3);
  text-align: center !important;
}
</style>
