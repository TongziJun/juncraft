<script setup>
import { verifiedAt } from '../../data/guide.mjs'

const props = defineProps({
  /** 本页内容核对日期，默认用全站统一的核对日期 */
  date: { type: String, default: '' }
})
</script>

<template>
  <div class="jf-meta" role="note">
    <span class="jf-meta__icon" aria-hidden="true">🛠️</span>
    <span>
      本页依据 <strong>{{ date || verifiedAt }}</strong> 的服务端配置与源码整理；游戏内容如有调整，以游戏内实际为准。
    </span>
    <span class="jf-meta__sep" aria-hidden="true">·</span>
    <span>遇到问题可到官方群 <strong>837940467</strong> 反馈</span>
  </div>
</template>

<style scoped>
.jf-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: baseline;
  margin: 36px 0 0;
  padding: 10px 14px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-3);
  font-size: 12px;
  line-height: 1.6;
}

.jf-meta strong {
  color: var(--vp-c-text-2);
  font-weight: 600;
}

.jf-meta__icon {
  font-size: 13px;
}

.jf-meta__sep {
  opacity: 0.5;
}
</style>
