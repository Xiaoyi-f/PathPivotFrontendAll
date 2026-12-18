<script setup lang="ts">
defineProps<{
  projectId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">项目阶段面试</h1>
    <p class="text-slate-500">项目阶段面试内容待开发。</p>
    <p class="text-sm text-slate-400">projectId: {{ projectId }}</p>
  </section>
</template>
