<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const navItems = [
  { to: '/app', label: '仪表盘' },
  { to: '/app/career/explore', label: '职业探索' },
  { to: '/app/learning', label: '学习规划' }, // 路线规划 + 资源社区
  { to: '/app/projects', label: '项目推荐' },
  { to: '/app/experience', label: '面经分享' },
  { to: '/app/interview', label: '模拟面试' },
]
</script>

<template>
  <div class="min-h-screen bg-stone-50 text-stone-800 antialiased">
    <!-- 顶部导航（毛玻璃） -->
    <header class="sticky top-0 z-20 border-b border-stone-200/60 bg-white/60 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-7xl items-center px-6 py-3">
        <RouterLink to="/" class="group flex shrink-0 items-center gap-2">
          <img src="/pathpivot.svg" alt="景枢知途"
            class="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span class="text-lg font-bold tracking-tight text-stone-900">景枢知途</span>
        </RouterLink>

        <div class="ml-14 hidden items-center gap-1 md:flex">
          <RouterLink v-for="item in navItems" :key="item.to" :to="item.to"
            class="nav-link rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900">
            {{ item.label }}
          </RouterLink>
        </div>

        <div class="ml-auto flex items-center gap-3">
          <!-- 搜索栏（占位，未接入搜索逻辑） -->
          <div class="relative hidden lg:block">
            <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" stroke-linecap="round" />
            </svg>
            <input type="search" placeholder="搜索岗位 / 技能 / 课程"
              class="w-72 rounded-full border border-stone-200 bg-white/70 py-2 pl-9 pr-4 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
          </div>

          <!-- 个人中心 - 岗位趋势报告 简历模板入口与简历 -->
          <RouterLink to="/app/settings/profile"
            class="nav-link flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100">
              <img src="/avatar.svg" alt="头像" class="h-full w-full object-cover" />
            </span>
          </RouterLink>
        </div>
      </nav>
    </header>

    <!-- 主内容 -->
    <main class="mx-auto max-w-7xl px-6 py-6">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.nav-link.router-link-exact-active {
  background-color: #ecfdf5;
  color: #047857;
  font-weight: 600;
}
</style>
