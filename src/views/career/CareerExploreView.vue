<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from './components/AppIcon.vue'
import CareerChatDock from './components/CareerChatDock.vue'
import ConceptSection from './components/ConceptSection.vue'
import EcosystemSection from './components/EcosystemSection.vue'
import GoalBoard from './components/GoalBoard.vue'
import JobShelf from './components/JobShelf.vue'
import ManageTopicsDialog from './components/ManageTopicsDialog.vue'
import QuizPanel from './components/QuizPanel.vue'
import SkillShelf from './components/SkillShelf.vue'
import { LIMIT, useCareerExplore } from './composables/useExploreStore'
import './career-explore.scss'

const {
  chosen,
  topicName,
  profile,
  path,
  session,
  themes,
  pendingTarget,
  init,
  setTopic,
  setTheme,
  setTech,
} = useCareerExplore()

const manageOpen = ref(false)
// AI 对话框铺满状态：true 时只保留对话坞，其他模块隐藏
const chatMax = ref(false)

// 首次进入展示可修改的示例，刷新恢复用户选择和每个主题的自评
init()

const caseNote = computed(() =>
  profile.value.source
    ? `参考「${profile.value.source}」的相关案例`
    : '暂未收录专属案例，先用通用调研提纲了解这个方向。',
)
// 自定义方向仅展示确有依据的案例
const showCaseNote = computed(() => topicName.value !== profile.value.source)

const topicValue = computed({
  get: () => topicName.value,
  set: (value: string) => setTopic(value),
})

// 搜索选中的条目展开后，把焦点与视野交给对应内容
watch(pendingTarget, async (target) => {
  if (!target) return
  await nextTick()
  const active =
    document.querySelector<HTMLElement>('.career-explore .inline-detail') ??
    document.querySelector<HTMLElement>('.career-explore .theme[aria-pressed="true"]')
  active?.focus({ preventScroll: true })
  active?.scrollIntoView({ block: 'nearest' })
})

// 内容盒高度按「当前主题的初始内容」锁定：切换模块时重新量一次，模块内展开/点选不再改变外层高度
const readingEl = ref<HTMLElement | null>(null)
const DESKTOP_QUERY = '(min-width: 1024px)'

function lockReadingHeight() {
  const node = readingEl.value
  if (!node || typeof window === 'undefined') return
  // 窄屏堆叠布局保持自然高度；铺满态下探索列被隐藏时不动它
  if (!window.matchMedia(DESKTOP_QUERY).matches || !node.offsetParent) {
    node.style.height = ''
    return
  }
  node.style.height = 'auto'
  // scrollHeight 不含上下边框，补回 2px
  const natural = node.scrollHeight + 2
  node.style.height = `${natural}px`
  node.scrollTop = 0
}

// 方向或主题切换后，按新模块的初始内容重新适配高度
watch(
  [topicName, () => path.value.theme],
  async () => {
    await nextTick()
    lockReadingHeight()
  },
  { flush: 'post', immediate: true },
)

// 回归后重新锁定内容盒高度（铺满时探索列被隐藏）
watch(chatMax, async () => {
  await nextTick()
  lockReadingHeight()
})

onMounted(() => {
  lockReadingHeight()
  window.addEventListener('resize', lockReadingHeight)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', lockReadingHeight)
})
</script>

<template>
  <div class="career-explore" :class="{ 'is-chat-max': chatMax }">
    <!-- 图标用单个符号表，含义由按钮文本提供 -->
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      width="0"
      height="0"
      style="position: absolute"
    >
      <symbol id="i-search" viewBox="0 0 24 24">
        <path d="M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0" />
      </symbol>
      <symbol id="i-grid" viewBox="0 0 24 24">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
      </symbol>
      <symbol id="i-heart" viewBox="0 0 24 24">
        <path d="M20 5C17 2 13.5 4 12 6 10.5 4 7 2 4 5 0 9 4 14 12 21 20 14 24 9 20 5Z" />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24"><path d="M5 12h14M12 5v14" /></symbol>
      <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6" /></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" /></symbol>
      <symbol id="i-down" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" /></symbol>
      <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></symbol>
      <symbol id="i-star" viewBox="0 0 24 24">
        <path
          d="M10 3C9 9 8 11 2 12.5 8 14 9 15 10 22c1.5-7 2-8 8-9.5C12 11 11.5 9 10 3ZM19 2V8M16 5h6"
        />
      </symbol>
      <symbol id="i-book" viewBox="0 0 24 24">
        <path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1ZM12 6v14" />
      </symbol>
      <symbol id="i-map" viewBox="0 0 24 24">
        <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15" />
      </symbol>
      <symbol id="i-work" viewBox="0 0 24 24">
        <path
          d="M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M3 12q9 4 18 0M12 13v3"
        />
      </symbol>
      <symbol id="i-lamp" viewBox="0 0 24 24">
        <path d="M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4" />
      </symbol>
      <symbol id="i-swap" viewBox="0 0 24 24">
        <path d="M4 9a8 8 0 0 1 14-3l2 3m0-6v6h-6M20 15A8 8 0 0 1 6 18l-2-3m6 0H4v6" />
      </symbol>
      <symbol id="i-play" viewBox="0 0 24 24">
        <path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM10 8l6 4-6 4Z" />
      </symbol>
      <symbol id="i-compass" viewBox="0 0 24 24">
        <path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-3 6-6 3 3-6Z" />
      </symbol>
      <symbol id="i-layers" viewBox="0 0 24 24">
        <path d="M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
      </symbol>
      <symbol id="i-graph" viewBox="0 0 24 24"><path d="M3 3v18h18M8 15l4-5 3 2 6-7" /></symbol>
      <symbol id="i-person" viewBox="0 0 24 24">
        <path d="M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1q0-6 8-6t8 6v1" />
      </symbol>
      <symbol id="i-clock" viewBox="0 0 24 24">
        <path d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2" />
      </symbol>
      <symbol id="i-wallet" viewBox="0 0 24 24">
        <path d="M20 9V6H5a2 2 0 0 1 0-4h11v4M3 4v14a2 2 0 0 0 2 2h15v-5" />
        <rect x="14" y="9" width="8" height="6" rx="1.6" />
        <path d="M17 12h.2" />
      </symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7" /></symbol>
      <symbol id="i-adjust" viewBox="0 0 24 24">
        <path d="M4 7h4m4 0h8M4 17h8m4 0h4" />
        <circle cx="10" cy="7" r="2.5" />
        <circle cx="14" cy="17" r="2.5" />
      </symbol>
      <symbol id="i-box" viewBox="0 0 24 24">
        <path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10M8 4.4l9 5" />
      </symbol>
      <symbol id="i-team" viewBox="0 0 24 24">
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2m0-17c4 0 5 7 0 8m3 3c2 1 3 3 3 6" />
      </symbol>
      <symbol id="i-code" viewBox="0 0 24 24">
        <path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18" />
      </symbol>
      <symbol id="i-screen" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="3" />
        <path d="M8 21h8m-4-4v4M2 8h20" />
      </symbol>
      <symbol id="i-file" viewBox="0 0 24 24">
        <path d="M5 3h10l4 4v14H5zm9 0v6h5M9 12h6m-6 4h4" />
      </symbol>
      <symbol id="i-cloud" viewBox="0 0 24 24">
        <path d="M7 19a5 5 0 0 1-1-9.9 7 7 0 0 1 13.3 1.2A4.5 4.5 0 0 1 18 19Z" />
      </symbol>
      <symbol id="i-chat" viewBox="0 0 24 24">
        <path d="M20 11.5a8 8 0 0 1-8 8 10 10 0 0 1-4-.8L3 20l1.4-4.4A8.4 8.4 0 1 1 20 11.5Z" />
        <path d="M8 10h8m-8 4h5" />
      </symbol>
      <symbol id="i-send" viewBox="0 0 24 24"><path d="M3 10 21 3l-7 18-3-8zM11 13 21 3" /></symbol>
      <symbol id="i-zap" viewBox="0 0 24 24"><path d="m14 2-11 12h8l-1 8 11-13h-8z" /></symbol>
    </svg>

    <!-- 探索视图只显示当前方向，调整方向后在同一位置继续 -->
    <div class="guide-layout">
      <section id="guide" class="panel studio" aria-label="职业探索" tabindex="-1">
        <!-- 随时切换探索方向和基础，资料与个人目标按方向分开 -->
        <div class="setup">
          <div class="picker">
            <label for="topic" class="studio-label row"><AppIcon name="compass" />探索方向</label>
            <div class="topic-box">
              <select id="topic" v-model="topicValue" aria-label="当前探索方向">
                <option v-for="name in chosen" :key="name" :value="name">{{ name }}</option>
              </select>
              <AppIcon name="down" />
            </div>
          </div>
          <div id="levelBox">
            <span id="levelLabel" class="studio-label row"><AppIcon name="layers" />我的基础</span>
            <div class="proficiency row" role="group" aria-labelledby="levelLabel">
              <button type="button" :aria-pressed="!session.tech" @click="setTech(false)">
                零基础
              </button>
              <button type="button" :aria-pressed="session.tech" @click="setTech(true)">
                有基础
              </button>
            </div>
          </div>
          <button id="edit" type="button" class="action" @click="manageOpen = true">
            <AppIcon name="plus" />管理探索方向<span id="total">
              {{ chosen.length }} / {{ LIMIT }}
            </span>
          </button>
        </div>
        <p v-if="showCaseNote" id="caseInfo" class="studio-note">{{ caseNote }}</p>
        <div class="row between topic-line">
          <h2 class="studio-label row">
            <AppIcon name="grid" /><span id="viewLabel">探索主题</span>
          </h2>
        </div>
        <div id="themes" role="group" aria-label="探索主题">
          <button
            v-for="(theme, index) in themes"
            :key="theme[1]"
            type="button"
            class="theme"
            :aria-pressed="path.theme === index"
            @click="setTheme(index)"
          >
            <span class="theme-icon"><AppIcon :name="theme[0]" /></span>
            <b>{{ theme[1] }}</b>
            <small>{{ theme[2] }}</small>
            <span class="tick"><AppIcon name="check" /></span>
          </button>
        </div>
        <!-- 只更新选中的主题，保留个人目标和键盘焦点 -->
        <div
          id="reading"
          ref="readingEl"
          :key="`${topicName}:${path.theme}`"
          role="region"
          aria-labelledby="viewLabel"
        >
          <ConceptSection v-if="path.theme === 0" />
          <EcosystemSection v-else-if="path.theme === 1" />
          <JobShelf v-else-if="path.theme === 2" fresh />
          <JobShelf v-else-if="path.theme === 3" :fresh="false" />
          <SkillShelf v-else-if="path.theme === 4" />
          <QuizPanel v-else />
        </div>
      </section>
      <div id="content"><GoalBoard /></div>
      <CareerChatDock v-model:maximized="chatMax" />
    </div>

    <ManageTopicsDialog v-model:open="manageOpen" :search="false" />
  </div>
</template>
