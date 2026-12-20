<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import xiaoshanSvg from '@/xiaoshan/xiaoshan.svg'
import { termsFor, useCareerExplore } from '../composables/useExploreStore'

interface ChatMessage {
  id: number
  role: 'assistant' | 'user'
  text: string
}

const { profile, story, topicName, path, themes } = useCareerExplore()

// 铺满 / 回归 由父级决定（铺满时隐藏其他模块，只保留这块对话）
const props = defineProps<{ maximized: boolean }>()
const emit = defineEmits<{ 'update:maximized': [value: boolean] }>()

// 每个方向各自保留一段对话，切换方向不会相互覆盖
const threads = reactive<Record<string, ChatMessage[]>>({})
let seed = 0

const label = computed(() => profile.value.source ?? topicName.value)
const themeLabel = computed(() => themes.value[path.value.theme]?.[1] ?? '探索主题')

const greeting = computed(
  () =>
    `我是小山，正陪你看「${label.value} · ${themeLabel.value}」。可以问我这个方向能做什么工作、先练什么技能，或者让我解释概念。`,
)

function ensureThread(name = topicName.value): ChatMessage[] {
  if (!threads[name]) {
    threads[name] = [{ id: seed++, role: 'assistant', text: greeting.value }]
  }
  const thread = threads[name]
  if (!thread) throw new Error('对话初始化失败')
  return thread
}

const messages = computed<ChatMessage[]>(() => threads[topicName.value] ?? [])

// 推荐问题复用同一套回答，点击即可直接发问
const chips = [
  { label: '能做什么工作？', ask: '这个方向能做什么工作？' },
  { label: '先练哪些技能？', ask: '这个方向先练哪些技能？' },
  { label: '行业数据如何？', ask: '这个方向的行业数据怎么样？' },
  { label: '讲讲当前概念', ask: '解释一下现在的主题概念' },
]

const draft = ref('')
const logEl = ref<HTMLElement | null>(null)

// 回答只引用本页资料，示例不会发送到外部服务
function answer(question: string): string {
  const data = profile.value
  const storyData = story.value
  const text = question.trim()
  const roles = data.roles.map(([name, focus, task]) => `${name}（${focus}）：${task}`).join('；')
  const skills = data.skills.map(([name, task]) => `${name}（${task}）`).join('、')
  const terms = termsFor(data)
    .filter((term) => term.kind !== 'job')
    .slice(0, 3)
    .map((term) => `${term.name}——${term.meaning}`)
    .join(' ')

  if (/你好|您好|hi|hello|嗨/i.test(text)) {
    return `你好！我是小山。现在看的是「${label.value}」，可以问我这个方向能做什么工作、先练什么技能，或者让我解释当前概念。`
  }
  if (/岗位|工作|职业|做什么|分工/.test(text)) {
    return `「${label.value}」常见的分工有三种：${roles}。切到「行业生态」能看到上下游怎么配合。`
  }
  if (/技能|先练|入门|怎么学|练手/.test(text)) {
    return `这个方向的入门技能有：${skills}。到「技能地图」勾选已经会做的事，再挑一项练手任务写进笔记。`
  }
  if (/行业|市场|收入|薪资|数据|前景/.test(text)) {
    return `${storyData.market} 收入与分工：${storyData.income}`
  }
  if (/概念|解释|讲讲|是什么/.test(text)) {
    return `先从这几个词条开始：${terms}。在「基础概念」里点词条，可以看通俗讲法和例子。`
  }
  if (/题|小测|考|测验|练/.test(text)) {
    return `切到「场景练习」有三道小测，选错会告诉你原因；也可以先看「基础概念」里的练手任务。`
  }
  if (/目标|期望|简历|规划/.test(text)) {
    return `右侧「我的职业目标」可以勾选感兴趣的事、填写目标职位与期望月薪，导出成 txt 清单；目标只保存在本机。`
  }
  return `现在是「${themeLabel.value}」主题。我可以围绕「${label.value}」回答：能做什么工作、先练什么技能、行业与收入、词条解释、小测怎么练。也可以点上面的推荐问题。`
}

function scrollToEnd() {
  nextTick(() => {
    const node = logEl.value
    if (node) node.scrollTop = node.scrollHeight
  })
}

function push(role: ChatMessage['role'], text: string) {
  messages.value.push({ id: seed++, role, text })
  scrollToEnd()
}

function send() {
  const text = draft.value.trim()
  if (!text) return
  draft.value = ''
  push('user', text)
  push('assistant', answer(text))
}

function ask(question: string) {
  push('user', question)
  push('assistant', answer(question))
}

function clear() {
  threads[topicName.value] = [{ id: seed++, role: 'assistant', text: greeting.value }]
  scrollToEnd()
}

// 铺满：AI 盒子占满整页、其他内容隐藏；回归：恢复初始分栏
function toggleMaximized() {
  emit('update:maximized', !props.maximized)
}

// 切换方向时补上该方向的对话记录，并把对话滚到底部
watch(
  topicName,
  (name) => {
    ensureThread(name)
    scrollToEnd()
  },
  { immediate: true },
)
</script>

<template>
  <section class="chat-dock panel" aria-label="小山 · 职业探索助手">
    <header class="chat-head">
      <img class="chat-avatar" :src="xiaoshanSvg" alt="" aria-hidden="true" />
      <div>
        <h3 class="chat-title">小山 · 职业探索助手</h3>
        <p class="chat-sub">正在探讨：{{ label }} · {{ themeLabel }} · 本地示例回复</p>
      </div>
      <div class="chat-actions">
        <button type="button" class="link" @click="clear">清空对话</button>
        <button
          type="button"
          class="action outline chat-toggle"
          :aria-pressed="maximized"
          @click="toggleMaximized"
        >
          {{ maximized ? '回归' : '铺满' }}
        </button>
      </div>
    </header>

    <div class="chat-chips">
      <button
        v-for="chip in chips"
        :key="chip.ask"
        type="button"
        class="word"
        @click="ask(chip.ask)"
      >
        {{ chip.label }}
      </button>
    </div>

    <div ref="logEl" class="chat-log" role="log" aria-live="polite" aria-label="对话记录">
      <p v-for="message in messages" :key="message.id" class="chat-msg" :class="message.role">
        <template v-if="message.role === 'assistant'">
          <strong>小山</strong>：{{ message.text }}
        </template>
        <template v-else>{{ message.text }}</template>
      </p>
    </div>

    <form class="chat-form" @submit.prevent="send">
      <input
        v-model="draft"
        type="text"
        maxlength="60"
        autocomplete="off"
        placeholder="问问小山：这个方向能做什么工作？"
        aria-label="向小山提问"
      />
      <button type="submit" class="action primary" :disabled="!draft.trim()">发送</button>
    </form>
  </section>
</template>
