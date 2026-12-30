<script setup>
import { onUnmounted, ref } from 'vue'

const props = defineProps({
  /** 要复制的文本 */
  text: { type: String, required: true },
  /** 按钮文案 */
  label: { type: String, default: '复制' },
  /** 复制成功后的按钮文案 */
  copiedLabel: { type: String, default: '已复制 ✓' },
  /** 无障碍名称；不传则用 label + text 拼出 */
  ariaLabel: { type: String, default: '' }
})

const copied = ref(false)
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

async function copy() {
  let ok = false
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(props.text)
      ok = true
    }
  } catch (e) {
    ok = false
  }
  if (!ok) ok = legacyCopy(props.text)
  if (!ok) return
  copied.value = true
  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copied.value = false
  }, 1600)
}

onUnmounted(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <span class="jf-copy">
    <code class="jf-copy__text">{{ text }}</code>
    <button
      type="button"
      class="jf-copy__btn"
      :class="{ 'is-done': copied }"
      :aria-label="ariaLabel || `${label} ${text}`"
      @click="copy"
    >
      {{ copied ? copiedLabel : label }}
    </button>
  </span>
</template>

<style scoped>
.jf-copy {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
  max-width: 100%;
  vertical-align: middle;
}

.jf-copy__text {
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.92em;
  white-space: nowrap;
}

.jf-copy__btn {
  padding: 2px 9px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s;
}

.jf-copy__btn:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.jf-copy__btn.is-done {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>
