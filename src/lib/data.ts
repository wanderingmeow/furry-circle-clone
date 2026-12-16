export type AvatarVariant =
  | 'wolf'
  | 'husky'
  | 'fox'
  | 'cat'
  | 'deer'
  | 'bunny'
  | 'dragon'
  | 'blackcat'

export type Accent = 'clay' | 'sky' | 'lavender' | 'sage' | 'amber'

export interface FurryUser {
  id: string
  name: string
  species: string
  avatar: AvatarVariant
  tone: string
  bio: string
  location: string
  since: string
  tags: string[]
}

export interface Checkin {
  userId: string
  time: string
  note: string
}

export interface EventItem {
  id: string
  title: string
  shortTitle: string
  month: string
  days: string
  dateLabel: string
  weekday: string
  city: string
  venue: string
  tags: string[]
  countdown: string
  going: number
  added: number
  attendees: string[]
  accent: Accent
  watermark: string
  price: string
  description: string
  highlights: string[]
  checkins: Checkin[]
}

export type PostKind = 'checkin' | 'artwork' | 'booth'

export interface PostImage {
  src: string
  alt: string
  label: string
  tone?: string
}

export interface Post {
  id: string
  authorId: string
  time: string
  kind: PostKind
  text: string
  highlight?: string
  eventId?: string
  artworkCount?: number
  images: PostImage[]
  status: string
  location?: string
}

export const users: Record<string, FurryUser> = {
  zhiyan: {
    id: 'zhiyan',
    name: '知言',
    species: '狼',
    avatar: 'wolf',
    tone: '灰白',
    bio: '自由插画师 / 兽装爱好者，正在把冬天画成一场巡游。',
    location: '郑州',
    since: '2021',
    tags: ['插画', '兽装', '扩列营业中'],
  },
  guangnian: {
    id: 'guangnian',
    name: '光年',
    species: '北极狐',
    avatar: 'wolf',
    tone: '雪白',
    bio: '爱拍照，也爱把每一场兽聚的灯光收进口袋。',
    location: '上海',
    since: '2020',
    tags: ['摄影', '兽聚常客'],
  },
  qicheng: {
    id: 'qicheng',
    name: '柒橙',
    species: '虎斑猫',
    avatar: 'cat',
    tone: '橘',
    bio: '摊主 / 手作，摊位上永远有一杯热可可。',
    location: '杭州',
    since: '2022',
    tags: ['手作', '摊位'],
  },
  miao: {
    id: 'miao',
    name: '喵喵',
    species: '布偶猫',
    avatar: 'cat',
    tone: '奶油',
    bio: '第一次去兽聚，正在认真准备名片。',
    location: '上海',
    since: '2026',
    tags: ['新朋友', '名片制作中'],
  },
  kevin: {
    id: 'kevin',
    name: '凯文',
    species: '德牧',
    avatar: 'husky',
    tone: '黑棕',
    bio: '工业风布景爱好者，负责把仓库变成片场。',
    location: '郑州',
    since: '2019',
    tags: ['布景', '摄影'],
  },
  xingye: {
    id: 'xingye',
    name: '星野',
    species: '赤狐',
    avatar: 'fox',
    tone: '赤',
    bio: '画设定，也画雪夜里的星星。约稿开放中。',
    location: '成都',
    since: '2022',
    tags: ['设图', '约稿开放中'],
  },
  mumu: {
    id: 'mumu',
    name: '木木',
    species: '鹿',
    avatar: 'deer',
    tone: '栗',
    bio: '兽装头壳保养与改色，慢慢做，认真做。',
    location: '杭州',
    since: '2018',
    tags: ['兽装护理', '开单中'],
  },
  jiuan: {
    id: 'jiuan',
    name: '玖默',
    species: '垂耳兔',
    avatar: 'bunny',
    tone: '雾灰',
    bio: '喜欢在人群边缘安静地记录一切。',
    location: '成都',
    since: '2024',
    tags: ['记录', '新朋友'],
  },
  jiemo: {
    id: 'jiemo',
    name: '桀默 Kane',
    species: '龙',
    avatar: 'dragon',
    tone: '青',
    bio: '把鳞片擦亮再出门。',
    location: '广州',
    since: '2021',
    tags: ['龙', '道具'],
  },
  xinghuo: {
    id: 'xinghuo',
    name: '星火极夜',
    species: '哈士奇',
    avatar: 'husky',
    tone: '黑白',
    bio: '在首页收集每一个值得出发的周末。',
    location: '上海',
    since: '2023',
    tags: ['打卡', '旅行'],
  },
  nai: {
    id: 'nai',
    name: '奶糖',
    species: '曼基康猫',
    avatar: 'cat',
    tone: '奶咖',
    bio: '小个子，大嗓门。',
    location: '苏州',
    since: '2025',
    tags: ['新朋友'],
  },
  yan: {
    id: 'yan',
    name: '岩',
    species: '黑狼',
    avatar: 'blackcat',
    tone: '墨',
    bio: '夜里出没的摄影搭子。',
    location: '北京',
    since: '2017',
    tags: ['夜景', '摄影'],
  },
  aki: {
    id: 'aki',
    name: '阿岐',
    species: '沙狐',
    avatar: 'fox',
    tone: '沙',
    bio: '做摊位视觉，也做一点点徽章。',
    location: '南京',
    since: '2023',
    tags: ['平面', '徽章'],
  },
  sora: {
    id: 'sora',
    name: '空',
    species: '白龙',
    avatar: 'dragon',
    tone: '白',
    bio: '云端居民，偶尔降落。',
    location: '广州',
    since: '2022',
    tags: ['设定', '龙'],
  },
}

export const events: EventItem[] = [
  {
    id: 'winter-2026',
    title: '极兽聚 · 冬兽聚2026',
    shortTitle: '冬兽聚',
    month: '12月',
    days: '18-20',
    dateLabel: '12.18 — 12.20',
    weekday: '周五 — 周日',
    city: '上海',
    venue: '国家会展中心 · 虹馆',
    tags: ['大型聚会', '上海'],
    countdown: '还有 6 天',
    going: 31,
    added: 19,
    attendees: ['guangnian', 'qicheng', 'miao', 'zhiyan', 'kevin', 'xingye'],
    accent: 'clay',
    watermark: '26',
    price: '¥ 268 起',
    description:
      '一年一度的冬日大型兽聚。三天时间，两座舞台，一条被丝带与灯串装点起来的长廊。今年我们把整座会场做成了一棵正在被装点的圣诞树。',
    highlights: ['冬日主题布景与灯光长廊', '兽装巡游 · 每日 15:00', '同人摊位 60+ / 独立画师 24 位', '12/25 线上彩蛋同步开启'],
    checkins: [
      { userId: 'guangnian', time: '今天 09:12', note: '带了三卷胶片，准备把灯串拍个够。' },
      { userId: 'qicheng', time: '今天 08:40', note: '摊位 C-12，热可可已备好。' },
      { userId: 'miao', time: '昨天 22:03', note: '第一次参加，名片刚刚印好！' },
      { userId: 'zhiyan', time: '昨天 19:26', note: '新设图会在现场首发。' },
    ],
  },
  {
    id: 'industrial',
    title: '纪元先驱 · 工业革命',
    shortTitle: '纪元先驱',
    month: '1月',
    days: '01',
    dateLabel: '01.01',
    weekday: '周五',
    city: '郑州',
    venue: '二砂文创园 · 穹顶仓',
    tags: ['主题聚会', '郑州'],
    countdown: '还有 16 天',
    going: 10,
    added: 5,
    attendees: ['zhiyan', 'kevin', 'guangnian', 'qicheng'],
    accent: 'sky',
    watermark: '01',
    price: '¥ 128 起',
    description:
      '在旧厂房里开启新的一年。齿轮、蒸汽、黄铜与毛茸茸的尾巴，一场关于工业时代的主题外景与小型聚会。',
    highlights: ['穹顶仓工业风外景', '限定纪念邮票现场领取', '小型茶歇与名片交换', '夜间灯光拍摄时段'],
    checkins: [
      { userId: 'zhiyan', time: '3 分钟前', note: '打卡将前往「纪元先驱 · 工业革命」。' },
      { userId: 'kevin', time: '12 分钟前', note: '布景最后一颗铆钉已经装好。' },
      { userId: 'guangnian', time: '1 小时前', note: '机位踩点完成，等大家来。' },
      { userId: 'qicheng', time: '昨天 21:10', note: '带一箱黄铜色小徽章过去。' },
    ],
  },
  {
    id: 'starlight',
    title: '星火极夜 · 冬日露营',
    shortTitle: '星火极夜',
    month: '2月',
    days: '07-09',
    dateLabel: '02.07 — 02.09',
    weekday: '周六 — 周一',
    city: '成都',
    venue: '青城山 · 星野营地',
    tags: ['小型聚会', '成都'],
    countdown: '还有 53 天',
    going: 18,
    added: 3,
    attendees: ['xingye', 'mumu', 'jiuan', 'jiemo', 'xinghuo'],
    accent: 'lavender',
    watermark: '02',
    price: '¥ 398 起',
    description: '围炉、热红酒和一场没有城市灯光的夜空。限 24 人的冬日露营，把尾巴裹进毯子里。',
    highlights: ['围炉夜谈 · 两晚', '营地星空摄影', '热红酒与烤棉花糖', '限定星火徽章'],
    checkins: [
      { userId: 'xingye', time: '今天 10:04', note: '画了一张营地星空图。' },
      { userId: 'jiuan', time: '昨天 20:12', note: '第一次露营，有点紧张。' },
      { userId: 'xinghuo', time: '昨天 18:30', note: '帐篷已经借好了。' },
    ],
  },
  {
    id: 'spring-market',
    title: '春风集市 · 摊主日',
    shortTitle: '春风集市',
    month: '3月',
    days: '14-15',
    dateLabel: '03.14 — 03.15',
    weekday: '周六 — 周日',
    city: '杭州',
    venue: '良渚文化艺术中心',
    tags: ['开单 · 摊位', '杭州'],
    countdown: '还有 88 天',
    going: 24,
    added: 8,
    attendees: ['mumu', 'nai', 'aki', 'sora'],
    accent: 'sage',
    watermark: '03',
    price: '免费入场',
    description: '一场属于摊主与手作的春日集市。兽装护理、徽章、设图与布料，在樱花树下慢慢逛。',
    highlights: ['手作摊主 30+', '兽装护理现场体验', '春日限定印章', '免费入场'],
    checkins: [
      { userId: 'mumu', time: '今天 11:20', note: '护理台预约已开放。' },
      { userId: 'aki', time: '昨天 16:42', note: '新徽章打样到了。' },
    ],
  },
  {
    id: 'south-summer',
    title: '南国兽夏 2026',
    shortTitle: '南国兽夏',
    month: '7月',
    days: '04-06',
    dateLabel: '07.04 — 07.06',
    weekday: '周六 — 周一',
    city: '广州',
    venue: '琶洲 · 南丰国际会展中心',
    tags: ['大型聚会', '广州'],
    countdown: '还有 200 天',
    going: 56,
    added: 12,
    attendees: ['guangnian', 'qicheng', 'miao', 'kevin', 'zhiyan', 'xingye', 'mumu', 'jiemo'],
    accent: 'amber',
    watermark: '07',
    price: '¥ 238 起',
    description: '夏天、海风与毛茸茸。南国一年中最大的一场兽聚，三天不间断的舞台、摊位与夜谈。',
    highlights: ['海边主题主舞台', '摊位 100+', '夜场 DJ 派对', '限定夏日透卡'],
    checkins: [
      { userId: 'jiemo', time: '今天 09:00', note: '鳞片已经擦亮。' },
      { userId: 'guangnian', time: '昨天 22:31', note: '早鸟票抢到了。' },
    ],
  },
]

export const posts: Post[] = [
  {
    id: 'post-zhiyan',
    authorId: 'zhiyan',
    time: '3 分钟前',
    kind: 'checkin',
    text: '打卡将前往「纪元先驱 · 工业革命」',
    highlight: '纪元先驱 · 工业革命',
    eventId: 'industrial',
    artworkCount: 6,
    status: '扩列营业中',
    images: [
      {
        src: '/art/post-fursuit.svg',
        alt: '暖光房间里的狼兽装头壳与折扇',
        label: '正片 · 兽装外景',
      },
      {
        src: '/art/post-chibi.svg',
        alt: '淡紫色背景上的白色毛绒狼设图',
        label: '设图 · 雪夜巡游',
      },
      {
        src: '/art/post-stamp.svg',
        alt: '蓝紫色复古邮票风格的狼插画',
        label: '周边 · 纪念邮票',
      },
    ],
  },
  {
    id: 'post-xingye',
    authorId: 'xingye',
    time: '28 分钟前',
    kind: 'artwork',
    text: '「雪夜巡游」主题设图 · 今晚 8 点上新',
    artworkCount: 2,
    status: '约稿开放中',
    images: [
      {
        src: '/art/post-chibi.svg',
        alt: '白色毛绒狼的可爱设图',
        label: '设图 · 01',
      },
      {
        src: '/art/post-stamp.svg',
        alt: '复古邮票风格的狼插画',
        label: '设图 · 02',
      },
    ],
  },
  {
    id: 'post-qicheng',
    authorId: 'qicheng',
    time: '1 小时前',
    kind: 'checkin',
    text: '打卡将前往「极兽聚 · 冬兽聚2026」',
    highlight: '极兽聚 · 冬兽聚2026',
    eventId: 'winter-2026',
    status: '摊主 · C-12',
    images: [
      {
        src: '/art/post-stamp.svg',
        alt: '冬兽聚限定纪念邮票',
        label: '限定 · 冬日邮票',
      },
    ],
  },
  {
    id: 'post-mumu',
    authorId: 'mumu',
    time: '2 小时前',
    kind: 'booth',
    text: '周末开单 · 兽装头壳保养与改色',
    status: '本周余 2 席',
    images: [
      {
        src: '/art/post-fursuit.svg',
        alt: '正在保养中的狼兽装头壳',
        label: '工坊 · 保养记录',
      },
    ],
  },
]

export const friends: { userId: string; time: string; note: string }[] = [
  { userId: 'miao', time: '刚刚', note: '第一次来，请多关照' },
  { userId: 'jiuan', time: '12 分钟前', note: '喜欢安静地拍照' },
  { userId: 'nai', time: '25 分钟前', note: '带着新名片来的' },
  { userId: 'aki', time: '40 分钟前', note: '做了新的摊位视觉' },
  { userId: 'sora', time: '1 小时前', note: '从广州飞过来' },
  { userId: 'yan', time: '2 小时前', note: '夜景摄影搭子' },
  { userId: 'guangnian', time: '3 小时前', note: '胶片相机常驻' },
  { userId: 'kevin', time: '4 小时前', note: '布景师 / 德牧' },
]

export const filterOptions = [
  { key: 'all', label: '全部动态' },
  { key: 'saved', label: '仅看收藏' },
  { key: 'artwork', label: '作品上新' },
  { key: 'booth', label: '开单 · 摊位' },
  { key: 'checkin', label: '兽聚打卡' },
] as const

export type FilterKey = (typeof filterOptions)[number]['key']

export const accentStyles: Record<
  Accent,
  { date: string; wash: string; soft: string; text: string; ring: string; glow: string }
> = {
  clay: {
    date: 'bg-[#cf714e] text-white',
    wash: 'from-[#fffaf3] via-[#fdf0e3] to-[#f7dfca]',
    soft: 'bg-[#fbeee2] text-[#a9522f]',
    text: 'text-[#b25d3b]',
    ring: 'ring-[#cf714e]/25',
    glow: 'bg-[#e7a887]/40',
  },
  sky: {
    date: 'bg-[#5f83ab] text-white',
    wash: 'from-[#fbfcfe] via-[#eef3f9] to-[#dce6f1]',
    soft: 'bg-[#eaf1f8] text-[#476a92]',
    text: 'text-[#4d719b]',
    ring: 'ring-[#5f83ab]/25',
    glow: 'bg-[#a9c2dc]/40',
  },
  lavender: {
    date: 'bg-[#8b7ab8] text-white',
    wash: 'from-[#fcfbfe] via-[#f1eef9] to-[#e2dcf1]',
    soft: 'bg-[#f0ecf8] text-[#6f5d9e]',
    text: 'text-[#7563a4]',
    ring: 'ring-[#8b7ab8]/25',
    glow: 'bg-[#c3b8e0]/40',
  },
  sage: {
    date: 'bg-[#6e8b74] text-white',
    wash: 'from-[#fbfdfb] via-[#eef4ee] to-[#dce8dd]',
    soft: 'bg-[#edf3ed] text-[#55735c]',
    text: 'text-[#5b7a62]',
    ring: 'ring-[#6e8b74]/25',
    glow: 'bg-[#b5ccb9]/40',
  },
  amber: {
    date: 'bg-[#c99243] text-white',
    wash: 'from-[#fffdf8] via-[#fbf4e6] to-[#f4e4c5]',
    soft: 'bg-[#fbf2e1] text-[#9a6c2a]',
    text: 'text-[#a37732]',
    ring: 'ring-[#c99243]/25',
    glow: 'bg-[#e8c993]/40',
  },
}

export function userById(id: string): FurryUser {
  return users[id] ?? users.xinghuo
}

export function eventById(id: string | undefined): EventItem | undefined {
  return events.find((event) => event.id === id)
}

export function namesOf(ids: string[]): string {
  return ids.map((id) => userById(id).name).join('、')
}
