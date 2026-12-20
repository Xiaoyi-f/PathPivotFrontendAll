<script setup lang="ts">
import { computed, useId } from 'vue'
import { useCareerExplore } from '../composables/useExploreStore'

const props = defineProps<{ index: number }>()
const { session, setNote, localOnly } = useCareerExplore()
const fieldId = useId()

const value = computed({
  get: () => session.value.notes[props.index] ?? '',
  set: (next: string) => setNote(props.index, next),
})

// 保存不可用时不会展示已写入的提示
const status = computed(
  () => `${localOnly.value ? '仅本次浏览有效' : '本机自动保存'} · ${value.value.length} / 500`,
)
</script>

<template>
  <label class="log-label" :for="fieldId">我的练习记录</label>
  <textarea
    :id="fieldId"
    v-model="value"
    class="log"
    maxlength="500"
    placeholder="写下你的做法或发现…"
  />
  <span class="note-status">{{ status }}</span>
</template>
