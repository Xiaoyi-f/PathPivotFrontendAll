import { computed, reactive, ref } from 'vue'
import { ecosystems, genericChain, industryCount, outline, topics } from '../data/topics'
import {
  basicTerms,
  challenges,
  defaultChallenge,
  deviceTerms,
  interests,
  library,
  sectors,
} from '../data/library'
import type {
  Challenge,
  Ecosystem,
  JobRow,
  Profile,
  Role,
  SearchRow,
  TaskRow,
  Term,
} from '../types'

// 计算机案例的方向名，很多分支以它区分演示内容
export const COMPUTER = '软件与 AI'
export const LIMIT = 3
export const names: string[] = topics.map((topic) => topic.name)
// 五个预置行业，其余按兴趣分组
export const groups: string[][] = [names.slice(0, industryCount), names.slice(industryCount)]

const STORAGE = 'pathpivot.explore.v4'
const LEGACY_STORAGE = 'pathpivot.explore.v3'
const PRACTICE = 'pathpivot.explore.practice.v1'
const JOURNEY = 'pathpivot.journey.v1:'
const DEFAULTS = ['软件与 AI', '游戏与交互']

export interface RecordState {
  page: number
  stage: number
  role: number
  known: Set<number>
}
export interface SessionState {
  tech: boolean
  quiz: number
  answers: number[]
  messageAnswers: number[]
  skill: number
  notes: string[]
}
export interface PathState {
  theme: number
  sector: number
  likes: number[]
  role: string
  kind: string
  company: string
  city: string
  low: string
  high: string
  online: boolean
}

interface SavedRecord {
  name?: unknown
  page?: unknown
  stage?: unknown
  role?: unknown
  known?: unknown
}
interface SavedState {
  chosen?: unknown
  focus?: unknown
  records?: unknown
}
interface SavedPractice {
  tech?: unknown
  quiz?: unknown
  answers?: unknown
  messageAnswers?: unknown
  skill?: unknown
  notes?: unknown
}
interface SavedPath {
  theme?: unknown
  step?: unknown
  sector?: unknown
  likes?: unknown
  role?: unknown
  kind?: unknown
  company?: unknown
  city?: unknown
  low?: unknown
  high?: unknown
  online?: unknown
}

// 选中的方向、当前方向与各方向的进度分三层保存
const chosen = ref<string[]>([...DEFAULTS])
const topicName = ref<string>(DEFAULTS[0] ?? '')
const records = reactive<Record<string, RecordState>>({})
const sessions = reactive<Record<string, SessionState>>({})
const paths = reactive<Record<string, PathState>>({})
// 模拟消息只在当前浏览中保留，不写入本地记录
const messageDrafts = reactive<Record<string, string>>({})
// 存储被禁用时明确展示记录的有效期
const localOnly = ref(false)
// 搜索选中的条目在对应主题挂载后打开
const pendingTarget = ref<SearchRow | null>(null)

// 用统一的名称判断中英文输入是否重复
export function normalize(text: string): string {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/gu, '')
}

function storageWarning() {
  localOnly.value = true
}

function isIndex(value: unknown, size: number): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < size
}

// 独立保存每个方向的进度，切换方向不会覆盖其它自评
function progressOf(name = topicName.value): RecordState {
  // 仅在首次打开主题时创建进度，初始不预设用户会任何技能
  if (!records[name]) {
    records[name] = { page: 0, stage: 0, role: 0, known: new Set<number>() }
  }
  const record = records[name]
  if (!record) throw new Error('方向进度初始化失败')
  return record
}

function pickAnswers(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  return value.slice(0, 3).map((item) => (typeof item === 'number' ? item : -1))
}

function sessionOf(name = topicName.value): SessionState {
  if (!sessions[name]) {
    let data: SavedPractice = {}
    try {
      data = JSON.parse(localStorage.getItem(`${PRACTICE}:${name}`) ?? '{}') as SavedPractice
    } catch {
      storageWarning()
    }
    // 索引和输入长度限定在本页范围内
    sessions[name] = {
      tech: data.tech === true,
      quiz: data.quiz === 1 || data.quiz === 2 ? data.quiz : 0,
      answers: pickAnswers(data.answers),
      messageAnswers: pickAnswers(data.messageAnswers),
      skill: isIndex(data.skill, 5) ? data.skill : 0,
      notes: Array.from({ length: 8 }, (_, index) => {
        const raw = Array.isArray(data.notes) ? data.notes[index] : undefined
        return typeof raw === 'string' ? raw.slice(0, 500) : ''
      }),
    }
  }
  const session = sessions[name]
  if (!session) throw new Error('练习记录初始化失败')
  return session
}

// 本地写入失败时保留内存记录
function rememberPractice(name = topicName.value) {
  try {
    localStorage.setItem(`${PRACTICE}:${name}`, JSON.stringify(sessionOf(name)))
  } catch {
    storageWarning()
  }
}

// 存储失败时保持内存交互，并把实际保存范围告知用户
function persistRecords() {
  // 将集合展开为数组后再写入本地存储
  const list = chosen.value.map((name) => {
    const info = progressOf(name)
    return { name, page: info.page, stage: info.stage, role: info.role, known: [...info.known] }
  })
  try {
    localStorage.setItem(
      STORAGE,
      JSON.stringify({ chosen: chosen.value, focus: topicName.value, records: list }),
    )
  } catch {
    storageWarning()
  }
}

// 初次进入展示可修改的示例，刷新恢复用户选择和每个主题的自评
function restore(): boolean {
  try {
    const current = localStorage.getItem(STORAGE)
    const saved = JSON.parse(
      current ?? localStorage.getItem(LEGACY_STORAGE) ?? 'null',
    ) as SavedState | null
    if (!Array.isArray(saved?.chosen)) return false
    const stored = saved.chosen.filter((item): item is string => typeof item === 'string')
    // 迁移旧目录时跳过误加的行业，保留用户自选方向和自评
    const retained = stored.filter((name) => current || name !== '生态与环境')
    if (stored.length && !retained.length) return false
    if (
      !current &&
      stored[0] === '生态与环境' &&
      retained.length === 1 &&
      retained[0] === DEFAULTS[0]
    ) {
      retained.push(DEFAULTS[1] ?? '')
    }
    chosen.value = retained.filter((name) => name.trim() && name.length <= 32).slice(0, LIMIT)
    const focus =
      typeof saved.focus === 'string' && chosen.value.includes(saved.focus) ? saved.focus : ''
    topicName.value = focus || chosen.value[0] || ''
    // 只恢复当前清单对应的技能和页码
    const list = Array.isArray(saved.records) ? (saved.records as SavedRecord[]) : []
    for (const name of chosen.value) {
      const info = list.find((item) => item.name === name)
      if (!info) continue
      records[name] = {
        page: info.page === 1 || info.page === 2 ? info.page : 0,
        stage: info.stage === 0 || info.stage === 2 ? info.stage : 1,
        role: info.role === 1 || info.role === 2 ? info.role : 0,
        known: new Set(
          Array.isArray(info.known)
            ? info.known.filter((key): key is number => isIndex(key, 5))
            : [],
        ),
      }
    }
    return true
  } catch {
    // 隐私窗口或损坏的缓存不影响本次浏览
    return false
  }
}

// 仅读取已约定的目标字段，名称和薪资均作为本地个人目标
function pathOf(profile: Profile, name = topicName.value): PathState {
  const existing = paths[name]
  if (existing) return existing
  const fresh: PathState = {
    theme: 0,
    sector: profile.source === COMPUTER ? 2 : 1,
    likes: [],
    role: '',
    kind: '',
    company: '',
    city: '',
    low: '',
    high: '',
    online: true,
  }
  try {
    const old = JSON.parse(localStorage.getItem(JOURNEY + name) ?? 'null') as SavedPath | null
    if (old) {
      for (const key of ['role', 'kind', 'company', 'city', 'low', 'high'] as const) {
        const value = old[key]
        if (typeof value === 'string') fresh[key] = value.slice(0, 50)
      }
      // 错误记录只影响对应字段
      const count = tasksFor(profile).length
      const sectorCount = profile.source === COMPUTER ? sectors.length : 3
      // 保留旧记录中的行业偏好，忽略原有的步骤锁定
      fresh.theme = isIndex(old.theme, 6) ? old.theme : old.step === 1 ? 1 : 0
      fresh.likes = Array.isArray(old.likes)
        ? old.likes.filter((index): index is number => isIndex(index, count)).slice(0, 2)
        : []
      if (isIndex(old.sector, sectorCount)) fresh.sector = old.sector
      fresh.online = old.online !== false
    }
  } catch {
    storageWarning()
  }
  paths[name] = fresh
  const path = paths[name]
  if (!path) throw new Error('目标草稿初始化失败')
  return path
}

// 按方向记录探索进度和个人目标，不保存体验区的消息
function persistPath(name = topicName.value) {
  const path = paths[name]
  if (!path) return
  try {
    localStorage.setItem(JOURNEY + name, JSON.stringify(path))
  } catch {
    storageWarning()
  }
}

// 方向全名优先，其次按细分词匹配相应案例
export function resolveProfile(name: string): Profile {
  const exact = topics.find((topic) => normalize(name) === normalize(topic.name))
  const specific = topics.slice(industryCount).find((topic) => topic.match.test(name))
  // 同名职业优先借用当前方向的案例
  const current = topics.find((topic) => topic.name === topicName.value)
  const currentData = current ? library[current.name] : undefined
  const same =
    current && currentData
      ? currentData.fresh.concat(currentData.jobs).some((item) => item[0] === name)
      : false
  // 完整岗位名优先，再按方向关键词映射
  const linked = topics.find((topic) => {
    const data = library[topic.name]
    return data
      ? data.fresh.concat(data.jobs).some((row) => normalize(row[0]) === normalize(name))
      : false
  })
  const matched =
    exact ?? (same ? current : linked) ?? specific ?? topics.find((topic) => topic.match.test(name))
  return matched ? { ...matched, source: matched.name, name } : { ...outline, name }
}

// 主题可任意切换，只有提供热度依据的方向才显示热门标签
export function themesFor(profile: Profile): [string, string, string][] {
  const data = profile.source ? library[profile.source] : undefined
  return [
    ['book', '基础概念', profile.source === COMPUTER ? '编程是什么' : '认识常用词'],
    ['layers', '行业生态', '分工与收入'],
    ['star', '新兴岗位', '了解新分工'],
    ['work', data?.hot ? '热门岗位' : '招聘需求', data?.hot ? '热招样本' : '地区样本'],
    ['map', '技能地图', '盘点我的技能'],
    ['play', '场景练习', '动手试一试'],
  ]
}

// 当前方向的入门概念和岗位术语只收录一次
export function termsFor(profile: Profile): Term[] {
  const items = new Map<string, Term>()
  const add = (name: string, meaning: string, kind: Term['kind'], index?: number | JobRow) => {
    if (!items.has(name)) items.set(name, { name, meaning, kind, index })
  }
  if (profile.source === COMPUTER) {
    deviceTerms.forEach(([name, meaning]) => add(name, meaning, 'device'))
    basicTerms.forEach(([name, meaning]) => add(name, meaning, 'score'))
  }
  profile.lessons.forEach(([name, meaning], index) => add(name, meaning, 'lesson', index))
  const data = profile.source ? library[profile.source] : undefined
  if (data) {
    for (const job of data.fresh.concat(data.jobs)) add(job[2], job[3], 'job', job)
  }
  return [...items.values()]
}

// 其它方向优先将兴趣映射到具体日常动作
// 感兴趣的事固定四个选项：后续由 AI 生成内容时也沿用这四格结构
export function tasksFor(profile: Profile): TaskRow[] {
  const rows: TaskRow[] =
    profile.source === COMPUTER
      ? interests.slice(0, 4)
      : profile.roles.map(([role, action, example, skill], index) => [
          ['grid', 'person', 'layers'][index] ?? 'grid',
          action,
          example,
          role,
          skill,
          `${example}。`,
        ])
  // 不足四项时用本方向的第一项练手任务补齐，始终是四个盒子
  if (rows.length < 4) {
    const extra = profile.skills[0]
    if (extra)
      rows.push(['star', '先摸清行业', '从行业案例里看清上下游是谁在配合', '', extra[0], extra[1]])
  }
  return rows.slice(0, 4)
}

// 推荐项先取已选兴趣，其他岗位可从完整下拉列表中选择
export function candidateRoles(
  profile: Profile,
  path: PathState,
): Map<string, { name: string; brief: string; tryIt: string }> {
  const list = tasksFor(profile)
  const items = new Map<string, { name: string; brief: string; tryIt: string }>()
  const put = (name: string, brief: string, tryIt: string) => {
    if (!items.has(name)) items.set(name, { name, brief, tryIt })
  }
  for (const index of [...path.likes, ...list.keys()]) {
    const row = list[index]
    // 没有对应岗位的选项（例如补位的调研项）不生成职位建议
    if (!row || !row[3]) continue
    // 将任务背后的工作方法写进职位建议
    put(row[3], row[6] ?? row[1], row[5])
  }
  // 行业案例中的系统岗位也可作为自选目标
  if (profile.source === COMPUTER) {
    put(
      '系统开发工程师',
      '让后台通知稳定到达',
      '在前台、后台和关闭通知三种情况下，列出预期的提醒行为。',
    )
  }
  // 收录岗位提供相应的任务，不把自定义职位套用成既有岗位
  const data = profile.source ? library[profile.source] : undefined
  if (data) {
    data.fresh.concat(data.jobs).forEach(([name, task, , , example]) => put(name, task, example))
    profile.roles.forEach(([name, task, example]) => put(name, task, `${example}。`))
  }
  return items
}

// 仅格式化用户给出的期望，不估算到手工资或虚构市场区间
export function incomeText(path: PathState): string {
  const low = Number(path.low)
  const high = Number(path.high)
  const format = (value: number) => value.toLocaleString('zh-CN')
  if (!(low || high)) return '暂未确定'
  const amount =
    low && high
      ? low === high
        ? format(low)
        : `${format(low)}–${format(high)}`
      : low
        ? `${format(low)} 起`
        : `最高 ${format(high)}`
  return `税前 ${amount} 元/月`
}

// 从明确的职位和兴趣得出一个能完成的小任务
export function goalRows(profile: Profile, path: PathState): [string, string][] {
  const list = tasksFor(profile)
  const target = path.role.trim()
  const item = candidateRoles(profile, path).get(target)
  const likes = path.likes
    .map((index) => list[index]?.[1] ?? '')
    .filter(Boolean)
    .join('、')
  const workplace = [path.company.trim(), path.kind, path.city.trim()].filter(Boolean).join(' · ')
  const first = path.likes[0]
  const fallback = first === undefined ? undefined : list[first]?.[5]
  const next = target
    ? (item?.tryIt ?? `找一份「${target}」的招聘说明，圈出最常见的三个工作动作。`)
    : (fallback ?? '任选一个岗位，试着完成它的一项小任务。')
  return [
    ['兴趣', likes || '继续探索'],
    ['职位', target || '暂未确定'],
    ['公司与城市', workplace || '暂未确定'],
    ['期望薪资', incomeText(path)],
    ['练习建议', next],
  ]
}

// 首题考实际判断，另外两题考上下游关系和岗位职责
export function challengeList(profile: Profile, story: Ecosystem): Challenge[] {
  const sample = (profile.source ? challenges[profile.source] : undefined) ?? defaultChallenge
  const roleIndex = story.role ?? 0
  const role: Role = profile.roles[roleIndex] ?? profile.roles[0] ?? ['', '', '', '']
  const chain = story.chain
  const upstream: [string, string, string] = [
    chain[2]?.[0] ?? '',
    chain[1]?.[0] ?? '',
    chain[0]?.[0] ?? '',
  ]
  const order = [2, 0, 1]
  const options: [string, string, string] = [
    profile.roles[2]?.[2] ?? '',
    profile.roles[0]?.[2] ?? '',
    profile.roles[1]?.[2] ?? '',
  ]
  // 问题直接引用本页材料，避免无关的推断
  return [
    sample,
    ['在这条协作链里，谁处于上游？', upstream, 2, chain[0]?.[1] ?? ''],
    [
      `按本页分工，哪一项最接近「${role[0]}」的日常任务？`,
      options,
      Math.max(0, order.indexOf(roleIndex)),
      `${role[0]}负责${role[1]}。可以先练习${role[3]}。`,
    ],
  ]
}

// 搜索与主题卡使用同一组内容，明确命中词条时才展开详细解释
export function matches(value: string): SearchRow[] {
  const key = normalize(value)
  const rows: SearchRow[] = []
  for (const topic of topics) {
    const data = library[topic.name]
    const name = topic.name
    if (!key || normalize(name).includes(key)) {
      rows.push({ name, label: name })
      continue
    }
    const initial = rows.length
    if (data) {
      const entry = [...data.fresh, ...data.jobs].find(
        (item) => normalize(item[0]).includes(key) || normalize(item[2]).includes(key),
      )
      if (entry) {
        rows.push({
          name,
          theme: data.fresh.includes(entry) ? 2 : 3,
          entry,
          label: `${entry[0]} · ${entry[2]}`,
        })
      }
    }
    const term = termsFor({ ...topic, source: name }).find(
      (item) => item.kind !== 'job' && normalize(item.name).includes(key),
    )
    if (term) {
      rows.push({ name, theme: 0, term: normalize(term.name), label: `${term.name} · 基础概念` })
    }
    // 案例岗位、学习任务与市场样本分开匹配
    const role = topic.roles.findIndex(([title]) => normalize(title).includes(key))
    const skill = topic.skills.findIndex(([title]) => normalize(title).includes(key))
    if (role >= 0) {
      rows.push({ name, theme: 1, role, label: `${topic.roles[role]?.[0] ?? ''} · 行业案例` })
    }
    if (skill >= 0) {
      rows.push({ name, theme: 4, skill, label: `${topic.skills[skill]?.[0] ?? ''} · 练手任务` })
    }
    if (initial === rows.length && topic.match.test(value)) rows.push({ name, label: name })
  }
  const other = chosen.value.filter(
    (name) => !names.includes(name) && normalize(name).includes(key),
  )
  return other
    .map((name) => ({ name, label: name }))
    .concat(rows)
    .slice(0, key ? 8 : 4)
}

// 当前方向的资料、行业案例、进度与个人目标
const profile = computed<Profile>(() => resolveProfile(topicName.value))
const story = computed<Ecosystem>(() => {
  const source = profile.value.source
  return (source ? ecosystems[source] : undefined) ?? genericChain
})
const path = computed<PathState>(() => {
  const name = topicName.value
  return paths[name] ?? pathOf(profile.value, name)
})
const record = computed<RecordState>(() => {
  const name = topicName.value
  return records[name] ?? progressOf(name)
})
const session = computed<SessionState>(() => {
  const name = topicName.value
  return sessions[name] ?? sessionOf(name)
})
const themes = computed<[string, string, string][]>(() => themesFor(profile.value))
const terms = computed<Term[]>(() => termsFor(profile.value))

// 随时切换探索方向，资料与个人目标按方向分开
function setTopic(name: string) {
  topicName.value = name
  persistRecords()
}

function setTheme(index: number) {
  path.value.theme = index
  persistPath()
}

// 有基础的用户优先看尚未掌握的技能
function setTech(tech: boolean) {
  const extra = session.value
  if (extra.tech === tech) return
  extra.tech = tech
  extra.quiz = tech ? 2 : 0
  rememberPractice()
}

function setStage(index: number) {
  record.value.stage = index
  persistRecords()
}

function setCaseRole(index: number) {
  record.value.role = index
  persistRecords()
}

function setSkill(index: number) {
  session.value.skill = index
  rememberPractice()
}

function setQuiz(index: number) {
  session.value.quiz = index
  rememberPractice()
}

function setQuizAnswer(slot: 'answers' | 'messageAnswers', index: number, value: number) {
  session.value[slot][index] = value
  rememberPractice()
}

function setNote(index: number, value: string) {
  session.value.notes[index] = value
  rememberPractice()
}

// 自评与实际练习相互独立，查看任务不会点亮技能
function toggleKnown(index: number) {
  const known = record.value.known
  if (known.has(index)) known.delete(index)
  else known.add(index)
  persistRecords()
}

function setLearningPage(index: number) {
  record.value.page = index
  persistRecords()
}

function setMessage(value: string) {
  messageDrafts[topicName.value] = value
}

// 模拟输入只存在当前控件里，不写入本地记录
function messageFor(name = topicName.value) {
  return messageDrafts[name] ?? '周末去打球吗？'
}

function setOnline(online: boolean) {
  path.value.online = online
  persistPath()
}

// 从岗位样本或行业案例设置目标，不覆盖公司和薪资
function setTarget(roleName: string) {
  path.value.role = roleName
  persistPath()
}

function toggleLike(index: number): 'added' | 'removed' | 'limited' {
  const likes = path.value.likes
  if (likes.includes(index)) {
    path.value.likes = likes.filter((value) => value !== index)
    persistPath()
    return 'removed'
  }
  if (likes.length >= 2) return 'limited'
  path.value.likes = [...likes, index]
  persistPath()
  return 'added'
}

function resetGoal() {
  path.value.likes = []
  path.value.role = ''
  path.value.kind = ''
  path.value.company = ''
  path.value.city = ''
  path.value.low = ''
  path.value.high = ''
  persistPath()
}

// 搜索、管理与记录面板共用同一组动作
function locate(target: SearchRow) {
  if (target.theme !== undefined) setTheme(target.theme)
  if (target.role !== undefined) setCaseRole(target.role)
  if (target.skill !== undefined) setSkill(target.skill)
  pendingTarget.value = target
}

function consumeTarget() {
  pendingTarget.value = null
}

function applyTopics(list: string[], focus: string, target?: SearchRow) {
  chosen.value = [...list]
  topicName.value = focus
  persistRecords()
  if (target) locate(target)
}

// 首次打开预选专业和兴趣各一个，也允许随时调整
function init() {
  if (!restore() || !chosen.value.length) {
    chosen.value = [...DEFAULTS]
    topicName.value = DEFAULTS[0] ?? ''
  }
  // 载入后立即建立当前方向的进度、练习记录与目标草稿
  progressOf()
  sessionOf()
  pathOf(profile.value)
  persistRecords()
}

export function useCareerExplore() {
  return {
    // 状态
    chosen,
    topicName,
    profile,
    story,
    path,
    record,
    session,
    themes,
    terms,
    localOnly,
    pendingTarget,
    messageDrafts,
    // 读取与持久化
    init,
    restore,
    saveRecords: persistRecords,
    savePath: persistPath,
    savePractice: rememberPractice,
    progressOf,
    pathOf,
    sessionOf,
    resolveProfile,
    themesFor,
    termsFor,
    tasksFor,
    candidateRoles,
    goalRows,
    incomeText,
    challengeList,
    matches,
    // 交互动作
    setTopic,
    setTheme,
    setTech,
    setStage,
    setCaseRole,
    setSkill,
    setQuiz,
    setQuizAnswer,
    setNote,
    toggleKnown,
    setLearningPage,
    setMessage,
    messageFor,
    setOnline,
    setTarget,
    toggleLike,
    resetGoal,
    locate,
    consumeTarget,
    applyTopics,
  }
}
