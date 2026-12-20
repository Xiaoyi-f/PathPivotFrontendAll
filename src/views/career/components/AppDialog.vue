<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ open: boolean; title: string; explain?: string }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const dialog = ref<HTMLDialogElement | null>(null)
const titleId = useId()

// 对话框复用原生键盘导航和退出行为
watch(
  () => props.open,
  (open) => {
    const node = dialog.value
    if (!node) return
    if (open && !node.open) node.showModal()
    if (!open && node.open) node.close()
  },
  { flush: 'post' },
)

function close() {
  emit('update:open', false)
}
</script>

<template>
  <dialog ref="dialog" :aria-labelledby="titleId" @close="close">
    <header class="dialog-head">
      <div>
        <h2 :id="titleId">{{ title }}</h2>
        <p v-if="explain">{{ explain }}</p>
      </div>
      <button type="button" class="action dialog-close" aria-label="关闭" @click="close">
        <AppIcon name="close" />
      </button>
    </header>
    <div class="dialog-body"><slot /></div>
  </dialog>
</template>
