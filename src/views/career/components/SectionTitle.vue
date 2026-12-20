<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <!-- 主题标题与相关操作在一个区域内展示 -->
  <div class="question">
    <div class="journey-title row between">
      <h2 class="section-heading" tabindex="-1">{{ title }}</h2>
      <slot name="accessory" />
    </div>
    <p v-if="subtitle">{{ subtitle }}</p>
  </div>
</template>
