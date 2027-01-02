// JUNCRAFT 官网游戏指南 · 单一数据源
// 地址、端口、人数、游戏列表、指令都只在这里维护，页面组件统一从这里读取。
// 依据：2027-01-02 对 servers/ 下当前运行配置与源码的核对。
// 服务端有调整时，请同步更新本文件与 `verifiedAt`，再执行 npm run docs:build。

export const verifiedAt = '2027-01-02'

export const serverAddress = '110.42.109.24'

export const servers = [
  {
    id: 'lobby',
    icon: '🏮',
    name: '大厅',
    subtitle: '入口 · 集合 · 答题签到',
    desc: '所有人都先来这里。中世纪酒馆里有传送 NPC、服务器菜单、答题与每日签到。',
    port: 42001,
    limit: 50,
    limitText: '50 人',
    guide: '/guide/lobby',
    guideLabel: '大厅指南'
  },
  {
    id: 'survival',
    icon: '🌲',
    name: '菌工艺 · 生存服',
    subtitle: '生存世界 · 家园 · 经济',
    desc: '老玩家的生存世界：新手礼包、领地、商店、菜单、邮件、好友与决斗都在这里。',
    port: 42010,
    limit: null,
    limitText: '以服内为准',
    guide: '/guide/survival/',
    guideLabel: '生存服入门'
  },
  {
    id: 'minigame',
    icon: '🎲',
    name: '小游戏服',
    subtitle: 'FearCube · 11 个玩法',
    desc: '跑酷、扫雷、躲猫猫、黑手党……用「选择游戏」物品挑一个开始玩。',
    port: 42006,
    limit: 10,
    limitText: '10 人',
    guide: '/guide/minigame/',
    guideLabel: '小游戏总览'
  }
]

export const games = [
  {
    id: 'parkour',
    icon: '🏃',
    name: '跑酷',
    en: 'Parkour',
    players: '1 人起',
    minPlayers: 1,
    groups: ['1'],
    tags: ['单人', '计时'],
    summary: '14 张风格各异的赛道，从起点冲到终点，刷新自己的最快纪录。',
    path: '/guide/minigame/games/parkour'
  },
  {
    id: 'minefield',
    icon: '💣',
    name: '扫雷',
    en: 'MineField',
    players: '1 人起',
    minPlayers: 1,
    groups: ['1'],
    tags: ['单人', '闯关'],
    summary: '3 张地图、可投票选难度；用拆弹工具包排除压力板下的地雷，冲到终点。',
    path: '/guide/minigame/games/minefield'
  },
  {
    id: 'evilchicken',
    icon: '🐔',
    name: '邪恶之鸡',
    en: 'EvilChicken',
    players: '1 人起',
    minPlayers: 1,
    groups: ['1'],
    tags: ['单人', '生存'],
    summary: '在鸡的追杀下收集 10 枚金币；你每拿 5 枚，鸡就进化一次。',
    path: '/guide/minigame/games/evilchicken'
  },
  {
    id: 'dropper',
    icon: '🪂',
    name: '坠落挑战',
    en: 'Dropper',
    players: '1 人起',
    minPlayers: 1,
    groups: ['1'],
    tags: ['单人', '闯关'],
    summary: '从高处一路坠落闯过 3 个关卡，比谁先到终点、摔得最少。',
    path: '/guide/minigame/games/dropper'
  },
  {
    id: 'squidgame',
    icon: '🦑',
    name: '鱿鱼游戏',
    en: 'SquidGames',
    players: '1 人起',
    minPlayers: 1,
    groups: ['1'],
    tags: ['单人', '挑战'],
    summary: '一二三木头人与玻璃桥两个小游戏，3 条命，走到最后。',
    path: '/guide/minigame/games/squidgame'
  },
  {
    id: 'hns-mobs',
    icon: '🐑',
    name: '躲猫猫 · 怪物',
    en: 'Hide and Seek | Mobs',
    players: '3 人起',
    minPlayers: 3,
    groups: ['2'],
    tags: ['多人', '躲猫猫'],
    summary: '变成动物躲起来！6 种生物各有主动与被动技能，猎人稍后带着指南针出动。',
    path: '/guide/minigame/games/hns-mobs'
  },
  {
    id: 'hnsl',
    icon: '🔍',
    name: '躲猫猫 · 小人国',
    en: 'HNS | Lilliputians',
    players: '2 人起',
    minPlayers: 2,
    groups: ['2'],
    tags: ['多人', '躲猫猫'],
    summary: '小人躲、猎人找：14 张场地，在限定时间里藏好自己，或抓出所有小人。',
    path: '/guide/minigame/games/hnsl'
  },
  {
    id: 'boww',
    icon: '🏹',
    name: '弓箭大战',
    en: 'BowWars',
    players: '2 人起',
    minPlayers: 2,
    groups: ['2'],
    tags: ['多人', '对战'],
    summary: '拉弓搭箭淘汰对手，比拼击杀与 K/D，登上结算榜。',
    path: '/guide/minigame/games/boww'
  },
  {
    id: 'bingo',
    icon: '🎯',
    name: '宾果',
    en: 'BINGO',
    players: '2 人起',
    minPlayers: 2,
    groups: ['2'],
    tags: ['多人', '收集'],
    summary: '16 格物品卡，按所选模式收集物品，连成线或集齐全卡。',
    path: '/guide/minigame/games/bingo'
  },
  {
    id: 'mm',
    icon: '🕵️',
    name: '谋杀之谜',
    en: 'Murder Mystery',
    players: '2 人起',
    minPlayers: 2,
    groups: ['2', '3'],
    tags: ['多人', '推理'],
    summary: '杀手、侦探、平民三种身份；在 5 张地图里找出杀手，或完成刺杀。',
    path: '/guide/minigame/games/mm'
  },
  {
    id: 'mafia',
    icon: '🃏',
    name: '黑手党',
    en: 'MAFIA',
    players: '5 人起',
    minPlayers: 5,
    groups: ['5'],
    tags: ['多人', '推理'],
    summary: '5 人起的昼夜推理：黑手党、医生、警探、陪伴者与平民，白天讨论、晚上行动。',
    path: '/guide/minigame/games/mafia'
  }
]

export const gameGroups = [
  { key: 'all', label: '全部游戏' },
  { key: '1', label: '1 人组' },
  { key: '2', label: '2 人组' },
  { key: '3', label: '3 人组' },
  { key: '5', label: '5 人组' }
]

// 生存服指令 —— 只收录据当前服务端配置/源码确认已注册、且模块处于开启状态的指令。
// 「说明」列写使用要点或限制；禁用中的模块（如 /hub）不列入。
// 数据来自：plugins/JMENU、UEssential、JUNCRAFTAddon、ULand、orgEX.lxl、ShoppingMall、Ranking、
// duel、elevator、OneTitle、CDK、Clocks、IK-WeatherTime、GwHeadShow 等。
export const commands = [
  // 菜单与设置
  { cmd: '/menu', alias: '/cd', group: '菜单与设置', desc: '打开主菜单（手持「菌菜单」钟表同效）', note: '绝大多数功能都能从菜单按钮进入' },
  { cmd: '/clock', group: '菜单与设置', desc: '领取「菌菜单」钟表', note: '进服已自动发放；右键钟表打开菜单，不能丢弃' },
  { cmd: '/bag', group: '菜单与设置', desc: '打开背包管理（多背包）', note: '也可从 /menu → 个人进入' },
  { cmd: '/cleanpack', group: '菜单与设置', desc: '一键整理背包与容器' },
  { cmd: '/gwhr', group: '菜单与设置', desc: '开关头顶信息显示' },
  { cmd: '/headcontrol', group: '菜单与设置', desc: '开关大头动画效果' },
  { cmd: '/scale [数值]', group: '菜单与设置', desc: '调整角色体型大小', note: '不带参数查看当前值；例如 /scale 1 恢复正常' },
  { cmd: '/changewt', group: '菜单与设置', desc: '花费金币改变天气', note: '费用以游戏内界面为准' },
  { cmd: '/cdk', group: '菜单与设置', desc: '输入 CDK 兑换码领取奖励' },
  { cmd: '/titleshop', group: '菜单与设置', desc: '打开称号商店：购买、佩戴称号' },
  { cmd: '/web', group: '菜单与设置', desc: '注册 / 管理玩家面板账号', note: 'WebHub：http://110.42.109.24:42009/；同一账号可登录网页地图 http://110.42.109.24:42007/' },
  { cmd: '/notice', group: '菜单与设置', desc: '查看服务器公告', note: '进服会自动弹出；可在公告界面关闭自动弹出' },
  { cmd: '/rules', group: '菜单与设置', desc: '领取游戏内《JUNCRAFT 玩家守则》书本', note: '也可以在 /menu → 帮助 → 玩家守则 打开' },
  { cmd: '/guide', group: '菜单与设置', desc: '打开游戏教程目录（领取章节书本）', note: '可领取模组生存、经济与飞行等章节书本' },
  { cmd: '/spring', group: '菜单与设置', desc: '查看 2027 新春专栏与积分榜网址', note: '也可直接在浏览器打开 http://110.42.109.24:42005/' },

  // 任务与活动
  { cmd: '/ikdor', group: '任务与活动', desc: '打开每日任务系统', note: '也可从 /menu → 任务进入' },
  { cmd: '/dt', group: '任务与活动', desc: '打开每日顶贴任务', note: '奖励与绑定流程见游戏内界面' },
  { cmd: '/quiz', alias: '/history', group: '任务与活动', desc: '参加每日历史一题', note: '新春活动期间答对 +1 日常任务分，每天最多 1 分；与大厅 /quiz 是两个服务器各自的指令' },
  { cmd: '/newyearawards', group: '任务与活动', desc: '查看 2027 新春活动限定称号奖励清单', note: '奖励由管理组按活动规则发放' },

  // 传送与位置
  { cmd: '/home', group: '传送与位置', desc: '打开家园菜单，前往个人传送点' },
  { cmd: '/warp', group: '传送与位置', desc: '打开公共传送点列表' },
  { cmd: '/servers', group: '传送与位置', desc: '打开跨服菜单', note: '从生存服可前往大厅、小游戏服' },
  { cmd: '/back', group: '传送与位置', desc: '回到上次死亡的位置' },
  { cmd: '/suicide', group: '传送与位置', desc: '快速回到出生点', note: '慎用；会按死亡处理' },
  { cmd: '/tpr', group: '传送与位置', desc: '随机传送到安全位置', note: '±5000 格 · 50 金币 · 冷却 300 秒 · 支持主世界/下界/末地' },
  { cmd: '/tpa', group: '传送与位置', desc: '打开互传系统：传送给玩家 / 邀请传送 / 偏好', note: '1 金币/次 · 请求 60 秒内有效' },
  { cmd: '/ac', group: '传送与位置', desc: '同意收到的传送请求' },
  { cmd: '/de', group: '传送与位置', desc: '拒绝收到的传送请求' },
  { cmd: '/tpacancel', group: '传送与位置', desc: '取消自己发出的传送请求' },
  { cmd: '/tpaset', group: '传送与位置', desc: '开启或关闭接收传送请求' },
  { cmd: '/tps', group: '传送与位置', desc: '查询服务器当前 TPS' },

  // 领地（ULand）
  { cmd: '/land', group: '领地', desc: '打开 ULand 领地管理主菜单' },
  { cmd: '/land mode 2d', group: '领地', desc: '开启 / 切换 2D 领地选点模式', note: '也可以 /land mode 3d' },
  { cmd: '/land pos1', group: '领地', desc: '设置选区第一个点（当前脚下）' },
  { cmd: '/land pos2', group: '领地', desc: '设置选区第二个点（当前脚下）' },
  { cmd: '/land claim 20 2d', group: '领地', desc: '以脚下为中心一键划定选区', note: '用法：/land claim <边长> [2d|3d]，边长 4 ~ 256' },
  { cmd: '/land buy', group: '领地', desc: '购买当前选区 / 当前子领地', note: '可带领地名称：/land buy <名称>' },
  { cmd: '/land cancel', group: '领地', desc: '放弃当前选区并退出选点模式' },
  { cmd: '/land info', group: '领地', desc: '查看脚下所在领地的信息' },
  { cmd: '/land border', group: '领地', desc: '点亮所在领地的边界粒子' },
  { cmd: '/land tp', group: '领地', desc: '打开领地快捷传送菜单', note: '/land tp <领地名或ID> 直接传送' },
  { cmd: '/land trust 玩家名', group: '领地', desc: '把玩家加入当前领地的信任成员' },
  { cmd: '/land untrust 玩家名', group: '领地', desc: '把玩家移出信任成员' },
  { cmd: '/land settp', group: '领地', desc: '设置当前领地的传送点' },
  { cmd: '/land list', group: '领地', desc: '查看我的领地列表' },
  { cmd: '/land help', group: '领地', desc: '查看领地指令帮助' },

  // 公会（orgEX 2.5.0）
  { cmd: '/org gui', group: '公会', desc: '打开公会主菜单', note: '别名：/guild gui' },
  { cmd: '/org my', group: '公会', desc: '打开我的公会管理' },
  { cmd: '/org gh', group: '公会', desc: '进入我的公会；未加入时浏览所有公会' },
  { cmd: '/dmayfly', alias: '/dmf', group: '玩法与社交', desc: '打开生存飞行：按套餐或自选分钟购买、开关飞行、查余时', note: '公会领空关闭时，外来玩家不能在其他公会领地内飞行' },
  { cmd: '/dmayfly op', group: '玩法与社交', desc: 'OP：飞行套餐、可用世界与玩家剩余时长管理' },
  { cmd: '/dahui', group: '公会', desc: '打开玩家大会：提交议案、联名与会期投票', note: '也可通过玩家面板「大会」参与' },
  { cmd: '/orgrank', group: '公会', desc: '查看公会排行榜' },

  // 网页地图
  { cmd: '/bdslm', group: '网页地图', desc: '查看网页地图与 WebHub 账号说明' },
  { cmd: '/slmrender', group: '网页地图', desc: '手动重新渲染卫星地图', note: '需要 GameMasters；普通玩家无需使用' },

  // 经济与商店
  { cmd: '/sm', group: '经济与商店', desc: '打开商店主菜单' },
  { cmd: '/smgf', group: '经济与商店', desc: '直接打开官方商店' },
  { cmd: '/smdp', group: '经济与商店', desc: '打开「我的店铺」' },
  { cmd: '/smsc', group: '经济与商店', desc: '打开玩家市场' },
  { cmd: '/smss', group: '经济与商店', desc: '打开商品搜索' },
  { cmd: '/smpr', group: '经济与商店', desc: '打开求购页面' },
  { cmd: '/moneysystem', group: '经济与商店', desc: '打开经济菜单：查看余额、转账', note: '转账规则与费用以游戏内界面为准' },
  { cmd: '/redpacket', alias: '/hongbao /hb', group: '经济与商店', desc: '打开红包中心：发红包、抢红包', note: '支持免口令、口令与猜谜红包；120 秒有效，每人每个限领一次，最多 50 份，每人同时最多发 3 个' },
  { cmd: '/sign', group: '经济与商店', desc: '打开每日签到界面' },
  { cmd: '/ranking', group: '经济与商店', desc: '打开排行榜（财富、在线时长、挖掘等）' },
  { cmd: '/ranking money', group: '经济与商店', desc: '直接查看金币排行榜' },

  // 玩法与社交
  { cmd: '/duel', group: '玩法与社交', desc: '打开决斗：发起或接受挑战，可下注' },
  { cmd: '/pvp', group: '玩法与社交', desc: '开启或关闭 PVP' },
  { cmd: '/dance', alias: '/twist', group: '玩法与社交', desc: '开关扭扭舞动作特效', note: '开启后潜行会触发动作' },
  { cmd: '/viewshare', group: '玩法与社交', desc: '打开视角分享菜单' },
  { cmd: '/ai <操作>', group: '玩法与社交', desc: '使用 AI 助手：购买、召唤、跟随、停下与查看剩余时间', note: '完整操作可用 /ai 菜单查看' },
  { cmd: '/mail', group: '玩法与社交', desc: '打开邮件系统：玩家邮件、附件与系统邮件' },
  { cmd: '/friends', group: '玩法与社交', desc: '打开好友系统菜单', note: '好友上限 30 人' },
  { cmd: '/myblacklist', group: '玩法与社交', desc: '打开黑名单系统菜单', note: '黑名单上限 50 人' },
  { cmd: '/clean', group: '玩法与社交', desc: '发起 / 参与实体清理投票', note: '默认 30 秒投票；每 10 分钟也会定时清理' },
  { cmd: '/cleanadmin', group: '玩法与社交', desc: '管理员立即清理实体', note: '/cleanadmin analyse 打开实体占用分析面板' },

  // 帮助与反馈
  { cmd: '/report', group: '帮助与反馈', desc: '提交玩家举报' },
  { cmd: '/feedback', group: '帮助与反馈', desc: '提交意见或问题反馈' },
  { cmd: '/msgboard', group: '帮助与反馈', desc: '打开留言板' },
  { cmd: '/chat', group: '帮助与反馈', desc: '打开聊天相关功能' },
]

export const checklist = [
  { id: 'join', label: '用 IP 直连，成功进入大厅', link: '/join' },
  { id: 'lobby', label: '在大厅打开 /menu 或 /servers，找到去子服的入口', link: '/guide/lobby' },
  { id: 'survival', label: '进入生存服，打开 /menu 并查看新手礼包', link: '/guide/survival/' },
  { id: 'land', label: '了解怎么用 /land 保护自己的地盘', link: '/guide/survival/land' },
  { id: 'minigame', label: '到小游戏服用「选择游戏」开一局', link: '/guide/minigame/' },
  { id: 'faq', label: '收藏常见问题页，遇到报错先来查', link: '/guide/faq' }
]
