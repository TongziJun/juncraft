// JUNCRAFT 官网游玩教程 · 单一数据源
// 地址、端口、人数、游戏列表、指令都只在这里维护，页面组件统一从这里读取。
// 依据：2026-12-31 对 servers/ 下当前运行配置与源码的核对。
// 服务端有调整时，请同步更新本文件与 `verifiedAt`，再执行 npm run docs:build。

export const verifiedAt = '2026-12-31'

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
    desc: '老玩家的生存世界：新手礼包、领地、商店、菜单、邮件、好友、决斗与副本都在这里。',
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
    players: '2 人起',
    minPlayers: 2,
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
// 数据来自：plugins/JMENU、UEssential、JUNCRAFTAddon、ULand、ShoppingMall、Ranking、duel、IKDungeon、
// elevator、OneTitle、CDK、Clocks、IK-WeatherTime、GwHeadShow、CoupleSystem 等。
export const commands = [
  // 菜单与设置
  { cmd: '/menu', alias: '/cd', group: '菜单与设置', desc: '打开主菜单（手持「菌菜单」钟表同效）', note: '绝大多数功能都能从菜单按钮进入' },
  { cmd: '/clock', group: '菜单与设置', desc: '领取「菌菜单」钟表', note: '进服已自动发放；右键钟表打开菜单，不能丢弃' },
  { cmd: '/cleanpack', group: '菜单与设置', desc: '一键整理背包与容器' },
  { cmd: '/gwhr', group: '菜单与设置', desc: '开关头顶信息显示' },
  { cmd: '/changewt', group: '菜单与设置', desc: '花费金币改变天气', note: '费用以游戏内界面为准' },
  { cmd: '/cdk', group: '菜单与设置', desc: '输入 CDK 兑换码领取奖励' },
  { cmd: '/titleshop', group: '菜单与设置', desc: '打开称号商店：购买、佩戴称号' },
  { cmd: '/web', group: '菜单与设置', desc: '注册 / 管理网页平台账号', note: 'WebHub：http://110.42.109.24:42009/；同一账号可登录网页地图 http://110.42.109.24:42007/' },
  { cmd: '/notice', group: '菜单与设置', desc: '查看服务器公告', note: '进服会自动弹出；可在公告界面关闭自动弹出' },
  { cmd: '/rules', group: '菜单与设置', desc: '领取《JUNCRAFT 玩家守则》书本', note: '也可以在 /menu → 设置 → 玩家守则 打开' },
  { cmd: '/guide', group: '菜单与设置', desc: '打开游戏教程目录（领取章节书本）', note: '覆盖游戏内玩法；游戏外玩法给官网链接' },
  { cmd: '/spring', group: '菜单与设置', desc: '查看 2027 新春专栏与积分榜网址', note: '也可直接在浏览器打开 http://110.42.109.24:42005/' },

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

  // 国度（orgEX 2.1.0）
  { cmd: '/guodu gui', group: '国度', desc: '打开国度主菜单（原 /orgex 仍兼容）', note: '旧命令 /orgex gui 仍可使用' },
  { cmd: '/guodu my', group: '国度', desc: '打开我的国度管理' },
  { cmd: '/guodu gh', group: '国度', desc: '进入我的国度；未加入时浏览所有国度' },
  { cmd: '/dmayfly', alias: '/dmf', group: '玩法与社交', desc: '打开生存飞行：购买套餐、开关飞行、查看剩余时长', note: '国家领空关闭时，外来玩家不能在政权领土内飞行' },
  { cmd: '/dmayfly op', group: '玩法与社交', desc: 'OP：飞行套餐、可用世界与玩家剩余时长管理' },
  { cmd: '/orgrank', group: '国度', desc: '查看国度排行榜' },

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
  { cmd: '/wallet', group: '经济与商店', desc: '打开 LLMoney 钱包：余额、转账、红包' },
  { cmd: '/sign', group: '经济与商店', desc: '打开每日签到界面' },
  { cmd: '/ranking', group: '经济与商店', desc: '打开排行榜（财富、在线时长、挖掘等）' },
  { cmd: '/ranking money', group: '经济与商店', desc: '直接查看金币排行榜' },

  // 玩法与社交
  { cmd: '/duel', group: '玩法与社交', desc: '打开决斗：发起或接受挑战，可下注' },
  { cmd: '/ikfb', group: '玩法与社交', desc: '打开副本入口' },
  { cmd: '/pvp', group: '玩法与社交', desc: '开启或关闭 PVP' },

  // 2027 新春活动
  { cmd: '/newyearawards', group: '新春活动', desc: '查看 2027 新春活动称号奖励清单与称号 ID' },
  { cmd: '/newyearaward <玩家名> <称号ID>', group: '新春活动', desc: '给玩家发放活动限定称号奖励', note: '仅 GameMasters；也可用 xuid_<XUID> 指定离线玩家' },
  { cmd: '/couple', group: '玩法与社交', desc: '打开伴侣系统菜单' },
  { cmd: '/mail', group: '玩法与社交', desc: '打开邮件系统：玩家邮件、附件与系统邮件' },
  { cmd: '/friends', group: '玩法与社交', desc: '打开好友系统菜单', note: '好友上限 30 人' },
  { cmd: '/myblacklist', group: '玩法与社交', desc: '打开黑名单系统菜单', note: '黑名单上限 50 人' },
  { cmd: '/clean', group: '玩法与社交', desc: '发起 / 参与实体清理投票', note: '默认 30 秒投票；每 10 分钟也会定时清理' },
  { cmd: '/cleanadmin', group: '玩法与社交', desc: '管理员立即清理实体', note: '/cleanadmin analyse 打开实体占用分析面板' },
]

export const checklist = [
  { id: 'join', label: '用 IP 直连，成功进入大厅', link: '/join' },
  { id: 'lobby', label: '在大厅打开 /menu 或 /servers，找到去子服的入口', link: '/guide/lobby' },
  { id: 'survival', label: '进入生存服，打开 /menu 并查看新手礼包', link: '/guide/survival/' },
  { id: 'land', label: '了解怎么用 /land 保护自己的地盘', link: '/guide/survival/land' },
  { id: 'minigame', label: '到小游戏服用「选择游戏」开一局', link: '/guide/minigame/' },
  { id: 'faq', label: '收藏常见问题页，遇到报错先来查', link: '/guide/faq' }
]
