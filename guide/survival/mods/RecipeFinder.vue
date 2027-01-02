<script setup>
import { ref, computed, watch } from 'vue'
import rows from './recipes.json'

const query = ref(''), pack = ref(''), station = ref(''), mode = ref('全部')
const limit = ref(12)
const packs = [...new Set(rows.map(r => r.p))]
const stations = [...new Set(rows.flatMap(r => r.s))]
const matches = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/)
  return rows.filter(r => {
    if ((pack.value && pack.value !== r.p) || (station.value && !r.s.includes(station.value))) return false
    const text = [mode.value !== '材料' ? r.n : '', mode.value !== '成品' ? r.g.flat().join(' ') : ''].join(' ').toLowerCase()
    return words.every(w => text.includes(w))
  })
})
watch([query, pack, station, mode], () => { limit.value = 12 })
function reset(word = '') {
  query.value = word
  pack.value = station.value = ''
  mode.value = '全部'
  limit.value = 12
}
</script>

<template>
  <div class="finder">
    <div class="filters">
      <input v-model="query" type="search" placeholder="例如：稻米 鸡蛋" aria-label="搜索配方" />
      <select v-model="mode" aria-label="查找范围"><option>全部</option><option>成品</option><option>材料</option></select>
      <select v-model="pack" aria-label="附加包"><option value="">全部模组</option><option v-for="p in packs" :key="p">{{ p }}</option></select>
      <select v-model="station" aria-label="制作站"><option value="">全部制作站</option><option v-for="s in stations" :key="s">{{ s }}</option></select>
    </div>
    <div class="actions">
      <button v-for="w in ['牛肉馅','稻米','玉米','蛋包饭','橡木椅子','酒桶']" :key="w" @click="reset(w)">{{ w }}</button>
      <button @click="reset()">清空筛选</button>
    </div>
    <p role="status">匹配 {{ matches.length }} / {{ rows.length }} 条 · {{ matches.length ? `已显示 ${Math.min(limit, matches.length)} 条` : '试试缩短关键词或清空筛选' }}</p>
    <div class="cards">
      <section v-for="(r,i) in matches.slice(0,limit)" :key="i">
        <small>{{ r.p }} · {{ r.m }}</small>
        <strong>{{ r.n }}</strong>
        <div class="work">{{ r.s.join(' / ') }}</div>
        <div v-if="r.m === '按图摆放'" class="grid" :style="{gridTemplateColumns:`repeat(${r.g[0].length},1fr)`}">
          <span v-for="(t,j) in r.g.flat()" :key="j" :class="{ blank: !t }">{{ t || '·' }}</span>
        </div>
        <div v-else>{{ r.g.flat().join(r.m.includes('→') ? ' → ' : ' + ') }}</div>
      </section>
    </div>
    <button v-if="limit < matches.length" class="more" @click="limit += 12">显示更多（还剩 {{ matches.length-limit }} 条）</button>
  </div>
</template>

<style scoped>
.finder { margin: 20px 0; font-size: 14px; line-height: 1.6; }
.filters,.cards,.grid { display:grid; gap:10px; grid-template-columns:repeat(2,minmax(0,1fr)); }
input,select,button,section { border:1px solid var(--vp-c-divider); border-radius:10px; padding:9px 12px; min-width:0; color:var(--vp-c-text-1); background:var(--vp-c-bg); }
select { appearance:auto; }
.actions { display:flex; flex-wrap:wrap; gap:6px; margin-top:12px; }
button { color:var(--vp-c-brand-1); background:var(--vp-c-brand-soft); padding:5px 9px; }
button:hover,:focus-visible { outline:2px solid var(--vp-c-brand-1); }
section { padding:16px; overflow-wrap:anywhere; }
strong { display:block; font-size:17px; margin:4px 0; }
small { color:var(--vp-c-text-2); font-size:13px; }
.work { color:var(--vp-c-brand-1); margin-bottom:10px; }
.grid { gap:4px; }
.grid span { display:grid; place-items:center; text-align:center; background:var(--vp-c-bg-soft); padding:6px 2px; border-radius:5px; font-size:13px; }
.blank { opacity:.5; }
.more { width:100%; margin-top:14px; padding:10px; }
@media(max-width:600px){ .cards{grid-template-columns:1fr} .filters{gap:5px} input,select{font-size:16px;padding:8px 5px} }
</style>
