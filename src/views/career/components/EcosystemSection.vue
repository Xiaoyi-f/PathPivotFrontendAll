<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import InlineDetail from './InlineDetail.vue'
import InterviewDialog from './InterviewDialog.vue'
import SectionTitle from './SectionTitle.vue'
import SourceRef from './SourceRef.vue'
import TargetButton from './TargetButton.vue'
import { COMPUTER, useCareerExplore } from '../composables/useExploreStore'
import { library, sectors } from '../data/library'
import type { Role } from '../types'

const emptyRole: Role = ['', '', '', '']

interface SectorRow {
  name: string
  symbol: string
  label: string
  what: string
  payer: string
  extra: string
  caption: string
  note: string
}

const {
  profile,
  story,
  path,
  record,
  session,
  pendingTarget,
  consumeTarget,
  setStage,
  setCaseRole,
  savePath,
} = useCareerExplore()

const software = computed(() => profile.value.source === COMPUTER)
const advanced = computed(() => session.value.tech)
const data = computed(() => (profile.value.source ? library[profile.value.source] : undefined))
const labels = ['上游', '中游', '下游']

// 两个计算机案例共用行业数据，各自保留分工位置
const isIT = ref(software.value && pendingTarget.value?.role === undefined)
const openKey = ref<'data' | 'roles' | null>(null)
const interviewOpen = ref(false)

const rows = computed<SectorRow[]>(() => {
  if (isIT.value) {
    return sectors.map((row) => ({
      name: row[0],
      symbol: row[1],
      label: row[2],
      what: row[3],
      payer: row[4],
      extra: row[7],
      caption: row[5],
      note: row[6],
    }))
  }
  const symbols = ['box', 'grid', 'team']
  return story.value.chain.map((row, index) => ({
    name: row[0],
    symbol: symbols[index] ?? 'box',
    label: labels[index] ?? '',
    what: row[1],
    payer: story.value.income,
    extra: '',
    caption: '案例',
    note: row[2],
  }))
})

const views = computed(() => {
  const base: { label: string; key: 'what' | 'payer' | 'extra' }[] = [
    { label: '做什么', key: 'what' },
    { label: '谁付费', key: 'payer' },
  ]
  if (isIT.value) base.push({ label: '拼什么', key: 'extra' })
  return base
})

// 切换环节时保留当前问题，便于横向比较
const view = ref(advanced.value ? views.value.length - 1 : 0)
const currentView = computed(() => views.value[view.value] ?? views.value[0])

const selected = computed({
  get: () => (isIT.value ? path.value.sector : record.value.stage),
  set: (index: number) => {
    if (isIT.value) {
      path.value.sector = index
      savePath()
    } else {
      setStage(index)
    }
  },
})

const currentRow = computed<SectorRow | undefined>(
  () => rows.value[selected.value] ?? rows.value[0],
)
const title = computed(() => (isIT.value ? '谁在帮你传消息？' : story.value.title))
const observation = computed(() =>
  isIT.value ? '2025 年，信息技术服务占我国软件业务收入的 68.7%。' : story.value.market,
)
const role = computed<Role>(
  () => profile.value.roles[record.value.role] ?? profile.value.roles[0] ?? emptyRole,
)

function pick(index: number) {
  selected.value = index
}

function swapCase() {
  isIT.value = !isIT.value
  openKey.value = null
  view.value = advanced.value ? views.value.length - 1 : 0
}

function toggleData() {
  openKey.value = openKey.value === 'data' ? null : 'data'
}

function toggleRoles() {
  openKey.value = openKey.value === 'roles' ? null : 'roles'
}

function closeDetail() {
  openKey.value = null
}

function onRoleChange(event: Event) {
  const select = event.target as HTMLSelectElement
  setCaseRole(Number(select.value))
}

watch(
  pendingTarget,
  (target) => {
    if (!target || target.theme !== 1) return
    // 搜索命中岗位时直接展开案例岗位
    if (target.role !== undefined) openKey.value = 'roles'
    consumeTarget()
  },
  { immediate: true },
)
</script>

<template>
  <SectionTitle :title="title">
    <template #accessory>
      <div class="row eco-actions">
        <button v-if="software" type="button" class="action link" @click="swapCase">
          <AppIcon name="swap" />{{ isIT ? 'AI 学习助手' : '聊天服务' }}
        </button>
        <button
          v-if="data"
          type="button"
          class="action outline"
          :aria-expanded="openKey === 'data'"
          @click="toggleData"
        >
          <AppIcon name="graph" />行业数据<AppIcon name="down" class="chev" />
        </button>
      </div>
    </template>
  </SectionTitle>

  <div class="sectors" :style="{ '--n': rows.length }">
    <button
      v-for="(row, index) in rows"
      :key="row.name"
      type="button"
      class="sector"
      :aria-pressed="selected === index"
      @click="pick(index)"
    >
      <AppIcon :name="row.symbol" /><span>{{ row.name }}</span>
    </button>
  </div>
  <div class="sector-info">
    <div class="row between">
      <b>{{ currentRow?.label }}</b>
      <div class="row twins">
        <button
          v-for="(item, index) in views"
          :key="item.key"
          type="button"
          :aria-pressed="view === index"
          @click="view = index"
        >
          {{ item.label }}
        </button>
      </div>
    </div>
    <p aria-live="polite">{{ currentView ? currentRow?.[currentView.key] : '' }}</p>
    <div class="example-line row">
      <AppIcon name="work" /><b>{{ currentRow?.caption }}</b
      ><span>{{ currentRow?.note }}</span>
    </div>
  </div>
  <div class="row between eco-footer">
    <p class="industry-note">{{ observation }}</p>
    <button
      v-if="!isIT"
      type="button"
      class="action link"
      :aria-expanded="openKey === 'roles'"
      @click="toggleRoles"
    >
      <AppIcon name="work" />{{ profile.source ? '案例岗位' : '调研角度'
      }}<AppIcon name="down" class="chev" />
    </button>
  </div>

  <!-- 数字和案例分工都在主题内部展开 -->
  <InlineDetail
    v-if="openKey === 'roles'"
    :label="profile.source ? '案例岗位' : '调研角度'"
    @close="closeDetail"
  >
    <div class="wrap">
      <b>{{ profile.source ? '案例岗位' : '调研角度' }}</b>
      <select class="mini-select" aria-label="案例分工" :value="record.role" @change="onRoleChange">
        <option v-for="(item, index) in profile.roles" :key="item[0]" :value="index">
          {{ item[0] }}
        </option>
      </select>
    </div>
    <div class="role-example">
      <p>{{ role[1] }} · {{ role[2] }}</p>
      <p v-if="(story.role ?? 0) === record.role">{{ story.work }}</p>
      <p>入门能力 · {{ role[3] }}</p>
      <div v-if="profile.source" class="wrap">
        <TargetButton :role-name="role[0]" />
        <button type="button" class="action link" @click="interviewOpen = true">
          <AppIcon name="play" />面试练习
        </button>
      </div>
    </div>
  </InlineDetail>
  <InlineDetail v-else-if="openKey === 'data' && data" label="行业数据" @close="closeDetail">
    <h3>行业数据 · 中国 2025 年</h3>
    <div class="numbers">
      <div class="metric">
        <b>{{ data.market[1] }}</b><span>{{ data.market[2] }}</span>
      </div>
      <div class="metric">
        <b>{{ data.market[3] }}</b><span>{{ data.market[4] }}</span>
      </div>
    </div>
    <p>{{ data.market[5] }}</p>
    <SourceRef :source-key="data.market[0]" />
  </InlineDetail>
  <InterviewDialog v-model:open="interviewOpen" :name="role[0]" :task="role[2]" :skill="role[3]" />
</template>
