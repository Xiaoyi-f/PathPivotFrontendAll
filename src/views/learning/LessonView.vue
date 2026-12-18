<script setup lang="ts">
defineProps<{
  planId: string
  lessonId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">学习课程</h1>
    <p class="text-slate-500">课程内容待开发。</p>
    <p class="text-sm text-slate-400">planId: {{ planId }} / lessonId: {{ lessonId }}</p>
  </section>
</template>
