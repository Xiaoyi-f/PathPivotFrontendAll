<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import CompareRoles from './CompareRoles.vue'
import InlineDetail from './InlineDetail.vue'
import SectionTitle from './SectionTitle.vue'
import SourceRef from './SourceRef.vue'
import TargetButton from './TargetButton.vue'
import { useCareerExplore } from '../composables/useExploreStore'
import { library, reasons } from '../data/library'
import type { JobRow } from '../types'

const props = defineProps<{ fresh: boolean }>()
const { profile, session, pendingTarget, consumeTarget } = useCareerExplore()

const advanced = computed(() => session.value.tech)
const data = computed(() => (profile.value.source ? library[profile.value.source] : undefined))
const entries = computed<JobRow[]>(() =>
  data.value ? (props.fresh ? data.value.fresh : data.value.jobs) : [],
)
const heading = computed(() =>
  props.fresh ? '新兴岗位推荐' : data.value?.hot ? '热门岗位' : '地区招聘需求',
)

// 每次只打开一份详情或对比，保持目标区可编辑
const openKey = ref<string | null>(null)
const preferred = ref(entries.value[0]?.[0] ?? '')

const sourceKeys = computed(() => [...new Set(entries.value.map((row) => row[5]))])

// 收录依据或岗位对比展开时，下方岗位列表平滑下滑收起，外层盒子保持稳定
const panelOpen = computed(() => openKey.value === 'sources' || openKey.value === 'compare')

function detailKey(row: JobRow) {
  return `job:${row[0]}`
}

function toggleSources() {
  openKey.value = openKey.value === 'sources' ? null : 'sources'
}

function toggleCompare() {
  openKey.value = openKey.value === 'compare' ? null : 'compare'
}

function toggleJob(row: JobRow) {
  const key = detailKey(row)
  if (openKey.value === key) {
    openKey.value = null
    return
  }
  preferred.value = row[0]
  openKey.value = key
}

function closeDetail() {
  openKey.value = null
}

// 搜索结果打开对应岗位的详情
watch(
  pendingTarget,
  (target) => {
    if (!target || (target.theme !== 2 && target.theme !== 3)) return
    const entry = target.entry
    consumeTarget()
    if (!entry) return
    const match = entries.value.find((row) => row === entry)
    if (match) {
      preferred.value = match[0]
      openKey.value = detailKey(match)
    }
  },
  { immediate: true },
)
</script>

<template>
  <SectionTitle
    v-if="!data"
    title="这个方向暂未收录招聘资料"
    subtitle="找两份同类职位说明，对照每天的任务、常用工具和入门要求。"
  />
  <template v-else>
    <SectionTitle :title="heading">
      <template #accessory>
        <div class="wrap market-actions">
          <button
            type="button"
            class="action source-link"
            :aria-expanded="openKey === 'sources'"
            @click="toggleSources"
          >
            <AppIcon name="book" />{{ fresh ? '收录依据' : data.sample
            }}<AppIcon name="down" class="chev" />
          </button>
          <button
            type="button"
            class="action outline"
            :aria-expanded="openKey === 'compare'"
            @click="toggleCompare"
          >
            <AppIcon name="swap" />对比岗位<AppIcon name="down" class="chev" />
          </button>
        </div>
      </template>
    </SectionTitle>

    <!-- 行业依据与岗位对比在岗位列表上方展开 -->
    <InlineDetail v-if="openKey === 'sources'" label="收录依据" @close="closeDetail">
      <SourceRef v-for="key in sourceKeys" :key="key" :source-key="key" />
    </InlineDetail>
    <InlineDetail v-else-if="openKey === 'compare'" label="对比岗位" @close="closeDetail">
      <CompareRoles :preferred="preferred" />
    </InlineDetail>

    <!-- 展开收录依据 / 岗位对比时，岗位列表平滑下滑收起，外层内容盒子不被挤变形 -->
    <div
      class="jobs-fold"
      :class="{ 'is-folded': panelOpen }"
      :inert="panelOpen"
      :aria-hidden="panelOpen"
    >
      <div class="jobs-fold-inner">
        <div class="sample-jobs" :style="{ '--job-count': entries.length }">
          <template v-for="row in entries" :key="row[0]">
            <article class="sample-job">
              <div class="row between">
                <h3>{{ row[0] }}</h3>
                <small>{{ fresh ? row[6] : row[2] }}</small>
              </div>
              <p>{{ advanced ? row[4] : row[1] }}</p>
              <div class="row between">
                <button
                  type="button"
                  class="action link"
                  :aria-expanded="openKey === detailKey(row)"
                  :aria-label="`查看${row[0]}详情`"
                  @click="toggleJob(row)"
                >
                  看详情<AppIcon name="down" class="chev" />
                </button>
                <TargetButton :role-name="row[0]" />
              </div>
            </article>
            <!-- 岗位背景和依据仅在用户打开详情时显示 -->
            <InlineDetail v-if="openKey === detailKey(row)" :label="row[0]" @close="closeDetail">
              <h3>{{ row[0] }}</h3>
              <p v-if="fresh && reasons[row[0]]">{{ reasons[row[0]] }}</p>
              <p>
                <b>{{ row[2] }}　</b>{{ row[3] }}
              </p>
              <p>{{ advanced ? `日常工作 · ${row[1]}` : `动手试试 · ${row[4]}` }}</p>
              <small>{{ row[6] }}</small>
              <SourceRef :source-key="row[5]" />
            </InlineDetail>
          </template>
        </div>
      </div>
    </div>
  </template>
</template>
