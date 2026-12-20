<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { COMPUTER, challengeList, useCareerExplore } from '../composables/useExploreStore'
import { defaultChallenge, messageQuiz } from '../data/library'
import type { Challenge } from '../types'

const { profile, story, session, setQuiz, setQuizAnswer } = useCareerExplore()

const letters = ['A', 'B', 'C']
const tabs = ['实际问题', '行业分工', '岗位任务']

// 两个案例分开记录作答
const isComputer = computed(() => profile.value.source === COMPUTER)
const useMessages = ref(false)
const items = computed(() =>
  useMessages.value ? messageQuiz : challengeList(profile.value, story.value),
)
const answers = computed(() =>
  useMessages.value ? session.value.messageAnswers : session.value.answers,
)
const index = computed(() => session.value.quiz)
const item = computed<Challenge>(
  () => items.value[index.value] ?? items.value[0] ?? defaultChallenge,
)
const picked = computed(() => {
  const value = answers.value[index.value]
  // 未作答时隐藏反馈占位
  return value !== undefined && value >= 0 && value <= 2 ? value : undefined
})
const feedback = computed(() => {
  const current = picked.value
  if (current === undefined) return ''
  return (current === item.value[2] ? '选对了。' : '换个角度试试。') + item.value[3]
})

function chooseCase(event: Event) {
  const select = event.target as HTMLSelectElement
  useMessages.value = Number(select.value) === 0
}

function selectTab(next: number) {
  setQuiz(next)
}

function pick(option: number) {
  setQuizAnswer(useMessages.value ? 'messageAnswers' : 'answers', index.value, option)
}
</script>

<template>
  <article class="panel quiz">
    <div class="row between topline">
      <h3 class="row"><AppIcon name="zap" />场景小测</h3>
      <div class="row quiz-types">
        <select
          v-if="isComputer"
          class="mini-select"
          aria-label="练习案例"
          :value="useMessages ? 0 : 1"
          @change="chooseCase"
        >
          <option :value="0">聊天服务</option>
          <option :value="1">AI 学习助手</option>
        </select>
        <!-- 任意点题，无需按固定顺序学习 -->
        <div class="row topic-switch">
          <button
            v-for="(label, i) in tabs"
            :key="label"
            type="button"
            class="action word"
            :aria-pressed="index === i"
            @click="selectTab(i)"
          >
            {{ label }}
          </button>
        </div>
      </div>
    </div>
    <p class="prompt">{{ item[0] }}</p>
    <div class="choices">
      <button
        v-for="(option, i) in item[1]"
        :key="option"
        type="button"
        class="row answer"
        :class="{ retry: picked === i && i !== item[2] }"
        :aria-pressed="picked === i"
        @click="pick(i)"
      >
        <span>{{ letters[i] }}</span>
        {{ option }}
        <AppIcon v-if="picked === i" :name="i === item[2] ? 'check' : 'lamp'" />
      </button>
    </div>
    <p class="reason" :class="{ retry: picked !== undefined && picked !== item[2] }" role="status">
      {{ feedback }}
    </p>
  </article>
</template>
