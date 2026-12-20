<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps<{ label: string }>()
const emit = defineEmits<{ close: [] }>()
const panel = ref<HTMLElement | null>(null)

// 找到真正负责纵向滚动的祖先容器（例如 #reading），没有则按窗口计算
function findScrollParent(node: HTMLElement): HTMLElement | null {
  let parent = node.parentElement
  while (parent) {
    const style = getComputedStyle(parent)
    if (/(auto|scroll)/.test(style.overflowY) && parent.scrollHeight > parent.clientHeight + 1) {
      return parent
    }
    parent = parent.parentElement
  }
  return null
}

// 展开后把整块内容滚入可视区域，避免只露出一半
onMounted(() => {
  const node = panel.value
  if (!node) return
  const container = findScrollParent(node)
  const bounds = container
    ? container.getBoundingClientRect()
    : { top: 0, bottom: window.innerHeight }
  const rect = node.getBoundingClientRect()
  const margin = 12
  if (rect.bottom > bounds.bottom - margin || rect.top < bounds.top + margin) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
  }
})
</script>

<template>
  <section
    ref="panel"
    class="inline-detail"
    :aria-label="label"
    tabindex="-1"
    @keydown.esc="emit('close')"
  >
    <div class="inline-body"><slot /></div>
    <button type="button" class="action detail-close" aria-label="收起详情" @click="emit('close')">
      <AppIcon name="close" />
    </button>
  </section>
</template>
