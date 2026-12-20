<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import InlineDetail from './InlineDetail.vue'
import PracticeNotebook from './PracticeNotebook.vue'
import ScoreExample from './ScoreExample.vue'
import SectionTitle from './SectionTitle.vue'
import SourceRef from './SourceRef.vue'
import { COMPUTER, normalize, useCareerExplore } from '../composables/useExploreStore'
import { library } from '../data/library'
import type { Term } from '../types'

const {
  profile,
  path,
  session,
  terms,
  pendingTarget,
  consumeTarget,
  setOnline,
  setMessage,
  messageFor,
  setLearningPage,
} = useCareerExplore()

const isComputer = computed(() => profile.value.source === COMPUTER)
const advanced = computed(() => session.value.tech)
const data = computed(() => (profile.value.source ? library[profile.value.source] : undefined))
const lessonList = computed(() => profile.value.lessons)

// 模拟消息在切换主题时保留，离开方向即丢弃
const message = computed({
  get: () => messageFor(),
  set: (value: string) => setMessage(value),
})

// 看代码按钮与代码区共用同一份状态
const codeVisible = ref(advanced.value)
// 切换基础后代码区跟随展开或收起
watch(advanced, (value) => {
  codeVisible.value = value
})
const trimmed = computed(() => message.value.trim())
// 同一状态决定消息显示、示例代码和规则说明
const labState = computed(() => (!trimmed.value ? 'empty' : path.value.online ? 'sent' : 'waiting'))
const resultText = computed(() =>
  !trimmed.value ? '等待输入' : path.value.online ? '已送达' : '服务端暂存',
)
const resultIcon = computed(() => (!trimmed.value ? 'chat' : path.value.online ? 'check' : 'clock'))
const ruleNote = computed(() =>
  !trimmed.value
    ? '没有内容，程序就不发送。'
    : path.value.online
      ? '好友在线，直接送达。'
      : '好友离线，先存起来，等上线再送达。',
)
// 显示静态代码，不把用户输入作为脚本执行
const snippet = computed(
  () =>
    '// 模拟程序只返回状态\nfunction deliver(message, online) {\n  if (!message.trim()) { return "等待输入" }\n  return online ? "已送达" : "服务端暂存"\n}\n// 试算当前输入\ndeliver(' +
    JSON.stringify(message.value) +
    ', ' +
    path.value.online +
    ')',
)

// 其它方向用三步流程呈现服务过程
const flowSteps = computed<[string, string, string]>(
  () => data.value?.flow ?? ['服务谁', '如何交付', '谁来完成'],
)
const step = ref(0)
const lessonTitle = computed(() => data.value?.title ?? profile.value.question)
const lessonIntro = computed(() => data.value?.intro ?? '从一个产品或服务入手，试着回答三个问题。')
const stepNote = computed(() => {
  const lesson = lessonList.value[step.value]
  if (!lesson) return ''
  return advanced.value ? lesson[4] : lesson[3]
})

// 已选词条展开后可以换一种讲法，也可以直接动手
const mainTerms = computed(() =>
  terms.value.filter((term) => term.kind === (isComputer.value ? 'device' : 'lesson')),
)
const moreTerms = computed(() => terms.value.filter((term) => !mainTerms.value.includes(term)))
const openTerm = ref<Term | null>(null)
const openSources = ref(false)
const moreIndex = ref(0)
const simple = ref(false)

const detail = computed(() => {
  const term = openTerm.value
  if (!term) return null
  const index = typeof term.index === 'number' ? term.index : -1
  return {
    term,
    lesson: index >= 0 ? lessonList.value[index] : undefined,
    job: Array.isArray(term.index) ? term.index : undefined,
    notebook: index >= 0 ? index + 5 : 0,
  }
})
const uniqueRefs = computed(() => [...new Set(data.value?.refs ?? [])])

function showTerm(term: Term) {
  openSources.value = false
  // 展开词条时记录上次查看的概念位置
  if (term.kind === 'lesson' && typeof term.index === 'number') setLearningPage(term.index)
  if (openTerm.value === term) {
    openTerm.value = null
    return
  }
  openTerm.value = term
  simple.value = false
}

function changeMore(event: Event) {
  const select = event.target as HTMLSelectElement
  const index = Number(select.value)
  moreIndex.value = index
  if (!index) {
    openTerm.value = null
    return
  }
  const term = moreTerms.value[index - 1]
  if (term) showTerm(term)
}

function toggleSources() {
  if (openSources.value) {
    openSources.value = false
    return
  }
  // 一次只展开一份详情
  openTerm.value = null
  moreIndex.value = 0
  openSources.value = true
}

function closeDetail() {
  openTerm.value = null
  openSources.value = false
  moreIndex.value = 0
}

// 搜索结果定位到相同的词条解释
watch(
  pendingTarget,
  (target) => {
    if (!target?.term || target.theme !== 0) return
    const term = terms.value.find(
      (item) => item.kind !== 'job' && normalize(item.name) === target.term,
    )
    consumeTarget()
    if (!term) return
    if (mainTerms.value.includes(term)) {
      if (openTerm.value !== term) showTerm(term)
      return
    }
    const index = moreTerms.value.indexOf(term)
    if (index >= 0) {
      moreIndex.value = index + 1
      if (openTerm.value !== term) showTerm(term)
    }
  },
  { immediate: true },
)
</script>

<template>
  <!-- 计算机方向用消息分流演示，其它方向用三步流程认识服务 -->
  <SectionTitle
    v-if="isComputer"
    :title="advanced ? '消息如何分流？' : '编程是什么？'"
    :subtitle="
      advanced
        ? '用空值校验和条件分支，决定消息的处理方式。'
        : '把一件事拆成步骤，写成计算机能执行的指令。'
    "
  >
    <template #accessory>
      <button
        type="button"
        class="action outline"
        :aria-pressed="codeVisible"
        @click="codeVisible = !codeVisible"
      >
        <AppIcon name="code" />{{ codeVisible ? '收起代码' : '看代码' }}
      </button>
    </template>
  </SectionTitle>
  <SectionTitle v-else :title="lessonTitle" :subtitle="lessonIntro" />

  <div class="lab">
    <!-- 三个环节突出输入、判断和输出的关系 -->
    <div v-if="isComputer" class="route">
      <div class="station">
        <div class="row station-label"><AppIcon name="send" />模拟发消息</div>
        <input
          v-model="message"
          class="message"
          maxlength="22"
          placeholder="写一条模拟消息"
          aria-label="输入模拟消息，内容不会发出或保存"
        />
      </div>
      <AppIcon name="arrow" />
      <div class="station">
        <div class="row station-label"><AppIcon name="code" />判断好友状态</div>
        <div class="row twins">
          <button type="button" :aria-pressed="path.online" @click="setOnline(true)">在线</button>
          <button type="button" :aria-pressed="!path.online" @click="setOnline(false)">离线</button>
        </div>
      </div>
      <AppIcon name="arrow" />
      <div class="station" :data-state="labState">
        <div class="row station-label"><AppIcon name="check" />输出结果</div>
        <strong class="row live-result" role="status">
          <AppIcon :name="resultIcon" />{{ resultText }}
        </strong>
      </div>
    </div>
    <div v-else class="route">
      <template v-for="(title, index) in flowSteps" :key="title">
        <AppIcon v-if="index" name="arrow" />
        <button
          type="button"
          class="station flow-step"
          :aria-pressed="step === index"
          @click="step = index"
        >
          <b>{{ title }}</b>
        </button>
      </template>
    </div>
    <div class="rule-note row">
      <b>{{ isComputer ? '条件判断' : advanced ? '试试看' : '举个例子' }}</b>
      <span>{{ isComputer ? ruleNote : stepNote }}</span>
    </div>
    <pre v-if="isComputer && codeVisible" class="snippet">{{ snippet }}</pre>
  </div>

  <!-- 基础名词只在用户选择后显示一个短解释 -->
  <div class="wrap vocabulary">
    <span>相关概念</span>
    <button
      v-for="term in mainTerms"
      :key="term.name"
      type="button"
      class="action word"
      :aria-expanded="openTerm === term"
      @click="showTerm(term)"
    >
      {{ term.name }}
      <AppIcon name="down" class="chev" />
    </button>
    <select
      v-if="moreTerms.length"
      class="mini-select"
      aria-label="更多概念"
      :value="moreIndex"
      @change="changeMore"
    >
      <option :value="0">更多概念</option>
      <option v-for="(term, index) in moreTerms" :key="term.name" :value="index + 1">
        {{ term.name }}
      </option>
    </select>
    <button
      v-if="data?.refs?.length"
      type="button"
      class="action source-link"
      :aria-expanded="openSources"
      @click="toggleSources"
    >
      <AppIcon name="book" />概念来源<AppIcon name="down" class="chev" />
    </button>
  </div>
  <InlineDetail v-if="openSources" label="概念来源" @close="closeDetail">
    <SourceRef v-for="key in uniqueRefs" :key="key" :source-key="key" />
  </InlineDetail>
  <InlineDetail v-else-if="detail" :label="detail.term.name" @close="closeDetail">
    <div class="row">
      <h3>{{ detail.term.name }}</h3>
      <button v-if="detail.lesson" type="button" class="action link" @click="simple = !simple">
        <AppIcon name="swap" />{{ simple ? '查看原意' : '通俗讲解' }}
      </button>
    </div>
    <p>{{ simple && detail.lesson ? detail.lesson[2] : detail.term.meaning }}</p>
    <template v-if="detail.lesson">
      <p class="example">{{ detail.lesson[3] }}</p>
      <details class="note-box">
        <summary>动手试试</summary>
        <p>{{ detail.lesson[4] }}</p>
        <PracticeNotebook :index="detail.notebook" />
      </details>
    </template>
    <ScoreExample v-if="detail.term.kind === 'score'" />
    <p v-if="detail.job">{{ detail.job[0] }} · {{ detail.job[4] }}</p>
  </InlineDetail>
</template>
