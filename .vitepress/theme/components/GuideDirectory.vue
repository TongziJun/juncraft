<template>
  <div class="gd-grid">
    <section v-for="(group, index) in groups" :key="group.title" class="gd-group">
      <header>
        <span class="gd-index">0{{ index + 1 }}</span>
        <div><span class="gd-kicker">{{ group.kicker }}</span><h3>{{ group.title }}</h3></div>
      </header>
      <p class="gd-desc">{{ group.description }}</p>
      <nav :aria-label="group.title + '教程'">
        <a v-for="item in group.links" :key="item.link" :href="item.link">
          <span><strong>{{ item.title }}</strong><small>{{ item.desc }}</small></span>
          <i aria-hidden="true">→</i>
        </a>
      </nav>
    </section>
  </div>
</template>

<script setup>
const groups = [
  {
    kicker: 'SURVIVE',
    title: '生存根基',
    description: '先站稳脚跟，再慢慢把这里变成自己的世界。',
    links: [
      { title: '生存服入门', desc: '新手礼包、主菜单与第一次生存路线 · /menu', link: '/guide/survival/' },
      { title: '生存服模组指南', desc: '农耕、厨房、远征、宴席、酒馆、家具与投影', link: '/guide/survival/mods/' },
      { title: '模组配方查询', desc: '按成品、材料和制作站查摆法与用途', link: '/guide/survival/mods/recipes' },
      { title: '金币、经济与商店', desc: '官方商店、玩家市场、回收、经济菜单与红包', link: '/guide/survival/economy' },
      { title: '领地系统', desc: '圈地、费用、信任成员与权限', link: '/guide/survival/land' },
      { title: '生存指令速查', desc: '按功能分组的全部指令，可搜索、可复制', link: '/guide/survival/commands' }
    ]
  },
  {
    kicker: 'TOGETHER',
    title: '一起玩与个性化',
    description: '加入伙伴、保护成果，也保留自己的节奏。',
    links: [
      { title: '公会', desc: '建会入会、职称官职、升级任务与领空', link: '/guide/survival/guild' },
      { title: '邮件系统', desc: '给玩家写信、寄金币与物品、撤回与系统邮件', link: '/guide/survival/mail' },
      { title: '好友与黑名单', desc: '好友申请、私信、每日赠送与屏蔽管理', link: '/guide/survival/social' },
      { title: '决斗与其他玩法', desc: '决斗、铁块电梯、互传、红包与公告', link: '/guide/survival/activities' },
      { title: '生存飞行', desc: '套餐、自选分钟数与公会领空规则', link: '/guide/survival/flight' },
      { title: '实体清理', desc: '投票清理机制、保护范围与常见问题', link: '/guide/survival/clean' }
    ]
  },
  {
    kicker: 'ONLINE & HELP',
    title: '网页服务与帮助',
    description: '离开游戏后继续查看；卡住时直接查答案。',
    links: [
      { title: '玩家面板（WebHub）', desc: '游戏内 /web 注册，使用网页上的领地、商店与公会服务', link: '/guide/webhub' },
      { title: '网页地图', desc: '查看个人领地与公会成员领地的版图总和', link: '/guide/survival/webmap' },
      { title: '行为日志查询', desc: '使用 WebHub 账号查看全服行为记录或切换到我的记录', link: '/guide/survival/logs' },
      { title: '常见问题', desc: '连接失败、版本不匹配、卡顿和人数不足', link: '/guide/faq' },
      { title: '一页速查卡', desc: '地址、端口与常用指令，适合手机收藏', link: '/guide/cheatsheet' }
    ]
  }
]
</script>

<style scoped>
.gd-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 18px 0 22px; }
.gd-group { min-width: 0; padding: 19px; border: 1px solid var(--jc-line, var(--vp-c-divider)); border-radius: 15px; background: var(--jc-surface, var(--vp-c-bg-soft)); box-shadow: var(--jc-shadow, none); }
.gd-group > header { display: flex; align-items: center; gap: 10px; }
.gd-index { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border: 1px solid color-mix(in srgb, var(--vp-c-brand-2) 24%, var(--jc-line, var(--vp-c-divider))); border-radius: 9px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font: 800 11px/1 ui-monospace, Consolas, monospace; }
.gd-kicker { display: block; color: var(--vp-c-text-3); font: 700 9px/1.3 ui-monospace, Consolas, monospace; letter-spacing: .12em; }
.vp-doc .gd-group h3 { margin: 2px 0 0; padding: 0; border: 0; color: var(--vp-c-text-1); font-size: 18px; line-height: 1.4; }
.vp-doc .gd-desc { min-height: 40px; margin: 11px 0 8px !important; color: var(--vp-c-text-2); font-size: 12px !important; line-height: 1.65 !important; }
.gd-group nav { display: grid; gap: 2px; }
.vp-doc .gd-group nav a { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 7px; border-radius: 8px; color: var(--vp-c-text-1); text-decoration: none; transition: background-color .18s, color .18s; }
.vp-doc .gd-group nav a:hover { background: var(--vp-c-bg-soft); color: var(--vp-c-brand-1); text-decoration: none; }
.gd-group nav a > span { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.gd-group nav strong { color: inherit; font-size: 13px; font-weight: 650; line-height: 1.45; }
.gd-group nav small { color: var(--vp-c-text-3); font-size: 11px; line-height: 1.55; letter-spacing: 0; }
.gd-group nav i { flex: none; color: var(--vp-c-brand-1); font-size: 13px; font-style: normal; opacity: .75; }
@media (max-width: 900px) {
  .gd-grid { grid-template-columns: 1fr; }
  .vp-doc .gd-desc { min-height: 0; }
}
@media (max-width: 600px) {
  .gd-group { padding: 16px; }
  .gd-grid { gap: 10px; }
}
</style>
