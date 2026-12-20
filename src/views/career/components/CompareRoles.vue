<script setup lang="ts">
import { computed, ref } from 'vue'
import { library, materials } from '../data/library'
import { useCareerExplore } from '../composables/useExploreStore'
import type { JobRow, LibraryEntry } from '../types'

const props = defineProps<{ preferred: string }>()
const { chosen, topicName, resolveProfile } = useCareerExplore()

interface Collected {
  groupName: string
  row: JobRow
  data: LibraryEntry
}

const collected = computed(() => {
  const records = new Map<string, Collected>()
  // 同一职业的不同主题实例按当前方向优先，避免左右两栏重复
  for (const name of [topicName.value, ...chosen.value]) {
    const groupName = resolveProfile(name).source
    const data = groupName ? library[groupName] : undefined
    if (!data) continue
    data.fresh.concat(data.jobs).forEach((row) => {
      if (!records.has(row[0])) records.set(row[0], { groupName: groupName ?? '', row, data })
    })
  }
  return records
})

const current = computed(() => {
  const source = resolveProfile(topicName.value).source
  return source ? library[source] : undefined
})

const names = computed(() => [...collected.value.keys()])
// 初始对照一项新职业和一项有招聘依据的岗位
const left = props.preferred || names.value[0] || ''
const right =
  current.value?.jobs.find((row) => row[0] !== left)?.[0] ??
  names.value.find((name) => name !== left) ??
  left
const picks = ref<[string, string]>([left, right])

const groupsList = computed(() => {
  const map = new Map<string, string[]>()
  for (const [name, entry] of collected.value) {
    const list = map.get(entry.groupName)
    if (list) list.push(name)
    else map.set(entry.groupName, [name])
  }
  return [...map.entries()]
})

const cells = computed(() =>
  picks.value.map((name) => {
    const entry = collected.value.get(name)
    if (!entry) return null
    const [title, task, term, meaning, practice, source, tag] = entry.row
    // 案例岗位与招聘样本各自标注依据
    const sample = entry.data.fresh.includes(entry.row) ? tag : `${entry.data.sample} · ${tag}`
    return {
      groupName: entry.groupName,
      title,
      task,
      term,
      meaning,
      practice,
      sample,
      publisher: materials[source]?.[0] ?? source,
      url: materials[source]?.[3] ?? '',
    }
  }),
)

const columns = computed(() =>
  picks.value.map((name, index) => ({
    name,
    cell: cells.value[index],
    other: picks.value[1 - index],
    label: index === 0 ? '第一个岗位' : '第二个岗位',
  })),
)

// 对比时不覆盖主界面的选择和自评
function change(index: number, event: Event) {
  const select = event.target as HTMLSelectElement
  const next: [string, string] = [picks.value[0], picks.value[1]]
  next[index] = select.value
  picks.value = next
}
</script>

<template>
  <h3>岗位对比</h3>
  <div class="comparison">
    <div v-for="(column, index) in columns" :key="index" class="compare-col">
      <select :value="column.name" :aria-label="column.label" @change="change(index, $event)">
        <optgroup v-for="[groupName, items] in groupsList" :key="groupName" :label="groupName">
          <option v-for="name in items" :key="name" :value="name" :disabled="name === column.other">
            {{ name }}
          </option>
        </optgroup>
      </select>
      <template v-if="column.cell">
        <small>{{ column.cell.groupName }}</small>
        <h4>{{ column.cell.title }}</h4>
        <p>{{ column.cell.task }}</p>
        <b>{{ column.cell.term }}</b>
        <p>{{ column.cell.meaning }}</p>
        <b>试一试</b>
        <p>{{ column.cell.practice }}</p>
        <small>{{ column.cell.sample }}</small>
        <a class="cap" :href="column.cell.url" target="_blank" rel="noopener noreferrer">
          {{ column.cell.publisher }} ↗
        </a>
      </template>
    </div>
  </div>
</template>
