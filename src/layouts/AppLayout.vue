<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const navItems = [
  { to: '/app', label: '仪表盘' },
  { to: '/app/career/explore', label: '职业探索' },
  { to: '/app/learning', label: '学习规划' }, // 路线规划 + 资源社区
  { to: '/app/projects', label: '项目推荐' },
  { to: '/app/experience', label: '面经分享' },
  { to: '/app/settings/profile', label: '个人中心' },
  // 个人中心 - 岗位趋势报告 简历模板入口与简历
]
</script>

<template>
  <div class="flex min-h-screen bg-slate-50">
    <aside class="flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-4 py-5">
        <RouterLink to="/app" class="text-lg font-bold text-slate-800">PathPivot</RouterLink>
      </div>
      <nav class="flex flex-1 flex-col gap-1 p-3">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <main class="flex-1 overflow-y-auto p-6">
      <RouterView />
    </main>
  </div>
</template>
