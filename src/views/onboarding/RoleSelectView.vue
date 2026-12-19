<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import xiaoshanSvg from '@/xiaoshan/xiaoshan.svg'

const router = useRouter()

// 角色选项（选择盒子角色：纯小白 / 懂技术）
const roles = [
  {
    key: 'beginner',
    title: '纯小白',
    desc: '没有编程基础，想从零开始入门，一步步建立自己的技能体系。',
    icon: 'M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5',
  },
  {
    key: 'tech',
    title: '懂技术',
    desc: '有编程基础，想围绕目标岗位补齐技能，提升求职竞争力。',
    icon: 'M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5',
  },
]

// TODO(接口) 保存角色选择结果，进入补充信息页
function selectRole(key: string) {
  router.push(`/onboarding/profile?role=${key}`)
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-stone-50 text-stone-800 antialiased">
    <!-- 顶部导航 -->
    <header class="sticky top-0 z-20 border-b border-stone-200/60 bg-white/60 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="group flex items-center gap-2">
          <img
            src="/pathpivot.svg"
            alt="景枢知途"
            class="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span class="text-lg font-bold tracking-tight text-stone-900">景枢知途</span>
        </RouterLink>
        <RouterLink
          to="/"
          class="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
        >
          返回首页
        </RouterLink>
      </nav>
    </header>

    <!-- 选择角色 -->
    <section class="relative flex flex-1 items-center justify-center overflow-hidden">
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-stone-50"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      ></div>

      <div class="relative w-full max-w-2xl px-6 py-10">
        <div class="text-center">
          <span
            class="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700"
          >
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
            选择角色
          </span>

          <!-- 「小山」角色 + 气泡（标题左侧） -->
          <div class="mt-4 flex items-center justify-center gap-3 sm:gap-4">
            <div class="xiaoshan-float flex shrink-0 flex-col items-center">
              <div
                class="bubble relative rounded-2xl border border-emerald-200/70 bg-white/90 px-3 py-1.5 shadow-md backdrop-blur-xl"
              >
                <span class="text-sm font-semibold text-emerald-700">Hi~</span>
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
              先了解一下你
            </h1>
          </div>
          <p
            class="animate-fade-up mx-auto mt-3 max-w-xl text-stone-600"
            style="animation-delay: 200ms"
          >
            选择最符合你的角色，我们会据此定制你的学习路径与推荐内容。
          </p>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2">
          <button
            v-for="(role, index) in roles"
            :key="role.key"
            type="button"
            @click="selectRole(role.key)"
            class="animate-fade-up group rounded-3xl border border-white/60 bg-white/60 p-8 text-left shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-lg"
            :style="{ animationDelay: `${300 + index * 100}ms` }"
          >
            <span
              class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white"
            >
              <svg
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" :d="role.icon" />
              </svg>
            </span>
            <h2 class="mt-5 text-xl font-semibold text-stone-900">{{ role.title }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-stone-600">{{ role.desc }}</p>
            <span
              class="mt-6 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 transition-all duration-300 group-hover:gap-2"
            >
              选这个
              <svg
                class="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12l-7.5 7.5" />
              </svg>
            </span>
          </button>
        </div>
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
