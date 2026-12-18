<script setup lang="ts">
defineProps<{
  companyId: string
}>()
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold text-slate-800">公司分析</h1>
    <p class="text-slate-500">公司分析内容待开发。</p>
    <p class="text-sm text-slate-400">companyId: {{ companyId }}</p>
  </section>
</template>
