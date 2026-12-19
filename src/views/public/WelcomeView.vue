<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Typed from 'typed.js'

// 推荐资源（无需登录即可查看的公开内容，链接暂为占位，待接入实际地址）
const recommendOpen = ref(false)
const recommendItems = [
  { title: '码仓', desc: '把精简化代码放在这里，随时复习巩固记忆' },
  { title: '个人博客', desc: '程序员日常，记录开发心得与生活' },
  { title: 'VibeLearning软件', desc: '对话式学习工具，边聊边学' },
  { title: '浏览器JD解析插件', desc: '在招聘网页一键提取岗位要点' },
]

// 顶部导航 tab（公开内容，无需登录即可查看，链接暂为占位）
const navTabs = [
  { title: '岗位趋势报告', href: '#' },
  { title: '简历模板', href: '#' },
  { title: '学习资源', href: '#' },
  { title: '面经分享', href: '#' },
]

// 产品核心价值（引导页：说明产品价值）
const features = [
  {
    title: '全过程陪伴',
    desc: '从认识行业到模拟面试，全程有导师与面试官陪伴，帮你少走弯路。',
    icon: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99',
  },
  {
    title: '人岗匹配',
    desc: '基于职业画像与岗位 / JD 分析，推荐适合你的新兴岗位，并标注技能差距。',
    icon: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75',
  },
  {
    title: '学习闭环',
    desc: '概念学习 → 练习测评 → 错因补学 → 再测，阶段掌握度达标才解锁下一步。',
    icon: 'M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5',
  },
  {
    title: '实战演练',
    desc: '项目推荐、项目面试、简历打磨与正式模拟面试，把能力练到能上场。',
    icon: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
  },
]

// 核心旅程（渐进式：认识行业 → 制定目标 → 学习 → 项目 → 面试 → 简历）
const journeySteps = [
  { step: '01', title: '认识行业', desc: '了解行业概念与岗位生态' },
  { step: '02', title: '制定目标', desc: '形成职业画像，推荐新兴岗位' },
  { step: '03', title: '学习技能', desc: '课程与测评循环，直至掌握' },
  { step: '04', title: '实战项目', desc: '按目标岗位推荐并完成项目' },
  { step: '05', title: '模拟面试', desc: '项目面试与正式面试模拟' },
  { step: '06', title: '打磨简历', desc: '对照 JD 优化简历与表达' },
]

// 打字机动画：辅助你找到目标工作
const typedTarget = ref<HTMLElement | null>(null)
let typed: Typed | null = null

// 卡片进入视口时逐个浮动显示
const observer = ref<IntersectionObserver | null>(null)

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
    return
  }
  observer.value = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.value?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.15 },
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.value?.observe(el))
})

onMounted(() => {
  if (!typedTarget.value) return
  typed = new Typed(typedTarget.value, {
    strings: ['辅助你找到目标工作'],
    typeSpeed: 320,
    backSpeed: 130,
    backDelay: 1500,
    startDelay: 400,
    loop: true,
    showCursor: false,
    autoInsertCss: false,
  })
})

onBeforeUnmount(() => {
  observer.value?.disconnect()
  typed?.destroy()
})
</script>

<template>
  <div class="hide-scrollbar h-screen overflow-y-auto bg-stone-50 text-stone-800 antialiased">
    <!-- 顶部导航（毛玻璃） -->
    <header class="sticky top-0 z-20 border-b border-stone-200/60 bg-white/60 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-6xl items-center px-6 py-4">
        <div class="flex flex-1 items-center">
          <RouterLink to="/" class="group flex items-center gap-2">
            <img
              src="/pathpivot.svg"
              alt="景枢知途"
              class="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span class="text-lg font-bold tracking-tight text-stone-900">景枢知途</span>
          </RouterLink>
        </div>

        <div class="hidden items-center gap-1 lg:flex">
          <RouterLink
            to="/"
            class="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
          >
            首页
          </RouterLink>
          <a
            v-for="tab in navTabs"
            :key="tab.title"
            :href="tab.href"
            class="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
          >
            {{ tab.title }}
          </a>
          <div
            class="relative"
            @mouseenter="recommendOpen = true"
            @mouseleave="recommendOpen = false"
          >
            <span
              class="flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
            >
              推荐
              <svg
                class="h-3.5 w-3.5 transition-transform"
                :class="recommendOpen ? 'rotate-180' : ''"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </span>
            <Transition name="dropdown">
              <div
                v-if="recommendOpen"
                class="absolute left-1/2 top-full z-20 -translate-x-1/2 pt-2"
              >
                <div class="w-[26rem] rounded-2xl border border-stone-200 bg-white p-3 shadow-lg">
                  <div class="grid grid-cols-2 gap-2">
                    <a
                      v-for="item in recommendItems"
                      :key="item.title"
                      href="#"
                      class="rounded-xl p-3 transition hover:bg-stone-100"
                    >
                      <p class="text-sm font-semibold text-stone-900">{{ item.title }}</p>
                      <p class="mt-1 text-xs leading-relaxed text-stone-500">{{ item.desc }}</p>
                    </a>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <div class="flex flex-1 items-center justify-end">
          <RouterLink
            to="/miniprogram"
            class="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900"
          >
            微信小程序
          </RouterLink>
        </div>
      </nav>
    </header>

    <!-- Hero：产品价值与主张 -->
    <section class="relative overflow-hidden">
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-stone-50"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-4xl px-6 pb-24 pt-20 sm:pt-24">
        <div
          class="rounded-3xl border border-white/60 bg-white/50 p-8 text-center shadow-sm backdrop-blur-xl sm:p-12"
        >
          <span
            class="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700"
          >
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
            景枢知途 · 职业成长陪伴
          </span>
          <h1
            class="animate-fade-up mt-6 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
            style="animation-delay: 100ms"
          >
            全过程陪伴，
            <span ref="typedTarget" class="text-emerald-600"></span>
          </h1>
          <p
            class="animate-fade-up mx-auto mt-6 max-w-2xl text-lg text-stone-600"
            style="animation-delay: 200ms"
          >
            面向求职者、计算机大学生与技术小白，从认识行业、学习技能、完成项目到<span
              class="whitespace-nowrap"
              >模拟面试</span
            >，景枢知途陪你走好每一步。
          </p>
          <div
            class="animate-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style="animation-delay: 300ms"
          >
            <RouterLink
              to="/registry"
              class="w-full rounded-xl bg-stone-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-lg sm:w-auto"
            >
              开始我的旅程
            </RouterLink>
            <RouterLink
              to="/login"
              class="w-full rounded-xl border border-stone-300/70 bg-white/70 px-6 py-3 text-base font-semibold text-stone-700 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md sm:w-auto"
            >
              我已经有账号
            </RouterLink>
          </div>
          <p class="animate-fade-up mt-6 text-sm text-stone-400" style="animation-delay: 400ms">
            不收集敏感信息，人脸核验仅在你明确授权后启用
          </p>
        </div>
      </div>
    </section>

    <!-- 核心价值（毛玻璃卡片） -->
    <section class="relative overflow-hidden bg-white">
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,0.06)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      ></div>

      <div class="relative mx-auto max-w-6xl px-6 py-24">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-stone-900">为什么选择景枢知途</h2>
          <p class="mt-4 text-stone-600">
            不止是课程，而是围绕你的目标岗位，串起<span class="font-semibold text-emerald-600"
              >「学习 - 项目 - 面试 - 简历」</span
            >的完整闭环。
          </p>
          <p class="mt-3 text-stone-600">
            系统<span class="font-semibold text-emerald-600"
              >自动抓取最新 JD 数据、持续分析岗位与技能趋势</span
            >，让你的目标始终与时俱进。
          </p>
        </div>

        <div class="mt-14 grid gap-6 md:grid-cols-2">
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="group reveal rounded-2xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:bg-white/80 hover:shadow-lg"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <span
              class="flex h-11 w-11 items-center justify-center rounded-xl bg-stone-900/5 text-stone-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-emerald-50 group-hover:text-emerald-600"
            >
              <svg
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" :d="feature.icon" />
              </svg>
            </span>
            <h3
              class="mt-4 text-lg font-semibold text-stone-900 transition-colors duration-300 group-hover:text-emerald-700"
            >
              {{ feature.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-stone-600">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 核心旅程（渐进式） -->
    <section class="bg-stone-50">
      <div class="mx-auto max-w-6xl px-6 py-24">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-stone-900">你的成长旅程</h2>
          <p class="mt-4 text-stone-600">渐进式地，从了解行业一步步走到拿到心仪岗位。</p>
        </div>

        <ol class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li
            v-for="(item, index) in journeySteps"
            :key="item.step"
            class="group reveal rounded-2xl border border-stone-200/70 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-md"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <span class="text-sm font-bold text-emerald-600">{{ item.step }}</span>
            <h3 class="mt-2 text-base font-semibold text-stone-900">{{ item.title }}</h3>
            <p class="mt-1 text-sm text-stone-500">{{ item.desc }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- 平台边界 -->
    <section class="bg-white">
      <div class="mx-auto max-w-6xl px-6 py-24">
        <div class="rounded-3xl bg-stone-900 px-8 py-12 text-center sm:px-16">
          <h2 class="text-2xl font-bold text-white">明确的产品边界</h2>
          <p class="mx-auto mt-4 max-w-2xl text-stone-300">
            景枢知途
            提供学习、岗位与公司分析、项目辅导和模拟面试，帮你做好充分准备；但不代替你投递简历、联系企业或执行其他实际求职操作。
          </p>
        </div>
      </div>
    </section>

    <!-- 底部 -->
    <footer class="border-t border-stone-200 bg-white">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-stone-400 sm:flex-row"
      >
        <span class="font-medium text-stone-600">景枢知途</span>
        <span>© 2026 景枢知途 — 你的职业成长伙伴</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
@keyframes float-up {
  from {
    opacity: 0;
    transform: translateY(24px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

.reveal {
  opacity: 0;
}

.reveal.is-visible {
  animation: float-up 0.6s ease-out both;
}

.animate-fade-up {
  animation: fade-up 0.6s ease-out both;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
}

.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
