<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

// 小程序核心能力（占位文案，待接入真实信息）
const features = [
  { title: '碎片化学习', desc: '通勤路上也能学完一节课程，进度与 Web 端同步。' },
  { title: '岗位随时看', desc: '热门岗位与技能趋势，打开即看。' },
  { title: '模拟面试随身练', desc: '语音对答，随时随地进行面试练习。' },
  { title: '简历随身改', desc: '基于目标岗位的建议，移动端也能改简历。' },
]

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

onBeforeUnmount(() => {
  observer.value?.disconnect()
})
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-stone-800 antialiased">
    <!-- 顶部导航 -->
    <header class="sticky top-0 z-20 border-b border-stone-200/60 bg-white/60 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="group flex items-center gap-2">
          <img src="/pathpivot.svg" alt="景枢知途"
            class="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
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

    <!-- 主标题 -->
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
            微信小程序
          </span>
          <h1 class="animate-fade-up mt-6 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl"
            style="animation-delay: 100ms">
            随时随地，继续你的
            <span class="text-emerald-600">职业成长</span>
          </h1>
          <p class="animate-fade-up mx-auto mt-6 max-w-2xl text-lg text-stone-600" style="animation-delay: 200ms">
            景枢知途微信小程序，把学习、岗位、模拟面试装进口袋，无需下载 App，<span class="whitespace-nowrap">微信内即开即用</span>。
          </p>
        </div>
      </div>
    </section>

    <!-- 核心能力 -->
    <section class="bg-white">
      <div class="mx-auto max-w-5xl px-6 py-20">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-stone-900">小程序能做什么</h2>
          <p class="mt-4 text-stone-600">与 Web 端互补，把最常用的几件事放进微信里。</p>
        </div>

        <div class="mt-12 grid gap-6 sm:grid-cols-2">
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="group reveal rounded-2xl border border-stone-200 bg-stone-50 p-6 transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <h3
              class="text-lg font-semibold text-stone-900 transition-colors duration-300 group-hover:text-emerald-700"
            >
              {{ feature.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-stone-600">{{ feature.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 如何进入 -->
    <section class="bg-stone-50">
      <div class="mx-auto max-w-5xl px-6 py-20">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-3xl font-bold tracking-tight text-stone-900">如何进入</h2>
          <p class="mt-4 text-stone-600">两种方式，几秒钟就能开始。</p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-2">
          <div
            class="reveal rounded-2xl border border-stone-200 bg-white p-6 text-center transition-all duration-300 hover:border-emerald-200 hover:shadow-md"
            style="animation-delay: 0ms"
          >
            <p class="text-sm font-semibold text-emerald-600">方式一</p>
            <h3 class="mt-2 text-lg font-semibold text-stone-900">微信搜索</h3>
            <p class="mt-2 text-sm text-stone-600">在微信里搜索「景枢知途」小程序即可进入。</p>
          </div>
          <div
            class="reveal rounded-2xl border border-stone-200 bg-white p-6 text-center transition-all duration-300 hover:border-emerald-200 hover:shadow-md"
            style="animation-delay: 100ms"
          >
            <p class="text-sm font-semibold text-emerald-600">方式二</p>
            <h3 class="mt-2 text-lg font-semibold text-stone-900">扫码进入</h3>
            <p class="mt-2 text-sm text-stone-600">扫描下方小程序码，一键打开。</p>
          </div>
        </div>

        <div class="reveal mx-auto mt-12 flex max-w-xs flex-col items-center" style="animation-delay: 200ms">
          <div
            class="flex h-52 w-52 items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white text-sm text-stone-400"
          >
            小程序码占位
          </div>
          <p class="mt-3 text-xs text-stone-400">此处放置小程序码图片，待补充</p>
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
</style>