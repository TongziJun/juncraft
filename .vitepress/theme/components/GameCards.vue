<script setup>
import { computed, ref } from 'vue'
import { games, gameGroups } from '../../data/guide.mjs'

const active = ref('all')
const filtered = computed(() =>
  active.value === 'all' ? games : games.filter((g) => g.groups.includes(active.value))
)
</script>

<template>
  <div class="jf-games">
    <div class="jf-games__filters" role="group" aria-label="按人数筛选小游戏">
      <button
        v-for="g in gameGroups"
        :key="g.key"
        type="button"
        class="jf-games__chip"
        :class="{ 'is-active': active === g.key }"
        :aria-pressed="active === g.key"
        @click="active = g.key"
      >
        {{ g.label }}
      </button>
      <span class="jf-games__count">共 {{ filtered.length }} 个玩法</span>
    </div>

    <div class="jf-games__grid">
      <a v-for="game in filtered" :key="game.id" class="jf-game-card" :href="game.path">
        <span class="jf-game-card__icon" aria-hidden="true">{{ game.icon }}</span>
        <span class="jf-game-card__body">
          <span class="jf-game-card__title">
            {{ game.name }}
            <span class="jf-game-card__en">{{ game.en }}</span>
          </span>
          <span class="jf-game-card__meta">
            <span class="jf-pill">{{ game.players }}</span>
            <span v-for="t in game.tags" :key="t" class="jf-pill jf-pill--soft">{{ t }}</span>
          </span>
          <span class="jf-game-card__summary">{{ game.summary }}</span>
        </span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.jf-games {
  margin: 20px 0;
}

.jf-games__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin-bottom: 14px;
}

.jf-games__chip {
  padding: 4px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s;
}

.jf-games__chip:hover {
  border-color: var(--vp-c-brand-2);
  color: var(--vp-c-brand-1);
}

.jf-games__chip.is-active {
  border-color: var(--vp-c-brand-2);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.jf-games__count {
  margin-left: auto;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.jf-games__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 12px;
}

.jf-game-card {
  display: flex;
  gap: 10px;
  padding: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition:
    border-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}

.jf-game-card:hover {
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 8px 20px -14px rgba(198, 40, 40, 0.55);
  transform: translateY(-2px);
}

.jf-game-card__icon {
  flex-shrink: 0;
  font-size: 24px;
  line-height: 1.2;
}

.jf-game-card__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.jf-game-card__title {
  color: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
}

.jf-game-card__en {
  margin-left: 4px;
  color: var(--vp-c-text-3);
  font-size: 11px;
  font-weight: 400;
}

.jf-game-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.jf-game-card__summary {
  color: var(--vp-c-text-2);
  font-size: 12.5px;
  line-height: 1.55;
}
</style>
