<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

// 只在首页显示：内页有固定侧边栏，顶部横幅会和侧边栏打架
const { frontmatter } = useData()
const isHome = computed(() => frontmatter.value.layout === 'home')
</script>

<template>
  <div v-if="isHome" class="ny-banner">
    <a class="ny-banner__inner" href="/event">
      <span>🎊</span>
      <span>
        JUNCRAFT <span class="ny-banner__gold">2027 新年庆典</span>
        · 特别活动服务器 <span class="ny-banner__gold">juncraft.xyz:42001</span>
      </span>
      <span class="ny-banner__cta">活动详情 →</span>
    </a>
  </div>
</template>
