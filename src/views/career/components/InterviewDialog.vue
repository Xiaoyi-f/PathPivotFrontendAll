<script setup lang="ts">
import { ref, watch } from 'vue'
import AppDialog from './AppDialog.vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ open: boolean; name: string; task: string; skill: string }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const showHint = ref(false)
const hint = ref('')

// 面试提示来自本地岗位实例，示例不会发送到外部服务
watch(
  () => props.open,
  (open) => {
    if (!open) return
    showHint.value = false
    hint.value = `先确认目标和限制，再结合${props.skill}介绍做法，最后讲清楚怎样验证结果。`
  },
)
</script>

<template>
  <AppDialog
    :open="open"
    :title="`${name} · 面试练习`"
    :explain="`如果请你${task}，你会先了解什么？`"
    @update:open="emit('update:open', $event)"
  >
    <button type="button" class="action ai" :aria-pressed="showHint" @click="showHint = !showHint">
      <AppIcon name="lamp" />{{ showHint ? '收起思路' : '查看思路' }}
    </button>
    <p v-if="showHint" class="example">{{ hint }}</p>
  </AppDialog>
</template>
