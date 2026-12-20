<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { materials } from '../data/library'

const props = defineProps<{ sourceKey: string }>()

// 来源表仅接受预设链接，用户输入不会用于构造网址
const item = computed(() => materials[props.sourceKey])
</script>

<template>
  <a v-if="item" class="ref-row" :href="item[3]" target="_blank" rel="noopener noreferrer">
    <span>
      <b>{{ item[0] }} · {{ item[1] }}</b>
      <small>{{ item[2] }}</small>
    </span>
    <AppIcon name="arrow" />
  </a>
</template>
