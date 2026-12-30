<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { checklist } from '../../data/guide.mjs'

const STORAGE_KEY = 'juncraft-guide-checklist-v1'

const done = ref({})
const ready = ref(false)
const total = checklist.length

const completed = computed(() => checklist.filter((item) => done.value[item.id]).length)
const percent = computed(() => Math.round((completed.value / total) * 100))

onMounted(() => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      if (saved && typeof saved === 'object') {
        const next = {}
        for (const item of checklist) {
          if (saved[item.id]) next[item.id] = true
        }
        done.value = next
      }
    }
  } catch (e) {
    // localStorage 不可用（无痕模式等）时仍可勾选，只是不保存
  }
  ready.value = true
})

watch(
  done,
  (value) => {
    if (!ready.value) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch (e) {
      // 忽略存储失败
    }
  },
  { deep: true }
)

function reset() {
  done.value = {}
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    // 忽略
  }
}
</script>

<template>
  <div class="jf-check">
    <div class="jf-check__head">
      <span class="jf-check__progress-text">
        已完成 <strong>{{ ready ? completed : 0 }}</strong> / {{ total }} 步
      </span>
      <button type="button" class="jf-check__reset" :disabled="!ready || completed === 0" @click="reset">
        重置进度
      </button>
    </div>
    <div class="jf-check__bar" role="progressbar" :aria-valuenow="completed" aria-valuemin="0" :aria-valuemax="total" aria-label="新手清单完成进度">
      <span class="jf-check__bar-fill" :style="{ width: percent + '%' }"></span>
    </div>
    <ul class="jf-check__list">
      <li v-for="item in checklist" :key="item.id" class="jf-check__item" :class="{ 'is-done': done[item.id] }">
        <label class="jf-check__label">
          <input v-model="done[item.id]" type="checkbox" class="jf-check__box" />
          <span>{{ item.label }}</span>
        </label>
        <a v-if="item.link" class="jf-check__go" :href="item.link">去看看 →</a>
      </li>
    </ul>
    <p class="jf-check__tip">进度只保存在你这台设备的浏览器里，不会上传。</p>
  </div>
</template>

<style scoped>
.jf-check {
  margin: 20px 0;
  padding: 16px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.jf-check__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.jf-check__progress-text {
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.jf-check__progress-text strong {
  color: var(--vp-c-brand-1);
  font-size: 15px;
}

.jf-check__reset {
  padding: 2px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-3);
  font-size: 12px;
  cursor: pointer;
}

.jf-check__reset:disabled {
  opacity: 0.45;
  cursor: default;
}

.jf-check__reset:not(:disabled):hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.jf-check__bar {
  height: 6px;
  margin: 10px 0 14px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--vp-c-divider);
}

.jf-check__bar-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--vp-c-brand-1), var(--jf-gold, #ffb300));
  transition: width 0.25s ease;
}

.jf-check__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jf-check__item {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  align-items: center;
  justify-content: space-between;
  padding: 2px 0;
}

.jf-check__label {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
  color: var(--vp-c-text-1);
  font-size: 13.5px;
  line-height: 1.6;
  cursor: pointer;
}

.jf-check__item.is-done .jf-check__label > span {
  color: var(--vp-c-text-3);
  text-decoration: line-through;
}

.jf-check__box {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--vp-c-brand-2);
}

.jf-check__go {
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  text-decoration: none;
}

.jf-check__go:hover {
  text-decoration: underline;
}

.jf-check__tip {
  margin: 12px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12px;
}
</style>
