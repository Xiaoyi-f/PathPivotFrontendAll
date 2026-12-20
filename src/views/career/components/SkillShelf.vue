<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import InlineDetail from './InlineDetail.vue'
import PracticeNotebook from './PracticeNotebook.vue'
import SectionTitle from './SectionTitle.vue'
import { useCareerExplore } from '../composables/useExploreStore'

const { profile, record, session, pendingTarget, consumeTarget, toggleKnown, setSkill } =
  useCareerExplore()

const skills = computed(() => profile.value.skills)
const advanced = computed(() => session.value.tech)
const known = computed(() => record.value.known)
const openTask = ref(false)
const currentSkill = computed(() => skills.value[session.value.skill] ?? skills.value[0])

// 自评与实际练习相互独立，查看任务不会点亮技能
function toggle(index: number) {
  toggleKnown(index)
}

function onSkillChange(event: Event) {
  const select = event.target as HTMLSelectElement
  setSkill(Number(select.value))
}

watch(
  pendingTarget,
  (target) => {
    if (!target || target.theme !== 4) return
    consumeTarget()
    if (target.skill !== undefined) openTask.value = true
  },
  { immediate: true },
)
</script>

<template>
  <SectionTitle
    :title="advanced ? '点选已掌握的技能' : '这些技能能做什么？'"
    :subtitle="advanced ? '' : '点选你已经会做的事。'"
  >
    <template #accessory>
      <span class="studio-note">已掌握 {{ known.size }} / {{ skills.length }}</span>
    </template>
  </SectionTitle>

  <div class="skill-options">
    <button
      v-for="(item, index) in skills"
      :key="item[0]"
      type="button"
      class="skill-tile"
      :aria-pressed="known.has(index)"
      @click="toggle(index)"
    >
      <span class="row"
        ><AppIcon name="check" /><b>{{ item[0] }}</b></span
      >
      <small>{{ item[1] }}</small>
    </button>
  </div>
  <button type="button" class="action link" :aria-expanded="openTask" @click="openTask = !openTask">
    <AppIcon name="play" />练手任务<AppIcon name="down" class="chev" />
  </button>
  <InlineDetail v-if="openTask" label="练手任务" @close="openTask = false">
    <div class="wrap">
      <b>练手任务</b>
      <select
        class="mini-select"
        aria-label="选择练习技能"
        :value="session.skill"
        @change="onSkillChange"
      >
        <option v-for="(item, index) in skills" :key="item[0]" :value="index">
          {{ item[0] }}
        </option>
      </select>
    </div>
    <div class="practice">
      <p>{{ currentSkill?.[1] }}</p>
      <PracticeNotebook :index="session.skill" />
    </div>
  </InlineDetail>
</template>
