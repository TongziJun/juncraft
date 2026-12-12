// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './style.css'
import NewYearBanner from './components/NewYearBanner.vue'
import Countdown from './components/Countdown.vue'
import RankBoard from './components/RankBoard.vue'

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
  }
}
