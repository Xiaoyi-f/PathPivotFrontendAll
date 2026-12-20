<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

interface ExperienceItem {
  id: number
  company: string
  position: string
  round: string
  degree: string
  form: string
  result: '通过' | '未通过' | '待定'
  title: string
  summary: string
  tags: string[]
  author: string
  authorColor: string
  time: string
  views: number
  likes: number
  comments: number
  liked: boolean
}

// TODO(接口) 面经列表接入后端分页数据
const experiences = ref<ExperienceItem[]>([
  {
    id: 1,
    company: '字节跳动',
    position: '前端开发',
    round: '三面',
    degree: '本科',
    form: '视频',
    result: '通过',
    title: '字节跳动-前端开发工程师秋招三面上岸分享',
    summary:
      '三面主要围绕项目深挖和性能优化展开，手写了一个防抖节流和虚拟列表，面试官很关注对 Vue3 响应式原理的理解。整体节奏很快，建议大家把简历上的每个项目都吃透。三面主要围绕项目深挖和性能优化展开，手写了一个防抖节流和虚拟列表，面试官很关注对 Vue3 响应式原理的理解。整体节奏很快，建议大家把简历上的每个项目都吃透。三面主要围绕项目深挖和性能优化展开，手写了一个防抖节流和虚拟列表，面试官很关注对 Vue3 响应式原理的理解。整体节奏很快，建议大家把简历上的每个项目都吃透。三面主要围绕项目深挖和性能优化展开，手写了一个防抖节流和虚拟列表，面试官很关注对 Vue3 响应式原理的理解。整体节奏很快，建议大家把简历上的每个项目都吃透。',
    tags: ['Vue3', 'TypeScript', '性能优化', '手撕代码'],
    author: '码上开花',
    authorColor: 'bg-emerald-500',
    time: '2 小时前',
    views: 3421,
    likes: 218,
    comments: 46,
    liked: false,
  },
  {
    id: 2,
    company: '亚信科技',
    position: '后端开发',
    round: '二面',
    degree: '本科',
    form: '现场',
    result: '通过',
    title: '面试 亚信科技',
    summary:
      '二面偏项目，问了数据库索引优化和事务隔离级别，还聊了实习期间踩过的坑。面试官人很好，会引导思路，整体难度不大。',
    tags: ['Java', 'MySQL', '项目复盘'],
    author: '阿丘',
    authorColor: 'bg-sky-500',
    time: '昨天 14:30',
    views: 1287,
    likes: 95,
    comments: 23,
    liked: false,
  },
  {
    id: 3,
    company: '百度',
    position: '测试开发',
    round: '一面',
    degree: '硕士',
    form: '视频',
    result: '未通过',
    title: '百度测试开发岗一面复盘',
    summary:
      '一面考了 Linux 命令、Python 脚本和一道算法题，最后追问了自动化测试框架的设计思路。可惜算法题没写出最优解，止步一面。',
    tags: ['Python', 'Linux', '算法'],
    author: '元气满满鸭',
    authorColor: 'bg-rose-500',
    time: '昨天 10:05',
    views: 2103,
    likes: 156,
    comments: 38,
    liked: false,
  },
  {
    id: 4,
    company: '腾讯',
    position: '后端开发',
    round: '二面',
    degree: '硕士',
    form: '现场',
    result: '通过',
    title: '腾讯后端二面：从消息队列聊到分布式锁',
    summary:
      '二面深度上来了，围绕 Redis 缓存穿透、消息队列削峰和分布式锁实现聊了 40 分钟，还手写了一个 LRU。许愿 offer！',
    tags: ['Redis', '消息队列', '分布式', '手撕代码'],
    author: '大厂预备役',
    authorColor: 'bg-violet-500',
    time: '3 天前',
    views: 5210,
    likes: 387,
    comments: 92,
    liked: false,
  },
  {
    id: 5,
    company: '美团',
    position: '算法工程师',
    round: '一面',
    degree: '硕士',
    form: '视频',
    result: '通过',
    title: '美团算法一面：凉经变热经',
    summary:
      '两道中等难度 DP 加一道概率题，讲清思路比秒杀更重要。面试官很耐心，最后还给了学习建议，体验极佳。',
    tags: ['算法', '动态规划'],
    author: '刷题人',
    authorColor: 'bg-amber-500',
    time: '3 天前',
    views: 1876,
    likes: 132,
    comments: 41,
    liked: false,
  },
  {
    id: 6,
    company: '网易',
    position: '前端开发',
    round: '一面',
    degree: '本科',
    form: '电话',
    result: '通过',
    title: '网易雷火前端一面面经',
    summary:
      '电话面主要过八股：闭包、事件循环、浏览器渲染流程，外加一道 Promise 并发控制。准备充分就能稳过。',
    tags: ['JavaScript', '浏览器', '八股文'],
    author: '前端小趴菜',
    authorColor: 'bg-cyan-500',
    time: '5 天前',
    views: 954,
    likes: 71,
    comments: 18,
    liked: false,
  },
  {
    id: 7,
    company: '京东',
    position: '产品经理',
    round: 'HR 面',
    degree: '本科',
    form: '现场',
    result: '通过',
    title: '京东产品经理校招 HR 面通过',
    summary:
      'HR 面主要聊职业规划和实习经历，问了为什么选择产品岗、如何看待需求优先级。真诚一点就好。',
    tags: ['产品', 'HR 面'],
    author: '奶茶不加糖',
    authorColor: 'bg-orange-500',
    time: '1 周前',
    views: 732,
    likes: 54,
    comments: 12,
    liked: false,
  },
  {
    id: 8,
    company: '小红书',
    position: '客户端开发',
    round: '一面',
    degree: '本科',
    form: '视频',
    result: '待定',
    title: '小红书客户端一面，等结果中',
    summary: '问了 Android 生命周期、内存泄漏排查和一道设计题，整体难度中等。刚面完，祈祷顺利！',
    tags: ['Android', '设计模式'],
    author: '码农本农',
    authorColor: 'bg-lime-600',
    time: '1 周前',
    views: 1189,
    likes: 88,
    comments: 27,
    liked: false,
  },
])

// ---- 筛选与排序 ----
const filterOptions = {
  position: ['全部', '前端开发', '后端开发', '算法工程师', '测试开发', '客户端开发', '产品经理'],
  degree: ['不限', '本科', '硕士', '博士'],
  round: ['不限', '一面', '二面', '三面', 'HR 面'],
  form: ['不限', '现场', '视频', '电话'],
  result: ['不限', '通过', '未通过', '待定'],
}

const filters = reactive({
  position: '全部',
  degree: '不限',
  round: '不限',
  form: '不限',
  result: '不限',
})
const keyword = ref('')
const sortTab = ref<'latest' | 'hot'>('latest')

function resetFilters() {
  filters.position = '全部'
  filters.degree = '不限'
  filters.round = '不限'
  filters.form = '不限'
  filters.result = '不限'
  keyword.value = ''
}

const isFilterEmpty = computed(
  () =>
    keyword.value.trim() === '' &&
    filters.position === '全部' &&
    filters.degree === '不限' &&
    filters.round === '不限' &&
    filters.form === '不限' &&
    filters.result === '不限',
)

const filteredList = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  const list = experiences.value.filter((item) => {
    if (filters.position !== '全部' && item.position !== filters.position) return false
    if (filters.degree !== '不限' && item.degree !== filters.degree) return false
    if (filters.round !== '不限' && item.round !== filters.round) return false
    if (filters.form !== '不限' && item.form !== filters.form) return false
    if (filters.result !== '不限' && item.result !== filters.result) return false
    if (!kw) return true
    const haystack = [
      item.company,
      item.position,
      item.title,
      item.summary,
      item.author,
      ...item.tags,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(kw)
  })
  if (sortTab.value === 'hot') {
    return [...list].sort((a, b) => b.views + b.likes - (a.views + a.likes))
  }
  return list
})

// 快速筛选固定展示的标签
const presetTags = ['Go', '其他']

const tagCloud = computed(() => {
  const count = new Map<string, number>()
  for (const item of experiences.value) {
    for (const tag of item.tags) count.set(tag, (count.get(tag) ?? 0) + 1)
  }
  const tags = [...count.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([tag]) => tag)
  for (const tag of presetTags) {
    if (!tags.includes(tag)) tags.push(tag)
  }
  return tags
})

function toggleKeyword(word: string) {
  keyword.value = keyword.value.trim() === word ? '' : word
}

function toggleLike(id: number) {
  const item = experiences.value.find((e) => e.id === id)
  if (!item) return
  item.liked = !item.liked
  item.likes += item.liked ? 1 : -1
}

function fmtCount(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`
}

const resultClass: Record<string, string> = {
  通过: 'bg-emerald-50 text-emerald-600',
  未通过: 'bg-rose-50 text-rose-600',
  待定: 'bg-amber-50 text-amber-600',
}

// ---- 社区活跃榜 ----
// TODO(接口) 活跃榜接入后端统计数据；数组顺序即展示顺序（左 2 / 中 1 / 右 3）
const activeRank = ref([
  {
    rank: 2,
    name: '陈思',
    posts: 5,
    avatarColor: 'bg-sky-500',
    badgeClass: 'bg-slate-400',
    barClass: 'bg-slate-400',
  },
  {
    rank: 1,
    name: 'xiaoyi-f',
    posts: 11,
    avatarColor: 'bg-emerald-600',
    badgeClass: 'bg-amber-400',
    barClass: 'bg-gradient-to-b from-amber-300 to-amber-500',
  },
  {
    rank: 3,
    name: '段邵凡',
    posts: 4,
    avatarColor: 'bg-violet-500',
    badgeClass: 'bg-amber-700',
    barClass: 'bg-stone-200',
  },
])

const maxActivePosts = computed(() => Math.max(...activeRank.value.map((u) => u.posts)))

// 皇冠颜色：金 / 银 / 铜
const crownColor: Record<number, string> = {
  1: 'text-amber-400',
  2: 'text-slate-400',
  3: 'text-amber-700',
}

// ---- 写面经 ----
const showEditor = ref(false)
const formError = ref('')
const tagPool = [
  'Vue3',
  'React',
  'TypeScript',
  'JavaScript',
  'Java',
  'Go',
  'Python',
  'MySQL',
  'Redis',
  '算法',
  '操作系统',
  '计算机网络',
  '八股文',
  '手撕代码',
  '项目复盘',
  'HR 面',
  '其他',
]

const defaultForm = () => ({
  company: '',
  position: '',
  round: '一面',
  degree: '本科',
  form: '视频',
  result: '通过' as '通过' | '未通过' | '待定',
  title: '',
  summary: '',
  tags: [] as string[],
})

const form = reactive(defaultForm())

function openEditor() {
  Object.assign(form, defaultForm())
  formError.value = ''
  showEditor.value = true
}

function closeEditor() {
  showEditor.value = false
}

function toggleFormTag(tag: string) {
  const idx = form.tags.indexOf(tag)
  if (idx >= 0) form.tags.splice(idx, 1)
  else form.tags.push(tag)
}

// TODO(接口) 调用后端保存面经
function submitPost() {
  if (!form.company.trim() || !form.position.trim() || !form.title.trim() || !form.summary.trim()) {
    formError.value = '公司、岗位、标题与正文均为必填项'
    return
  }
  experiences.value.unshift({
    id: Date.now(),
    company: form.company.trim(),
    position: form.position.trim(),
    round: form.round,
    degree: form.degree,
    form: form.form,
    result: form.result,
    title: form.title.trim(),
    summary: form.summary.trim(),
    tags: [...form.tags],
    author: '景小枢',
    authorColor: 'bg-emerald-600',
    time: '刚刚',
    views: 1,
    likes: 0,
    comments: 0,
    liked: false,
  })
  closeEditor()
  sortTab.value = 'latest'
}

// 大屏下锁定页面滚动：只有面经列表内部滚动，页面级滚动条不出现
let pageScrollLocked = false

function updatePageScrollLock() {
  const shouldLock = window.matchMedia('(min-width: 1024px)').matches
  if (shouldLock && !pageScrollLocked) {
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    pageScrollLocked = true
  } else if (!shouldLock && pageScrollLocked) {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    pageScrollLocked = false
  }
}

onMounted(() => {
  updatePageScrollLock()
  window.addEventListener('resize', updatePageScrollLock)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updatePageScrollLock)
  if (pageScrollLocked) {
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    pageScrollLocked = false
  }
})

// ---- 面经详情 ----
interface CommentItem {
  id: number
  author: string
  authorColor: string
  time: string
  text: string
}

// TODO(接口) 详情正文与评论接入后端数据
const detailContent: Record<number, string[]> = {
  1: [
    '1. 自我介绍',
    '2. 项目深挖：手写防抖节流与虚拟列表',
    '3. Vue3 响应式原理：依赖收集与触发更新',
    '4. 性能优化：首屏加载与长列表渲染实践',
    '5. 手撕代码：实现一个 Promise.all',
    '6. 反问环节'
  ],
  2: [
    '1. 自我介绍',
    '2. 项目经历：实习期间最有挑战的一件事',
    '3. 数据库：索引优化与事务隔离级别',
    '4. Java 基础：集合框架与并发',
    '5. 反问环节',
  ],
  3: [
    '1. 自我介绍',
    '2. Linux 常用命令与排障思路',
    '3. Python 脚本：自动化测试用例编写',
    '4. 算法：数组与字符串双指针',
    '5. 自动化测试框架的设计思路',
  ],
  4: [
    '1. 自我介绍',
    '2. Redis 缓存穿透、击穿、雪崩',
    '3. 消息队列削峰填谷的实现',
    '4. 分布式锁的几种实现与对比',
    '5. 手撕代码：LRU 缓存',
  ],
  5: [
    '1. 自我介绍',
    '2. DP：两道中等难度题目',
    '3. 概率题：条件概率与期望',
    '4. 项目与实习经历复盘',
  ],
  6: [
    '1. 自我介绍',
    '2. 八股：闭包、事件循环、浏览器渲染流程',
    '3. 手撕：Promise 并发控制',
    '4. 项目复盘与反问',
  ],
  7: ['1. 自我介绍', '2. 为什么选择产品经理', '3. 需求优先级如何排序', '4. 职业规划与实习经历'],
  8: [
    '1. 自我介绍',
    '2. Android 生命周期与内存泄漏排查',
    '3. 设计题：如何设计一个图片加载框架',
    '4. 项目复盘与反问',
  ],
}

const commentStore = reactive<Record<number, CommentItem[]>>({
  1: [
    {
      id: 1,
      author: '路人甲',
      authorColor: 'bg-sky-500',
      time: '1 小时前',
      text: '三面这个深度确实有参考价值，感谢分享！',
    },
    {
      id: 2,
      author: '前端小趴菜',
      authorColor: 'bg-cyan-500',
      time: '30 分钟前',
      text: '防抖节流和虚拟列表这两块我也被问到了。',
    },
  ],
  4: [
    {
      id: 1,
      author: '刷题人',
      authorColor: 'bg-amber-500',
      time: '2 天前',
      text: 'LRU 手撕是高频，收藏了。',
    },
  ],
})

const collectedMap = reactive<Record<number, boolean>>({})

const activeDetailId = ref<number | null>(null)
const activeDetail = computed(
  () => experiences.value.find((e) => e.id === activeDetailId.value) ?? null,
)

function detailLines(item: ExperienceItem) {
  return detailContent[item.id] ?? [item.summary]
}

function openDetail(item: ExperienceItem) {
  activeDetailId.value = item.id
  commentInput.value = ''
  commentSort.value = 'latest'
}

function closeDetail() {
  activeDetailId.value = null
}

// 快速跳转到评论区
const detailScrollRef = ref<HTMLElement | null>(null)
const commentSectionRef = ref<HTMLElement | null>(null)

function scrollToComments() {
  const scroller = detailScrollRef.value
  const target = commentSectionRef.value
  if (!scroller || !target) return
  const top =
    scroller.scrollTop +
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top -
    12
  scroller.scrollTo({ top, behavior: 'smooth' })
}

function toggleDetailCollect() {
  const item = activeDetail.value
  if (!item) return
  collectedMap[item.id] = !collectedMap[item.id]
}

const quickComments = ['面经', '校招面', '简历过了', '求优化思路', 'JVM 调优问啥']
const commentInput = ref('')
const commentSort = ref<'latest' | 'hot'>('latest')
const forwardToFeed = ref(false)

const sortedComments = computed(() => {
  const item = activeDetail.value
  if (!item) return []
  const list = commentStore[item.id] ?? []
  return commentSort.value === 'hot' ? [...list].reverse() : list
})

function submitComment() {
  const item = activeDetail.value
  const text = commentInput.value.trim()
  if (!item || !text) return
  const list = commentStore[item.id] ?? (commentStore[item.id] = [])
  list.unshift({
    id: Date.now(),
    author: '景小枢',
    authorColor: 'bg-emerald-600',
    time: '刚刚',
    text,
  })
  commentInput.value = ''
  commentSort.value = 'latest'
}
</script>

<template>
  <div
    class="grid gap-6 lg:h-[calc(100vh-112px)] lg:grid-cols-[minmax(0,1fr)_20rem] lg:overflow-hidden"
  >
    <!-- 左侧主区域：工具栏与筛选栏固定，仅列表滚动 -->
    <div class="flex min-w-0 flex-col gap-4 lg:overflow-hidden">
      <!-- 工具栏：排序 + 搜索 + 写面经（固定不滚动） -->
      <div class="flex shrink-0 flex-wrap items-center gap-3">
        <div class="flex shrink-0 rounded-xl border border-stone-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            @click="sortTab = 'latest'"
            :class="
              sortTab === 'latest'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-50'
            "
            class="rounded-lg px-4 py-1.5 text-sm font-medium transition"
          >
            最新
          </button>
          <button
            type="button"
            @click="sortTab = 'hot'"
            :class="
              sortTab === 'hot'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-stone-600 hover:bg-stone-50'
            "
            class="rounded-lg px-4 py-1.5 text-sm font-medium transition"
          >
            最热
          </button>
        </div>

        <div class="relative min-w-56 flex-1">
          <svg
            class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 5 5" stroke-linecap="round" />
          </svg>
          <input
            v-model="keyword"
            type="search"
            placeholder="输入你想查找的面经 / 公司 / 技术栈"
            class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 pl-9 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <button
          type="button"
          @click="openEditor"
          class="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <svg
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M16.862 4.487 18.549 2.8a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
            />
          </svg>
          写面经
        </button>
      </div>

      <!-- 筛选栏（固定不滚动） -->
      <div class="shrink-0 rounded-2xl border border-stone-200/70 bg-white p-4 shadow-sm">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
          <label class="flex items-center gap-2 text-sm text-stone-600">
            岗位方向
            <select
              v-model="filters.position"
              class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option v-for="opt in filterOptions.position" :key="opt" :value="opt">
                {{ opt }}
              </option>
            </select>
          </label>
          <label class="flex items-center gap-2 text-sm text-stone-600">
            学历
            <select
              v-model="filters.degree"
              class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option v-for="opt in filterOptions.degree" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </label>
          <label class="flex items-center gap-2 text-sm text-stone-600">
            面试轮次
            <select
              v-model="filters.round"
              class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option v-for="opt in filterOptions.round" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </label>
          <label class="flex items-center gap-2 text-sm text-stone-600">
            面试形式
            <select
              v-model="filters.form"
              class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option v-for="opt in filterOptions.form" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </label>
          <label class="flex items-center gap-2 text-sm text-stone-600">
            结果
            <select
              v-model="filters.result"
              class="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option v-for="opt in filterOptions.result" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </label>
          <button
            type="button"
            @click="resetFilters"
            class="ml-auto rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-500 transition hover:bg-stone-50 hover:text-stone-700"
          >
            重置筛选
          </button>
        </div>
      </div>
      <!-- 面经列表（独立滚动，隐藏滚动条） -->
      <div class="hide-scrollbar space-y-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1">
        <article
          v-for="item in filteredList"
          :key="item.id"
          @click="openDetail(item)"
          class="group cursor-pointer rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm transition-all duration-300 hover:border-emerald-200 hover:shadow-md"
        >
          <!-- 公司 / 岗位 / 轮次 / 结果 -->
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-lg bg-stone-900/5 px-2.5 py-1 text-xs font-semibold text-stone-700 transition group-hover:bg-emerald-50 group-hover:text-emerald-700"
            >
              {{ item.company }}
            </span>
            <span class="text-xs text-stone-400"
              >{{ item.position }} · {{ item.round }} · {{ item.form }}</span
            >
            <span
              class="ml-auto rounded-full px-2.5 py-0.5 text-xs font-semibold"
              :class="resultClass[item.result]"
            >
              {{ item.result }}
            </span>
          </div>

          <!-- 标题 + 摘要 -->
          <h3
            class="mt-3 cursor-pointer text-base font-semibold text-stone-900 transition-colors duration-300 hover:text-emerald-700"
          >
            {{ item.title }}
          </h3>
          <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
            {{ item.summary }}
          </p>

          <!-- 技术标签 -->
          <div v-if="item.tags.length" class="mt-3 flex flex-wrap gap-2">
            <span
              v-for="tag in item.tags"
              :key="tag"
              @click.stop="toggleKeyword(tag)"
              class="cursor-pointer rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-xs text-stone-500 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600"
            >
              {{ tag }}
            </span>
          </div>

          <!-- 底部元信息 -->
          <footer
            class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-stone-100 pt-3 text-xs text-stone-500"
          >
            <span class="flex items-center gap-1.5">
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-white"
                :class="item.authorColor"
              >
                {{ item.author.slice(0, 1) }}
              </span>
              <span class="font-medium text-stone-700">{{ item.author }}</span>
            </span>
            <span>{{ item.time }}</span>
            <span class="flex items-center gap-1">
              <svg
                class="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
              {{ fmtCount(item.views) }}
            </span>
            <span class="flex items-center gap-1">
              <svg
                class="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                />
              </svg>
              {{ item.comments }}
            </span>
            <button
              type="button"
              @click.stop="toggleLike(item.id)"
              class="ml-auto flex items-center gap-1 rounded-lg px-2 py-1 transition"
              :class="item.liked ? 'text-rose-500' : 'text-stone-500 hover:text-rose-500'"
            >
              <svg
                class="h-3.5 w-3.5"
                :fill="item.liked ? 'currentColor' : 'none'"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.98.729-1.581.729H13.48c-.483 0-.87-.378-.87-.845v-11.21c0-.343.208-.645.505-.796a5.226 5.226 0 0 0 2.038-2.092M6.633 10.25c-.405 0-.72.325-.739.728-.223 4.424.83 8.05 2.925 10.713.294.374.745.559 1.207.559h4.146a.75.75 0 0 0 .75-.75v-4.5M6.633 10.25h-1.8a2.25 2.25 0 0 0-2.25 2.25v7.5a2.25 2.25 0 0 0 2.25 2.25h1.5a2.25 2.25 0 0 0 1.688-.75"
                />
              </svg>
              {{ fmtCount(item.likes) }}
            </button>
          </footer>
        </article>

        <!-- 空状态 -->
        <div
          v-if="filteredList.length === 0"
          class="rounded-2xl border border-dashed border-stone-300 bg-white/60 px-6 py-14 text-center"
        >
          <p class="text-sm font-medium text-stone-500">没有找到相关面经</p>
          <p class="mt-1 text-xs text-stone-400">换个关键词或调整筛选条件试试</p>
        </div>

        <!-- 分页占位 -->
        <p v-if="filteredList.length > 0" class="py-2 text-center text-xs text-stone-400">
          已加载全部 {{ filteredList.length }} 条面经
        </p>
      </div>
    </div>

    <!-- 右侧边栏（完全固定，不随页面滚动） -->
    <aside class="hide-scrollbar space-y-4 lg:overflow-y-auto">
      <!-- 社区活跃榜 -->
      <div class="rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm">
        <h3 class="flex items-center gap-2 text-sm font-bold text-stone-900">
          <svg
            class="h-4 w-4 text-amber-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.8"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M7.5 4.5h9V9a4.5 4.5 0 0 1-9 0V4.5Zm-1.5 1H4.5a1.5 1.5 0 0 0 0 3H6m11-3h1.5a1.5 1.5 0 0 1 0 3H18M12 13.5V16m-4 4.5h8m-7 0v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1"
            />
          </svg>
          活跃榜
        </h3>
        <div class="mt-4 border-t border-stone-100 pt-4">
          <div class="grid grid-cols-3 items-end gap-1">
            <div v-for="user in activeRank" :key="user.rank" class="flex flex-col items-center">
              <!-- 皇冠（金银铜） -->
              <svg
                class="crown h-5 w-5"
                :class="crownColor[user.rank]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M2.7 7.2a.6.6 0 0 1 .96-.48L7.2 9.6l4.2-5.46a.75.75 0 0 1 1.2 0L16.8 9.6l3.54-2.88a.6.6 0 0 1 .96.48l-1.44 9.6a.6.6 0 0 1-.6.6H4.74a.6.6 0 0 1-.6-.6l-1.44-9.6Z"
                />
              </svg>
              <!-- 头像 + 名次徽章 -->
              <div class="relative -mt-0.5">
                <span
                  class="flex items-center justify-center rounded-full font-bold text-white"
                  :class="[
                    user.avatarColor,
                    user.rank === 1
                      ? 'h-14 w-14 text-lg ring-2 ring-amber-300 ring-offset-2'
                      : 'h-10 w-10 text-sm',
                  ]"
                >
                  {{ user.name.slice(0, 1) }}
                </span>
                <span
                  class="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2 ring-white"
                  :class="user.badgeClass"
                >
                  {{ user.rank }}
                </span>
              </div>
              <p
                class="mt-2 max-w-full truncate px-1 text-center text-xs font-semibold text-stone-900"
              >
                {{ user.name }}
              </p>
              <p class="mt-0.5 text-[11px] text-stone-400">{{ user.posts }}篇</p>
              <!-- 柱状条（高度按篇数比例） -->
              <div
                class="mt-2 w-full rounded-t-xl transition-all duration-500"
                :class="user.barClass"
                :style="{ height: `${Math.round((user.posts / maxActivePosts) * 112) + 8}px` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 个人统计卡 -->
      <!-- 个人统计卡 -->
      <div class="rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm">
        <div class="flex items-center gap-3">
          <img
            src="/avatar.svg"
            alt="头像"
            class="h-12 w-12 shrink-0 rounded-full border border-stone-100"
          />
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold text-stone-900">景小枢</p>
            <p class="mt-0.5 truncate text-xs text-stone-400">职业成长陪伴官 · 内推达人</p>
          </div>
        </div>
        <div class="mt-4 grid grid-cols-3 divide-x divide-stone-100 text-center">
          <div>
            <p class="text-lg font-bold text-stone-900">12</p>
            <p class="mt-0.5 text-xs text-stone-400">我的面经</p>
          </div>
          <div>
            <p class="text-lg font-bold text-stone-900">86</p>
            <p class="mt-0.5 text-xs text-stone-400">获赞</p>
          </div>
          <div>
            <p class="text-lg font-bold text-stone-900">1.2k</p>
            <p class="mt-0.5 text-xs text-stone-400">被浏览</p>
          </div>
        </div>
        <button
          type="button"
          @click="openEditor"
          class="mt-4 w-full rounded-xl border border-emerald-200 bg-emerald-50 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
        >
          分享我的面经
        </button>
      </div>

      <!-- 快速筛选 -->
      <div class="rounded-2xl border border-stone-200/70 bg-white p-5 shadow-sm">
        <h3 class="text-sm font-semibold text-stone-900">快速筛选</h3>
        <div class="mt-3 flex flex-wrap gap-2">
          <span
            @click="resetFilters"
            class="cursor-pointer rounded-full border border-stone-200 px-3 py-1 text-xs text-stone-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600"
            :class="isFilterEmpty ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : ''"
          >
            全部
          </span>
          <span
            v-for="tag in tagCloud"
            :key="tag"
            @click="toggleKeyword(tag)"
            class="cursor-pointer rounded-full border border-stone-200 px-3 py-1 text-xs text-stone-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600"
            :class="
              keyword.trim() === tag ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : ''
            "
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </aside>
  </div>

  <!-- 写面经弹窗 -->
  <Teleport to="body">
    <Transition name="editor-fade">
      <div v-if="showEditor" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-stone-900/40 backdrop-blur-sm" @click="closeEditor"></div>

        <div
          class="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          <!-- 头部 -->
          <header
            class="flex shrink-0 items-center justify-between border-b border-stone-100 px-6 py-4"
          >
            <div>
              <h2 class="text-lg font-bold text-stone-900">写面经</h2>
              <p class="mt-0.5 text-xs text-stone-400">分享真实面试经历，帮助更多求职者</p>
            </div>
            <button
              type="button"
              @click="closeEditor"
              aria-label="关闭"
              class="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
            >
              <svg
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <!-- 表单 -->
          <form
            class="hide-scrollbar flex-1 space-y-4 overflow-y-auto px-6 py-5"
            @submit.prevent="submitPost"
          >
            <div class="grid gap-4 sm:grid-cols-2">
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-stone-700"
                  >公司 <em class="text-rose-500 not-italic">*</em></span
                >
                <input
                  v-model="form.company"
                  type="text"
                  placeholder="例如：字节跳动"
                  class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-stone-700"
                  >岗位 <em class="text-rose-500 not-italic">*</em></span
                >
                <input
                  v-model="form.position"
                  list="position-options"
                  type="text"
                  placeholder="选择或输入岗位名称"
                  class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <datalist id="position-options">
                  <option
                    v-for="opt in filterOptions.position.slice(1)"
                    :key="opt"
                    :value="opt"
                  ></option>
                </datalist>
              </label>
            </div>

            <div class="grid gap-4 sm:grid-cols-3">
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-stone-700">面试轮次</span>
                <select
                  v-model="form.round"
                  class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option v-for="opt in filterOptions.round.slice(1)" :key="opt" :value="opt">
                    {{ opt }}
                  </option>
                </select>
              </label>
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-stone-700">面试形式</span>
                <select
                  v-model="form.form"
                  class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option v-for="opt in filterOptions.form.slice(1)" :key="opt" :value="opt">
                    {{ opt }}
                  </option>
                </select>
              </label>
              <label class="block">
                <span class="mb-1.5 block text-sm font-medium text-stone-700">结果</span>
                <select
                  v-model="form.result"
                  class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option v-for="opt in filterOptions.result.slice(1)" :key="opt" :value="opt">
                    {{ opt }}
                  </option>
                </select>
              </label>
            </div>

            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-stone-700"
                >标题 <em class="text-rose-500 not-italic">*</em></span
              >
              <input
                v-model="form.title"
                type="text"
                placeholder="例如：字节跳动-前端开发工程师秋招三面上岸分享"
                class="w-full rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </label>

            <label class="block">
              <span class="mb-1.5 block text-sm font-medium text-stone-700">
                面试正文 <em class="text-rose-500 not-italic">*</em>
                <span class="ml-1 text-xs font-normal text-stone-400"
                  >考察点、流程、复盘建议都可以写</span
                >
              </span>
              <textarea
                v-model="form.summary"
                rows="5"
                placeholder="描述面试流程、被问到的问题以及你的复盘建议……"
                class="w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              ></textarea>
            </label>

            <div>
              <span class="mb-2 block text-sm font-medium text-stone-700">
                标签
                <span class="ml-1 text-xs font-normal text-stone-400">可选，最多 4 个</span>
              </span>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="tag in tagPool"
                  :key="tag"
                  type="button"
                  @click="toggleFormTag(tag)"
                  :disabled="form.tags.length >= 4 && !form.tags.includes(tag)"
                  :class="[
                    'rounded-full border px-3 py-1 text-xs transition',
                    form.tags.includes(tag)
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-stone-200 bg-white text-stone-600 hover:border-emerald-300 hover:bg-emerald-50',
                    form.tags.length >= 4 && !form.tags.includes(tag)
                      ? 'cursor-not-allowed opacity-40'
                      : '',
                  ]"
                >
                  {{ tag }}
                </button>
              </div>
            </div>

            <p v-if="formError" class="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-600">
              {{ formError }}
            </p>

            <div class="flex items-center justify-end gap-3 border-t border-stone-100 pt-4">
              <button
                type="button"
                @click="closeEditor"
                class="rounded-xl border border-stone-200 px-5 py-2.5 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
              >
                取消
              </button>
              <button
                type="submit"
                class="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                发布面经
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- 面经详情弹窗 -->
  <Teleport to="body">
    <Transition name="editor-fade">
      <div v-if="activeDetail" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"></div>

        <div
          class="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        >
          <!-- 头部（固定） -->
          <header class="flex shrink-0 items-center gap-3 border-b border-stone-100 px-6 py-4">
            <span
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              :class="activeDetail.authorColor"
            >
              {{ activeDetail.author.slice(0, 1) }}
            </span>
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-stone-900">{{ activeDetail.author }}</p>
              <p class="mt-0.5 truncate text-xs text-stone-400">
                {{ activeDetail.company }} · {{ activeDetail.position }} · 活跃度 5
              </p>
            </div>
            <button
              type="button"
              @click="toggleDetailCollect"
              class="ml-auto flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition"
              :class="
                collectedMap[activeDetail.id]
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                  : 'border-stone-200 text-stone-500 hover:border-emerald-300 hover:text-emerald-600'
              "
            >
              <svg
                class="h-3.5 w-3.5"
                :fill="collectedMap[activeDetail.id] ? 'currentColor' : 'none'"
                viewBox="0 0 24 24"
                stroke-width="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                />
              </svg>
              {{ collectedMap[activeDetail.id] ? '已收藏' : '收藏' }}
            </button>
            <button
              type="button"
              @click="scrollToComments"
              class="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
            >
              <svg
                class="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                />
              </svg>
              评论 {{ sortedComments.length }}
            </button>
            <button
              type="button"
              @click="closeDetail"
              aria-label="关闭"
              class="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
            >
              <svg
                class="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          <!-- 中部滚动内容（可滑动，隐藏滚动条） -->
          <div ref="detailScrollRef" class="hide-scrollbar flex-1 overflow-y-auto px-6 py-5">
            <!-- 标题 -->
            <h2 class="text-2xl font-bold leading-snug text-stone-900">
              {{ activeDetail.title }}
            </h2>

            <!-- 元信息 -->
            <div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400">
              <span>{{ activeDetail.time }}</span>
              <span>浏览 {{ fmtCount(activeDetail.views) }}</span>
              <span>点赞 {{ fmtCount(activeDetail.likes) }}</span>
              <span class="rounded-full bg-emerald-50 px-2 py-0.5 font-medium text-emerald-600">
                面经分享
              </span>
            </div>

            <!-- 正文 -->
            <div class="mt-6 space-y-3 text-[15px] leading-relaxed text-stone-700">
              <p v-for="(line, i) in detailLines(activeDetail)" :key="i">{{ line }}</p>
            </div>

            <!-- 标签 -->
            <div class="mt-6 flex flex-wrap gap-2">
              <span
                v-for="tag in activeDetail.tags"
                :key="tag"
                class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600"
              >
                #{{ tag }}
              </span>
            </div>

            <hr class="my-6 border-stone-100" />

            <!-- 评论区 -->
            <div ref="commentSectionRef" class="flex items-center justify-between">
              <h3 class="text-base font-bold text-stone-900">
                全部评论 ({{ sortedComments.length }})
              </h3>
              <div class="flex rounded-lg bg-stone-100 p-0.5 text-xs">
                <button
                  type="button"
                  @click="commentSort = 'latest'"
                  class="rounded-md px-3 py-1 font-medium transition"
                  :class="
                    commentSort === 'latest'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-stone-500 hover:text-stone-700'
                  "
                >
                  最新
                </button>
                <button
                  type="button"
                  @click="commentSort = 'hot'"
                  class="rounded-md px-3 py-1 font-medium transition"
                  :class="
                    commentSort === 'hot'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-stone-500 hover:text-stone-700'
                  "
                >
                  热度
                </button>
              </div>
            </div>

            <!-- 一键发评 -->
            <div class="mt-4 flex flex-wrap items-center gap-2">
              <span class="text-xs text-stone-400">一键发评</span>
              <button
                v-for="q in quickComments"
                :key="q"
                type="button"
                @click="commentInput = q"
                class="rounded-full border border-stone-200 px-3 py-1 text-xs text-stone-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600"
              >
                {{ q }}
              </button>
            </div>

            <!-- 评论输入 -->
            <div class="mt-3 rounded-2xl border border-stone-200 bg-stone-50/60 p-3">
              <textarea
                v-model="commentInput"
                rows="3"
                placeholder="首次评论必得 10 牛币"
                class="w-full resize-none bg-transparent text-sm leading-relaxed text-stone-800 outline-none placeholder:text-stone-400"
              ></textarea>
              <div class="mt-2 flex items-center justify-between gap-3">
                <label class="flex cursor-pointer items-center gap-2 text-xs text-stone-500">
                  <input
                    v-model="forwardToFeed"
                    type="checkbox"
                    class="h-3.5 w-3.5 accent-emerald-600"
                  />
                  同时转发到我的动态
                </label>
                <button
                  type="button"
                  @click="submitComment"
                  class="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  评论
                </button>
              </div>
            </div>

            <!-- 评论列表 -->
            <div v-if="sortedComments.length > 0" class="mt-5 space-y-4">
              <div v-for="c in sortedComments" :key="c.id" class="flex gap-3">
                <span
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  :class="c.authorColor"
                >
                  {{ c.author.slice(0, 1) }}
                </span>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 text-xs text-stone-400">
                    <span class="font-medium text-stone-700">{{ c.author }}</span>
                    <span>{{ c.time }}</span>
                  </div>
                  <p class="mt-1 text-sm leading-relaxed text-stone-700">{{ c.text }}</p>
                </div>
              </div>
            </div>
            <p v-else class="mt-5 py-6 text-center text-sm text-stone-400">
              还没有评论，来抢沙发～
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

.editor-fade-enter-active,
.editor-fade-leave-active {
  transition: opacity 0.2s ease;
}

.editor-fade-enter-from,
.editor-fade-leave-to {
  opacity: 0;
}

.crown {
  transform-origin: bottom center;
  animation: crown-bob 2s ease-in-out infinite;
}

@keyframes crown-bob {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  30% {
    transform: translateY(-3px) rotate(-8deg);
  }

  60% {
    transform: translateY(-1px) rotate(5deg);
  }
}
</style>
