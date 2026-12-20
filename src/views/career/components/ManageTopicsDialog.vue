<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import AppDialog from './AppDialog.vue'
import AppIcon from './AppIcon.vue'
import {
  LIMIT,
  groups,
  matches,
  names,
  normalize,
  useCareerExplore,
} from '../composables/useExploreStore'
import type { SearchRow } from '../types'

const props = defineProps<{ open: boolean; search: boolean; initialQuery?: string }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const { chosen, topicName, applyTopics, resolveProfile } = useCareerExplore()

const groupLabels = ['行业与专业', '兴趣爱好']
const draft = ref<string[]>([])
const query = ref('')
const hint = ref('')
const input = ref<HTMLInputElement | null>(null)

const trimmed = computed(() => query.value.trim())
const hasQuery = computed(() => trimmed.value.length > 0)
const results = computed<SearchRow[]>(() => (hasQuery.value ? matches(trimmed.value) : []))
const sourceNote = computed(() => {
  if (!hasQuery.value) return ''
  const source = resolveProfile(trimmed.value).source
  // 未匹配的主题明确说明使用的是通用提纲
  return source ? `添加后参考「${source}」的案例。` : '暂无专属案例，添加后可使用通用调研提纲。'
})

watch(
  () => props.open,
  (open) => {
    if (!open) return
    draft.value = [...chosen.value]
    query.value = props.initialQuery ?? ''
    hint.value = ''
    if (props.search) nextTick(() => input.value?.focus())
  },
  { immediate: true },
)

// 归一化判断避免英文大小写和多余空格占用两个名额
function addName(name: string) {
  if (draft.value.some((item) => normalize(name) === normalize(item))) return true
  if (draft.value.length >= LIMIT) {
    hint.value = '已选满 3 个方向，请先移除一个再添加。'
    return false
  }
  draft.value = [...draft.value, names.find((item) => normalize(name) === normalize(item)) ?? name]
  return true
}

// 只移除草稿内的单个方向
function remove(name: string) {
  draft.value = draft.value.filter((item) => item !== name)
  hint.value = ''
}

function toggleCatalog(name: string) {
  if (draft.value.includes(name)) {
    remove(name)
    return
  }
  if (addName(name)) hint.value = ''
}

function clearAll() {
  draft.value = []
  hint.value = ''
}

// 添加动作保留原始输入，便于继续选择其它兴趣
function submit() {
  const value = trimmed.value
  if (!value || !addName(value)) return
  query.value = ''
  hint.value = ''
  nextTick(() => input.value?.focus())
}

function close() {
  emit('update:open', false)
}

function confirm() {
  const value = trimmed.value
  if (value && !addName(value)) return
  if (!draft.value.length) return
  const focus = value
    ? draft.value.find((name) => normalize(name) === normalize(value))
    : [...draft.value].reverse().find((name) => !chosen.value.includes(name))
  const target = focus ?? (draft.value.includes(topicName.value) ? topicName.value : draft.value[0])
  applyTopics(draft.value, target ?? '', undefined)
  query.value = ''
  close()
}

function applySearch(result: SearchRow) {
  if (!addName(result.name)) return
  const selected =
    draft.value.find((name) => normalize(name) === normalize(result.name)) ?? result.name
  applyTopics(draft.value, selected, result)
  query.value = ''
  close()
}
</script>

<template>
  <AppDialog
    :open="open"
    :title="search ? '搜索探索指南' : '调整探索方向'"
    explain="从行业、专业或兴趣中选择 1–3 个方向，也可以自己输入。"
    @update:open="emit('update:open', $event)"
  >
    <!-- 弹窗表单处理手动添加和回车操作 -->
    <form @submit.prevent="submit">
      <div class="row">
        <input
          ref="input"
          v-model="query"
          maxlength="32"
          :placeholder="search ? '搜索方向、岗位、技能或概念' : '输入其他方向，如游戏开发、摄影'"
          :aria-label="search ? '搜索方向、岗位、技能或概念' : '输入其他方向，如游戏开发、摄影'"
          @input="hint = ''"
        />
        <button type="submit" class="action outline" :disabled="!hasQuery">
          <AppIcon name="plus" />添加
        </button>
      </div>
      <!-- 搜索结果能定位到知识点、技能或岗位 -->
      <div v-if="hasQuery" id="suggestions">
        <template v-if="search">
          <button
            v-for="(result, index) in results"
            :key="`${result.name}-${index}`"
            type="button"
            class="row"
            @click="applySearch(result)"
          >
            <b>{{ result.label }}</b>
            <small>{{ result.name === result.label ? '打开指南' : result.name }}</small>
            <AppIcon name="right" />
          </button>
        </template>
        <p class="muted">{{ sourceNote }}</p>
      </div>
      <div v-else class="catalog">
        <!-- 支持在不同组内增减，勾选和底部标签始终一致 -->
        <template v-for="(items, index) in groups" :key="index">
          <h4>{{ groupLabels[index] ?? '' }}</h4>
          <div class="wrap">
            <button
              v-for="name in items"
              :key="name"
              type="button"
              class="term action"
              :aria-pressed="draft.includes(name)"
              @click="toggleCatalog(name)"
            >
              <AppIcon v-if="draft.includes(name)" name="check" />{{ name }}
            </button>
          </div>
        </template>
      </div>
      <div id="picked" class="wrap">
        <button
          v-for="name in draft"
          :key="name"
          type="button"
          class="row"
          :aria-label="`移除${name}`"
          @click="remove(name)"
        >
          <span>{{ name }}</span><AppIcon name="close" />
        </button>
      </div>
      <div v-if="hint" id="formNote" role="status">{{ hint }}</div>
      <!-- 弹层底部显示已选数量和提交入口 -->
      <div class="row between confirm">
        <span class="muted">已选 {{ draft.length }} / {{ LIMIT }}</span>
        <div class="wrap">
          <button type="button" class="link" :disabled="!draft.length" @click="clearAll">
            清空
          </button>
          <button
            type="button"
            class="action primary"
            :disabled="!draft.length && !hasQuery"
            @click="confirm"
          >
            查看指南
          </button>
        </div>
      </div>
    </form>
  </AppDialog>
</template>
