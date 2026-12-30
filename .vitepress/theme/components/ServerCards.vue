<script setup>
import { servers, serverAddress } from '../../data/guide.mjs'
import CopyValue from './CopyValue.vue'
</script>

<template>
  <div class="jf-servers">
    <div v-for="s in servers" :key="s.id" class="jf-server-card">
      <div class="jf-server-card__head">
        <span class="jf-server-card__icon" aria-hidden="true">{{ s.icon }}</span>
        <div class="jf-server-card__title">
          <h3 class="jf-server-card__name">{{ s.name }}</h3>
          <p class="jf-server-card__sub">{{ s.subtitle }}</p>
        </div>
      </div>
      <p class="jf-server-card__desc">{{ s.desc }}</p>
      <div class="jf-server-card__net">
        <span class="jf-server-card__label">地址</span>
        <CopyValue :text="serverAddress" label="复制 IP" />
      </div>
      <div class="jf-server-card__net">
        <span class="jf-server-card__label">端口</span>
        <CopyValue :text="String(s.port)" label="复制端口" />
        <span class="jf-server-card__limit">人数上限：{{ s.limitText }}</span>
      </div>
      <a class="jf-server-card__go" :href="s.guide">{{ s.guideLabel }} →</a>
    </div>
  </div>
</template>

<style scoped>
.jf-servers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin: 22px 0;
}

.jf-server-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
}

.jf-server-card__head {
  display: flex;
  gap: 10px;
  align-items: center;
}

.jf-server-card__icon {
  font-size: 26px;
  line-height: 1;
}

.jf-server-card__title {
  min-width: 0;
}

.jf-server-card__name {
  margin: 0;
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
  border-top: none;
}

.jf-server-card__sub {
  margin: 2px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.jf-server-card__desc {
  flex: 1;
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}

.jf-server-card__net {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  font-size: 12px;
}

.jf-server-card__label {
  min-width: 32px;
  color: var(--vp-c-text-3);
}

.jf-server-card__limit {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.jf-server-card__go {
  margin-top: 4px;
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.jf-server-card__go:hover {
  text-decoration: underline;
}
</style>
