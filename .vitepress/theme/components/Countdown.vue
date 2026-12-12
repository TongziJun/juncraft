<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  /** 目标时间，ISO 8601，带时区 */
  target: { type: String, default: '2027-02-05T19:30:00+08:00' },
  /** 页面上展示给玩家看的时间文案 */
  dateText: { type: String, default: '2027.02.05 19:30' },
  label: { type: String, default: '预计开服（除夕）' }
})

const mounted = ref(false)
const now = ref(0)
let timer

const targetTime = computed(() => new Date(props.target).getTime())
const remain = computed(() => Math.max(0, targetTime.value - now.value))
const started = computed(() => mounted.value && remain.value === 0)

const cells = computed(() => [
  { num: Math.floor(remain.value / 86400000), label: '天' },
  { num: Math.floor((remain.value % 86400000) / 3600000), label: '时' },
  { num: Math.floor((remain.value % 3600000) / 60000), label: '分' },
  { num: Math.floor((remain.value % 60000) / 1000), label: '秒' }
])

onMounted(() => {
  now.value = Date.now()
  mounted.value = true
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<template>
  <div class="ny-countdown">
    <template v-if="started">
      <div class="ny-countdown__cell" style="min-width: auto; padding: 14px 24px">
        <span class="ny-countdown__num">🎉 活动进行中</span>
        <span class="ny-countdown__label">新年快乐，欢迎回家</span>
      </div>
    </template>
    <template v-else>
      <div v-for="cell in cells" :key="cell.label" class="ny-countdown__cell">
        <span class="ny-countdown__num">{{ mounted ? cell.num : '--' }}</span>
        <span class="ny-countdown__label">{{ cell.label }}</span>
      </div>
      <p class="ny-countdown__tip">
        {{ label }}：{{ dateText }}（时间以最新公告为准）
      </p>
    </template>
  </div>
</template>
