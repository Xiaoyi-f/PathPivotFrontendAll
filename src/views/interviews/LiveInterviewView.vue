<script setup lang="ts">
defineProps<{
  sessionId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">正式模拟面试</h1>
    <p class="text-slate-500">模拟面试内容待开发。</p>
    <p class="text-sm text-slate-400">sessionId: {{ sessionId }}</p>
  </section>
</template>
