// 职业探索页面的数据类型：方向资料、行业生态、行业指标与岗位样本
export type Lesson = [
  name: string,
  meaning: string,
  plain: string,
  example: string,
  practice: string,
]
export type Skill = [label: string, task: string]
export type Role = [name: string, focus: string, task: string, skill: string]

export type Topic = {
  name: string
  match: RegExp
  question: string
  lessons: Lesson[]
  skills: Skill[]
  roles: Role[]
}

export type ChainLink = [name: string, work: string, example: string]
export type Ecosystem = {
  title: string
  chain: ChainLink[]
  income: string
  market: string
  work: string
  role?: number
}
export type Outline = {
  question: string
  lessons: Lesson[]
  skills: Skill[]
  roles: Role[]
}
export type Profile = Outline & { name: string; source?: string; match?: RegExp }

export type Material = [publisher: string, title: string, scope: string, url: string]

export type JobRow = [
  name: string,
  task: string,
  term: string,
  meaning: string,
  practice: string,
  source: string,
  tag: string,
]
export type LibraryEntry = {
  title: string
  intro: string
  refs?: string[]
  flow?: [string, string, string]
  market: [string, string, string, string, string, string]
  fresh: JobRow[]
  sample: string
  hot?: boolean
  jobs: JobRow[]
}

export type Challenge = [
  prompt: string,
  options: [string, string, string],
  answer: number,
  why: string,
]

export type Sector = [
  name: string,
  symbol: string,
  team: string,
  work: string,
  payer: string,
  role: string,
  question: string,
  competition: string,
]
export type Interest = [
  symbol: string,
  title: string,
  description: string,
  role: string,
  skill: string,
  practice: string,
  task: string,
]
// 岗位卡片的展示行：图标、标题、说明、岗位名称、练手任务
export type TaskRow = [
  symbol: string,
  title: string,
  description: string,
  role: string,
  skill: string,
  practice: string,
  task?: string,
]
export type Term = {
  name: string
  meaning: string
  kind: 'device' | 'score' | 'lesson' | 'job'
  index?: number | JobRow
}
export type SearchRow = {
  name: string
  label: string
  theme?: number
  entry?: JobRow
  term?: string
  role?: number
  skill?: number
}
