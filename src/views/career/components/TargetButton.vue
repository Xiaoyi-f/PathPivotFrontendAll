<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { useCareerExplore } from '../composables/useExploreStore'

const props = defineProps<{ roleName: string }>()
const { path, setTarget } = useCareerExplore()

const active = computed(() => path.value.role.trim() === props.roleName)

// 从岗位样本或行业案例设置目标，不覆盖公司和薪资
function pick() {
  setTarget(props.roleName)
  const input = document.querySelector<HTMLInputElement>('.career-explore .goals [name="role"]')
  input?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <button type="button" class="action pick-role" :aria-pressed="active" @click="pick">
    <AppIcon :name="active ? 'check' : 'plus'" />{{ active ? '已设目标' : '设为目标' }}
  </button>
</template>
