// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import './guide.css'
import NewYearBanner from './components/NewYearBanner.vue'
import Countdown from './components/Countdown.vue'
import RankBoard from './components/RankBoard.vue'
import LegacyRankBoard from './components/LegacyRankBoard.vue'
import CopyValue from './components/CopyValue.vue'
import GameCards from './components/GameCards.vue'
import GuideChecklist from './components/GuideChecklist.vue'
import GuideMeta from './components/GuideMeta.vue'
import ServerCards from './components/ServerCards.vue'
import ServerVersionBoard from './components/ServerVersionBoard.vue'
import JoinQuickStart from './components/JoinQuickStart.vue'
import GuideDirectory from './components/GuideDirectory.vue'
import CommandTable from './components/CommandTable.vue'

/** @type {import('vitepress').Theme} */
export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // 全站顶部庆典横幅
      'layout-top': () => h(NewYearBanner)
    })
  },
  enhanceApp({ app }) {
    // 在 md 里直接使用 <Countdown target="..." date-text="..." />
    app.component('Countdown', Countdown)
    // 在 md 里直接使用 <RankBoard />
    app.component('RankBoard', RankBoard)
    // 旧服荣耀榜（旧服 Ranking + LegacyMoney 快照）
    app.component('LegacyRankBoard', LegacyRankBoard)
    // 游玩教程用的公共组件
    app.component('CopyValue', CopyValue)
    app.component('GameCards', GameCards)
    app.component('GuideChecklist', GuideChecklist)
    app.component('GuideMeta', GuideMeta)
    app.component('ServerCards', ServerCards)
    app.component('ServerVersionBoard', ServerVersionBoard)
    app.component('JoinQuickStart', JoinQuickStart)
    app.component('GuideDirectory', GuideDirectory)
    app.component('CommandTable', CommandTable)
  }
}
