<script setup>
// 顶部服务器横幅：固定在最顶部，高度通过 --vp-layout-top-height 告知 VitePress，
// 由框架自动把导航栏、侧边栏、正文整体下移（手机端同样生效）。
// 手机端用更精简的文案：JUNCRAFT 服务器 →
</script>

<template>
  <div class="ny-banner">
    <a class="ny-banner__inner" href="/join">
      <span class="ny-banner__emoji">🏰</span>
      <span class="ny-banner__text ny-banner__text--full">
        <span class="ny-banner__brand">JUNCRAFT</span>
        <span class="ny-banner__gold">基岩版社区服务器</span>
        <span class="ny-banner__sep">·</span>
        <span class="ny-banner__gold">110.42.109.24:42001</span>
      </span>
      <span class="ny-banner__text ny-banner__text--short">
        <span class="ny-banner__gold">JUNCRAFT 服务器</span>
        <span class="ny-banner__arrow">→</span>
      </span>
      <span class="ny-banner__cta">加入我们 →</span>
    </a>
  </div>
</template>
