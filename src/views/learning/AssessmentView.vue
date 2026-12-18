<script setup lang="ts">
defineProps<{
  planId: string
  assessmentId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">评估</h1>
    <p class="text-slate-500">评估内容待开发。</p>
    <p class="text-sm text-slate-400">planId: {{ planId }} / assessmentId: {{ assessmentId }}</p>
  </section>
</template>
