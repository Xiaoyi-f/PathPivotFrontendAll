<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import AppDialog from './AppDialog.vue'
import AppIcon from './AppIcon.vue'
import {
  candidateRoles,
  goalRows,
  incomeText,
  tasksFor,
  useCareerExplore,
} from '../composables/useExploreStore'
import { employers } from '../data/library'

const { profile, path, topicName, toggleLike, resetGoal, savePath, setTarget } = useCareerExplore()

const list = computed(() => tasksFor(profile.value))
const roleNames = computed(() => [...candidateRoles(profile.value, path.value).keys()])
// 不同领域的公司类型只作为偏好，不代表实际在招
const kinds = computed(
  () => employers[profile.value.source ?? ''] ?? ['企业', '公共机构', '社会组织'],
)

const limited = ref(false)
const confirmOpen = ref(false)
const lowInput = ref<HTMLInputElement | null>(null)
const highInput = ref<HTMLInputElement | null>(null)

// 四个小盒子里的标签压缩到四个字以内，完整含义放在 title 与 aria-label 上
const SHORT_LABELS: Record<string, string> = {
  前端开发工程师: '界面顺手',
  后端开发工程师: '消息必达',
  'AI 应用工程师': 'AI翻译',
  云网智能运维员: '网络排障',
  嵌入式工程师: '设备省电',
  产品经理: '用户需求',
  导诊员: '导诊指引',
  医疗信息工程师: '信息维护',
  医疗产品经理: '产品设计',
  课程设计师: '课程设计',
  教师: '课堂讲授',
  教育产品经理: '教育产品',
  经营分析师: '经营分析',
  管理会计: '成本核算',
  市场运营: '活动运营',
  编导: '编导策划',
  摄影师: '取景拍摄',
  剪辑师: '剪辑叙事',
  游戏策划: '关卡策划',
  交互设计师: '交互设计',
  客户端工程师: '客户端',
  修图师: '后期修图',
  图片编辑: '选片编辑',
  内容编辑: '编辑校对',
  文案策划: '文案策划',
  编剧: '剧本创作',
  体育数据分析师: '数据分析',
  赛事运营: '赛事执行',
  体育编辑: '赛事编辑',
  社工: '社区走访',
  志愿者协调员: '志愿协调',
  公益项目专员: '项目管理',
  自然教育导师: '自然导赏',
  公园讲解员: '现场讲解',
  户外活动策划: '路线策划',
  先摸清行业: '摸清行业',
}

const preferences = computed(() =>
  list.value.map((row, index) => {
    const role = row[3]
    const title = row[1]
    return {
      index,
      title,
      short: SHORT_LABELS[role] ?? SHORT_LABELS[title] ?? (role || title).slice(0, 4),
      description: row[2],
      chosen: path.value.likes.includes(index),
    }
  }),
)

// 任务选择只给出建议，不覆盖已填职位
const recommendations = computed(() => {
  if (!path.value.likes.length || !profile.value.source) return []
  const names = path.value.likes.map((index) => list.value[index]?.[3] ?? '').filter(Boolean)
  return [...new Set(names)]
})
const taskHint = computed(() => path.value.likes.length > 0 && !profile.value.source)

function pickPreference(index: number) {
  limited.value = toggleLike(index) === 'limited'
}

// 字段变更后立即保存，切换方向不会互相覆盖
function fieldModel(key: 'role' | 'kind' | 'company' | 'city' | 'low' | 'high') {
  return computed({
    get: () => path.value[key],
    set: (value: string) => {
      path.value[key] = value
      savePath()
    },
  })
}

const roleText = fieldModel('role')
const kindValue = fieldModel('kind')
const companyText = fieldModel('company')
const cityText = fieldModel('city')
const lowText = fieldModel('low')
const highText = fieldModel('high')

function fieldInvalid(value: string) {
  if (value === '') return false
  const number = Number(value)
  return !Number.isSafeInteger(number) || number < 1
}

// 允许只填一端，不把未填写的工资当作零
const salaryError = computed(() => {
  if (fieldInvalid(path.value.low) || fieldInvalid(path.value.high)) return '期望月薪请填写正整数。'
  if (path.value.low && path.value.high && Number(path.value.low) > Number(path.value.high)) {
    return '期望上限不能低于下限。'
  }
  return ''
})
const incomeNote = computed(
  () =>
    salaryError.value ||
    (path.value.low || path.value.high ? `个人期望 · ${incomeText(path.value)}` : ''),
)
const practiceText = computed(() =>
  path.value.role.trim() ? `试试看 · ${goalRows(profile.value, path.value)[4]?.[1] ?? ''}` : '',
)

// 下载仅由用户触发，避免将公司信息传到远程
function exportGoal() {
  if (salaryError.value) {
    const node = fieldInvalid(path.value.low) ? lowInput.value : highInput.value
    node?.focus()
    return
  }
  const lines = [`${topicName.value} · 我的职业目标`, '']
  for (const [key, value] of goalRows(profile.value, path.value)) lines.push(`${key}　${value}`)
  const file = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = '职业探索目标.txt'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1500)
}

function confirmReset() {
  resetGoal()
  limited.value = false
  confirmOpen.value = false
  nextTick(() => {
    document
      .querySelector<HTMLElement>('.career-explore .goals .preference')
      ?.focus({ preventScroll: true })
  })
}

// 点击岗位建议即可填写目标职位
function applyRole(name: string) {
  setTarget(name)
}
</script>

<template>
  <section class="panel goals">
    <div class="row between goal-top">
      <h2 class="row"><AppIcon name="compass" />我的职业目标</h2>
    </div>
    <div class="row interest-prompt">
      <b>感兴趣的事</b><span>可选 2 项</span>
      <em v-if="limited" class="interest-warn">最多选两项，先取消一项再换。</em>
    </div>
    <!-- 固定四个小盒子，文案由内容侧生成；过长时盒子内部横向滚动 -->
    <div class="interest-list">
      <button
        v-for="item in preferences"
        :key="item.index"
        type="button"
        class="preference row"
        :title="item.description"
        :aria-label="item.title"
        :aria-pressed="item.chosen"
        @click="pickPreference(item.index)"
      >
        <span class="pref-label">{{ item.short }}</span>
        <span v-if="item.chosen" class="pick-tick"><AppIcon name="check" /></span>
      </button>
    </div>
    <!-- 推荐职位行始终占位，勾选兴趣时下方输入框不被顶动 -->
    <div class="chosen-roles" role="status">
      <template v-if="recommendations.length">
        <span class="chosen-label">推荐职位</span>
        <button
          v-for="name in recommendations"
          :key="name"
          type="button"
          class="action word"
          :aria-pressed="path.role.trim() === name"
          @click="applyRole(name)"
        >
          {{ name }}
        </button>
      </template>
      <span v-else-if="taskHint">可根据这些任务查找职位，填入下方目标。</span>
    </div>

    <!-- 输入框允许使用建议列表之外的名称 -->
    <div class="goal-inputs">
      <label class="goal-input">
        <span>目标职位</span>
        <input
          v-model="roleText"
          name="role"
          maxlength="50"
          autocomplete="off"
          placeholder="选择或输入职位"
          list="jobOptions"
        />
        <datalist id="jobOptions">
          <option v-for="name in roleNames" :key="name" :value="name" />
        </datalist>
      </label>
      <label class="goal-input">
        <span>公司类型</span>
        <select v-model="kindValue" name="kind">
          <option value="">不限类型</option>
          <option v-for="value in kinds" :key="value" :value="value">{{ value }}</option>
        </select>
      </label>
      <label class="goal-input">
        <span>目标公司</span>
        <input
          v-model="companyText"
          name="company"
          maxlength="50"
          autocomplete="off"
          placeholder="公司或机构名称"
        />
      </label>
      <label class="goal-input">
        <span>意向城市</span>
        <input
          v-model="cityText"
          name="city"
          maxlength="50"
          autocomplete="off"
          placeholder="输入城市"
        />
      </label>
      <div class="salary goal-input">
        <span>期望月薪（税前 / 元）</span>
        <div class="row">
          <label class="goal-input">
            <span>期望下限</span>
            <input
              ref="lowInput"
              v-model="lowText"
              name="low"
              type="number"
              min="1"
              step="1"
              inputmode="numeric"
              placeholder="最低"
            />
          </label>
          <span>至</span>
          <label class="goal-input">
            <span>期望上限</span>
            <input
              ref="highInput"
              v-model="highText"
              name="high"
              type="number"
              min="1"
              step="1"
              inputmode="numeric"
              placeholder="最高"
            />
          </label>
        </div>
      </div>
    </div>
    <p class="income-note" :class="{ invalid: Boolean(salaryError) }" role="status">
      {{ incomeNote }}
    </p>
    <p v-if="practiceText" class="role-practice">{{ practiceText }}</p>
    <div class="row between goal-foot">
      <span class="goal-hint">目标只保存在本机，可随时导出</span>
      <div class="row goal-actions">
        <button type="button" class="link reset-goal" @click="confirmOpen = true">清空</button>
        <button type="button" class="action outline" @click="exportGoal">
          <AppIcon name="file" />导出清单
        </button>
      </div>
    </div>
  </section>

  <AppDialog
    v-model:open="confirmOpen"
    title="清空目标？"
    explain="只清空当前方向的兴趣和职业目标，保留学习记录。"
  >
    <div class="dialog-actions">
      <button type="button" class="action outline" @click="confirmOpen = false">取消</button>
      <button type="button" class="action primary" @click="confirmReset">确认清空</button>
    </div>
  </AppDialog>
</template>
