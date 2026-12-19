<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import xiaoshanSvg from '@/xiaoshan/xiaoshan.svg'

const route = useRoute()
const router = useRouter()

// 来自上一步选择的角色（懂技术 tech / 纯小白 beginner）
const role = computed(() => (route.query.role === 'tech' ? 'tech' : 'beginner'))

// 兴趣方向（计算机相关专业 / 兴趣爱好，可多选）
const interestOptions = [
  { key: 'frontend', label: '前端开发' },
  { key: 'backend', label: '后端开发' },
  { key: 'mobile', label: '移动开发' },
  { key: 'ai', label: '算法 / AI' },
  { key: 'data', label: '数据科学' },
  { key: 'security', label: '网络安全' },
  { key: 'ops', label: '运维 / 云原生' },
  { key: 'pm', label: '产品经理' },
  { key: 'design', label: 'UI / UX 设计' },
  { key: 'embedded', label: '嵌入式 / 硬件' },
]
const selectedInterests = ref<string[]>([])
const customInterest = ref('')
const MAX_INTERESTS = 3
const isInterestsFull = computed(() => selectedInterests.value.length >= MAX_INTERESTS)

function toggleInterest(key: string) {
  const idx = selectedInterests.value.indexOf(key)
  if (idx >= 0) {
    selectedInterests.value.splice(idx, 1)
  } else if (!isInterestsFull.value) {
    selectedInterests.value.push(key)
  }
}

function addCustomInterest() {
  const v = customInterest.value.trim()
  if (!v || selectedInterests.value.includes(v) || isInterestsFull.value) return
  selectedInterests.value.push(v)
  customInterest.value = ''
}

function interestLabel(key: string) {
  return interestOptions.find((o) => o.key === key)?.label ?? key
}

// 最高学历（选填）
const educationOptions = ['大专', '本科', '硕士', '博士', '其他']
const selectedEducation = ref('')

// 当前状态（学位状态：在读 / 社会人 / 其他）
const degreeStatusOptions = [
  { key: 'student', label: '在读', desc: '在校学生，尚未毕业' },
  { key: 'working', label: '社会人', desc: '已毕业 / 在职' },
  { key: 'other', label: '其他', desc: '自由职业 / 转行等' },
]
const selectedDegree = ref('')

// 目标方向（选填）
const goal = ref('')

const canSubmit = computed(() => selectedInterests.value.length > 0 && selectedDegree.value !== '')

function goBack() {
  router.push('/onboarding/role')
}

// TODO(接口) 保存补充信息，按角色进入对应入口
function handleSubmit() {
  if (!canSubmit.value) return
  if (role.value === 'tech') {
    router.push('/app/learning')
  } else {
    router.push('/app/career/explore')
  }
}
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden bg-stone-50 text-stone-800 antialiased">
    <!-- 补充信息 -->
    <section class="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-stone-50"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      ></div>

      <div class="relative w-full max-w-2xl px-6 py-6">
        <div class="text-center">
          <span
            class="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700"
          >
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
            补充信息
          </span>

          <!-- 「小山」角色 + 气泡（标题左侧） -->
          <div class="mt-3 flex items-center justify-center gap-3 sm:gap-4">
            <div class="xiaoshan-float flex shrink-0 flex-col items-center">
              <div
                class="bubble relative rounded-2xl border border-emerald-200/70 bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-xl"
              >
                <span class="text-sm font-semibold text-emerald-700">再问一点点~</span>
                <span
                  class="bubble-tail absolute -bottom-[6px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-emerald-200/70 bg-white"
                ></span>
              </div>
              <img :src="xiaoshanSvg" alt="小山 AI 助手" class="h-20 w-20 sm:h-24 sm:w-24" />
            </div>
            <h1
              class="animate-fade-up text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl"
              style="animation-delay: 100ms"
            >
              再了解你一点
            </h1>
          </div>
          <p
            class="animate-fade-up mx-auto mt-2 max-w-xl text-stone-600"
            style="animation-delay: 200ms"
          >
            告诉我们你的专业方向与当前状态，让推荐内容更贴合你。
          </p>
        </div>

        <form
          class="animate-fade-up mt-6 rounded-3xl border border-white/60 bg-white/60 p-5 shadow-sm backdrop-blur-xl sm:p-7"
          style="animation-delay: 300ms"
          @submit.prevent="handleSubmit"
        >
          <!-- 兴趣方向 -->
          <div>
            <label
              class="mb-2 flex items-center justify-between text-sm font-medium text-stone-700"
            >
              <span>
                感兴趣的计算机方向 / 专业
                <span class="ml-1 text-xs font-normal text-stone-400">可多选</span>
              </span>
              <span
                class="text-xs font-normal"
                :class="isInterestsFull ? 'text-emerald-600' : 'text-stone-400'"
              >
                {{ selectedInterests.length }}/{{ MAX_INTERESTS }}
              </span>
            </label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="opt in interestOptions"
                :key="opt.key"
                type="button"
                :disabled="!selectedInterests.includes(opt.key) && isInterestsFull"
                @click="toggleInterest(opt.key)"
                :class="[
                  'rounded-full border px-3.5 py-2 text-sm transition-all duration-200',
                  selectedInterests.includes(opt.key)
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : isInterestsFull
                      ? 'cursor-not-allowed border-stone-200 bg-white/50 text-stone-300'
                      : 'border-stone-200 bg-white/80 text-stone-700 hover:border-emerald-300 hover:bg-emerald-50',
                ]"
              >
                {{ opt.label }}
              </button>
            </div>
            <div class="mt-3 flex gap-2">
              <input
                v-model="customInterest"
                type="text"
                :disabled="isInterestsFull"
                :placeholder="isInterestsFull ? '最多选择 3 个方向' : '其他方向，可自定义输入'"
                @keydown.enter.prevent="addCustomInterest"
                class="w-full flex-1 rounded-xl border border-stone-200 bg-white/80 px-4 py-2.5 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
              />
              <button
                type="button"
                :disabled="isInterestsFull"
                @click="addCustomInterest"
                class="h-10 shrink-0 rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                添加
              </button>
            </div>
            <div v-if="selectedInterests.length > 0" class="mt-3 flex flex-wrap items-center gap-2">
              <span
                v-for="item in selectedInterests"
                :key="item"
                class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
              >
                {{ interestLabel(item) }}
                <button
                  type="button"
                  aria-label="移除"
                  @click="toggleInterest(item)"
                  class="ml-0.5 rounded-full text-emerald-500 transition hover:text-emerald-700"
                >
                  <svg
                    class="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            </div>
          </div>

          <!-- 最高学历 -->
          <div class="mt-5">
            <label class="mb-2 block text-sm font-medium text-stone-700">
              最高学历
              <span class="ml-1 text-xs font-normal text-stone-400">选填</span>
            </label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="opt in educationOptions"
                :key="opt"
                type="button"
                @click="selectedEducation = selectedEducation === opt ? '' : opt"
                :class="[
                  'rounded-xl border px-4 py-2 text-sm transition-all duration-200',
                  selectedEducation === opt
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : 'border-stone-200 bg-white/80 text-stone-700 hover:border-emerald-300 hover:bg-emerald-50',
                ]"
              >
                {{ opt }}
              </button>
            </div>
          </div>

          <!-- 当前状态 -->
          <div class="mt-5">
            <label class="mb-2 block text-sm font-medium text-stone-700">
              当前状态
              <span class="ml-1 text-xs font-normal text-stone-400">在读 / 社会人等</span>
            </label>
            <div class="grid gap-3 sm:grid-cols-3">
              <button
                v-for="opt in degreeStatusOptions"
                :key="opt.key"
                type="button"
                @click="selectedDegree = opt.key"
                :class="[
                  'rounded-2xl border p-4 text-left transition-all duration-200',
                  selectedDegree === opt.key
                    ? 'border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20'
                    : 'border-white/60 bg-white/60 hover:border-emerald-200 hover:bg-white',
                ]"
              >
                <span class="block text-sm font-semibold text-stone-900">{{ opt.label }}</span>
                <span class="mt-1 block text-xs text-stone-500">{{ opt.desc }}</span>
              </button>
            </div>
          </div>

          <!-- 目标方向 -->
          <div class="mt-5">
            <label for="goal" class="mb-2 block text-sm font-medium text-stone-700">
              目标方向
              <span class="ml-1 text-xs font-normal text-stone-400">选填</span>
            </label>
            <input
              id="goal"
              v-model="goal"
              type="text"
              placeholder="例如：想转行前端开发、冲刺大厂算法岗"
              class="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <!-- 操作 -->
          <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              @click="goBack"
              class="w-full rounded-xl border border-stone-200 bg-white/80 px-6 py-3 text-base font-medium text-stone-700 transition hover:bg-stone-100 sm:w-auto"
            >
              上一步
            </button>
            <button
              type="submit"
              :disabled="!canSubmit"
              class="w-full rounded-xl bg-stone-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:shadow-sm sm:w-auto sm:px-10"
            >
              完成，进入应用
            </button>
          </div>
          <p class="mt-3 text-center text-xs text-stone-400">
            至少选择一个兴趣方向与当前状态即可继续。
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-up {
  animation: fade-up 0.6s ease-out both;
}

/* 小山角色：整体轻微浮动 */
.xiaoshan-float {
  animation: xiaoshan-bob 3.2s ease-in-out infinite;
}

@keyframes xiaoshan-bob {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-6px);
  }
}

/* 气泡：弹性出现 + 轻微摆动 */
.bubble {
  animation:
    bubble-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both,
    bubble-sway 3.2s ease-in-out 0.8s infinite;
  transform-origin: bottom center;
}

@keyframes bubble-pop {
  from {
    opacity: 0;
    transform: scale(0.6) translateY(8px);
  }

  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes bubble-sway {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  50% {
    transform: translateY(-2px) rotate(-1.5deg);
  }
}
</style>
