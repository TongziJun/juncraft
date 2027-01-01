import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: 'JUNCRAFT',
  description:
    'JUNCRAFT 基岩版社区服务器 · 大厅、生存、小游戏三服互通。地址 110.42.109.24，大厅端口 42001。',

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/images/logo-mark.png' }],
    ['meta', { name: 'theme-color', content: '#C62828' }],
    ['meta', { name: 'author', content: 'JUNCRAFT 管理组' }]
  ],

  // 旧版独立信息页保留永久跳转，内容统一在「加入我们」连接指南。
  transformHead({ pageData }) {
    if (pageData.relativePath === 'server-info.md') {
      return [
        ['meta', { 'http-equiv': 'refresh', content: '0; url=/join#versions' }],
        ['meta', { name: 'robots', content: 'noindex' }]
      ]
    }
  },

  // 页面底部显示「最后更新于」：依赖 git 提交时间。
  // 本地没有 git / 不是 git 仓库时开启会直接构建失败，因此只在 CI（GitHub Actions）中启用。
  lastUpdated: Boolean(process.env.CI),

  // 生成 sitemap.xml，方便搜索引擎收录
  sitemap: { hostname: 'https://mc.juncraft.xyz' },

  // README.md 是仓库说明，不作为站点页面参与构建
  // rank-service 下是积分服务的接入文档，只给运维看，不应被编进公开站点
  srcExclude: ['README.md', 'rank-service/**', 'notice.md'],

  markdown: {
    image: { lazyLoading: true }
  },

  themeConfig: {
    logo: '/images/logo-mark.png',
    nav: [
      {
        text: '开始游玩',
        items: [
          { text: '加入我们', link: '/join' },
          { text: '游玩指南', link: '/features' },
          { text: '教程总览', link: '/guide/' },
          { text: '版本与兼容', link: '/join#versions' }
        ]
      },
      {
        text: '游戏服务',
        items: [
          { text: '三服特色', link: '/features' },
          { text: '网页地图', link: 'http://110.42.109.24:42007/', target: '_blank', rel: 'noreferrer' },
          { text: '玩家面板', link: 'http://110.42.109.24:42009/', target: '_blank', rel: 'noreferrer' },
          { text: '田园筑梦', link: 'http://110.42.109.24:42005/builder/', target: '_blank', rel: 'noreferrer' },
          { text: '新春庆典', link: 'http://110.42.109.24:42005/', target: '_blank', rel: 'noreferrer' }
        ]
      },
      {
        text: '社区服务',
        items: [
          { text: '反馈举报', link: 'http://110.42.109.24:42008/', target: '_blank', rel: 'noreferrer' },
          { text: '处罚公示', link: 'http://110.42.109.24:42008/penalties', target: '_blank', rel: 'noreferrer' },
          { text: '玩家守则', link: '/player-rules' },
          { text: '管理团队', link: '/team' },
          { text: '赞助榜单', link: '/zanzhu' }
        ]
      },
      { text: '更新日志', link: '/updates' },
      { text: '加入我们', link: '/join' }
    ],

    sidebar: [
      {
        items: [{ text: '首页', link: '/' }, { text: '更新日志', link: '/updates' }]
      },
      {
        text: '游戏服务',
        items: [
          { text: '游玩指南', link: '/features' },
          { text: '加入我们', link: '/join' },
          { text: '新春庆典', link: 'http://110.42.109.24:42005/', target: '_blank', rel: 'noreferrer' },
          { text: '管理条例', link: '/tos' },
          { text: '玩家规则', link: '/player-rules' },
          { text: '管理规范', link: '/optos' },
          { text: '管理团队', link: '/team' }
        ]
      },
      {
        text: '意见反馈',
        items: [
          { text: '栏目总览', link: '/feedback-center' },
          { text: '意见反馈', link: '/feedback' },
          { text: '玩家举报', link: '/report' }
        ]
      },
      {
        text: '🎮 游玩教程',
        collapsed: true,
        items: [
          { text: '教程总览', link: '/guide/' },
          { text: '连接与进服', link: '/join' },
          { text: '大厅指南', link: '/guide/lobby' },
          {
            text: '生存服',
            collapsed: false,
            items: [
              { text: '生存服入门', link: '/guide/survival/' },
              { text: '指令速查', link: '/guide/survival/commands' },
              { text: '领地系统', link: '/guide/survival/land' },
              { text: '公会', link: '/guide/survival/guild' },
    { text: '生存飞行', link: '/guide/survival/flight' },
              { text: '网页地图', link: '/guide/survival/webmap' },
              { text: '金币与商店', link: '/guide/survival/economy' },
              { text: '邮件系统', link: '/guide/survival/mail' },
              { text: '好友与黑名单', link: '/guide/survival/social' },
              { text: '实体清理', link: '/guide/survival/clean' },
              { text: '决斗 · 更多', link: '/guide/survival/activities' }
            ]
          },
          {
            text: '小游戏服',
            collapsed: false,
            items: [
              { text: '玩法总览', link: '/guide/minigame/' },
              { text: '跑酷', link: '/guide/minigame/games/parkour' },
              { text: '扫雷', link: '/guide/minigame/games/minefield' },
              { text: '邪恶之鸡', link: '/guide/minigame/games/evilchicken' },
              { text: '坠落挑战', link: '/guide/minigame/games/dropper' },
              { text: '鱿鱼游戏', link: '/guide/minigame/games/squidgame' },
              { text: '躲猫猫 · 怪物', link: '/guide/minigame/games/hns-mobs' },
              { text: '躲猫猫 · 小人国', link: '/guide/minigame/games/hnsl' },
              { text: '弓箭大战', link: '/guide/minigame/games/boww' },
              { text: '宾果', link: '/guide/minigame/games/bingo' },
              { text: '谋杀之谜', link: '/guide/minigame/games/mm' },
              { text: '黑手党', link: '/guide/minigame/games/mafia' }
            ]
          },
          { text: '常见问题', link: '/guide/faq' },
          { text: '一页速查卡', link: '/guide/cheatsheet' },
          { text: '网页平台', link: '/guide/webhub' }
        ]
      },
      {
        text: '信息公示',
        collapsed: true,
        items: [
          { text: '处罚公示', link: 'http://110.42.109.24:42008/penalties', target: '_blank', rel: 'noreferrer' },
          { text: '链接公示', link: '/lj' }
        ]
      },
      {
        text: '附加内容',
        collapsed: true,
        items: [
          { text: '网页平台入口', link: 'http://110.42.109.24:42009/', target: '_blank', rel: 'noreferrer' },
          { text: '网页地图入口', link: 'http://110.42.109.24:42007/', target: '_blank', rel: 'noreferrer' },
          { text: '第七周目榜单', link: '/legacy' },
          { text: '赞助榜单', link: '/zanzhu' },
          { text: '往昔影像', link: '/picture' },
          { text: '田园筑梦', link: '/builder' }
        ]
      }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '返回',
            noResultsText: '未找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: { text: '最后更新于' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳转到正文',
    externalLinkIcon: true,

    notFound: {
      title: '页面不存在',
      quote: '大厅还在原地，先回去看看烟花吧。',
      linkLabel: '不小心迷路了？',
      linkText: '回到大厅'
    },

    footer: {
      message: 'JUNCRAFT · 大厅 / 生存 / 小游戏 · 基岩版社区服务器',
      copyright: 'Copyright © 2023-2027 JUNCRAFT 管理组'
    },

    // 活动积分榜数据源
    //   默认读仓库内的静态快照 /rank/data.json；
    //   接入积分服务后，在 GitHub 仓库 Variables 里配置 RANK_DATA_URL，
    //   构建时会自动替换成实时接口地址（见 rank-service/README.md）。
    rank: {
      dataUrl: process.env.RANK_DATA_URL || '/rank/data.json',
      refreshMs: 60000
    },

    socialLinks: [
      {
        icon: { svg: '<svg class="icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M666.122449 909.061224c-10.44898 0-21.420408-1.044898-31.869388-2.612244-39.183673-4.702041-74.710204-23.510204-100.832653-53.289796-13.583673 5.22449-28.212245 5.22449-41.795918 0-21.420408 28.212245-61.64898 48.065306-108.669388 53.289796-66.35102 7.314286-138.44898-11.493878-144.718367-55.379592-5.22449-34.481633 37.093878-61.126531 81.502041-75.755102-25.6-28.212245-43.363265-63.738776-51.2-101.355102l-0.522449 0.522449c-25.077551 31.346939-41.795918 50.155102-61.126531 50.155102-2.089796 0-4.179592-0.522449-6.269388-1.044898-7.314286-2.612245-13.061224-8.881633-17.240816-18.808164-16.195918-34.481633-9.404082-100.310204 15.15102-150.465306 0 0 0-0.522449 0.522449-0.522449 12.538776-22.465306 27.689796-43.363265 45.453061-62.171428-6.269388-11.493878-10.44898-24.032653-12.016326-37.093878v-3.134694c0.522449-19.330612 10.44898-37.093878 26.644898-47.542857-10.971429-73.142857 9.926531-147.330612 58.514286-203.232653 49.110204-56.946939 120.163265-88.816327 194.873469-86.204081h4.702041c65.306122 0 129.567347 26.122449 177.110204 72.097959 49.110204 47.542857 76.8 112.326531 77.844898 180.767347v7.314285c0.522449 9.926531 0 19.330612-1.044898 29.257143 14.106122 8.881633 21.420408 20.37551 21.420408 48.065306 0 13.583673-1.044898 27.689796-9.926531 36.04898 13.061224 17.763265 28.734694 42.840816 41.27347 62.693877l2.612245 4.179592c20.37551 32.391837 23.510204 74.187755 22.987755 96.130613 0 17.240816-2.089796 58.514286-18.285714 70.530612-3.657143 2.612245-7.314286 3.657143-12.016327 3.657143h-4.179592c-26.122449 0-41.273469-23.510204-57.991837-48.587755l-1.567347-2.089796c-8.881633 36.571429-26.122449 71.053061-50.677551 99.265306 27.167347 9.404082 83.069388 31.346939 75.755103 73.142857-5.746939 35.526531-55.902041 62.171429-114.416327 62.171428z m-388.702041-63.738775z m250.253061-11.493878z m276.375511-140.016326z m-47.020409-235.102041z"></path></svg>' },
        link: 'https://qun.qq.com/universal-share/share?ac=1&authKey=PHqjYQZXnz6fazElpAsBDcBVDBRHjtxGts%2BFSC0s2L%2FospWjXFpX1fIJxJ%2B%2Be7CP&busi_data=eyJncm91cENvZGUiOiI4Mzc5NDA0NjciLCJ0b2tlbiI6IjljRHdNa0NPMlpJbHFGaG1RREMySWZKVFlsdWZUNVhMU1h4S0hEd1NKRzNrMEdDOHlMMVM0RlU0YmNLbm1pOU4iLCJ1aW4iOiIzMjY5OTUzMjMifQ%3D%3D&data=z4ZQeWBDn9AGerGSoojR7meY54LSTBM3uQWWRF4mBRURQiPIYxhIAetie8SBoYgrGx7M3C2kO9f9w5kRWARZSw&svctype=4&tempid=h5_group_info',
        ariaLabel: '加入 JUNCRAFT 官方 QQ 群'
      }
    ]
  }
})
