<script setup lang="ts">
defineProps<{
  resumeId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">简历编辑</h1>
    <p class="text-slate-500">简历编辑内容待开发。</p>
    <p class="text-sm text-slate-400">resumeId: {{ resumeId }}</p>
  </section>
</template>
