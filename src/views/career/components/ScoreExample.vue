<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const score = ref(59)
const showCode = ref(false)

const result = computed(() => (score.value >= 60 ? '通过' : '继续练习'))

// 代码只作为文字呈现
const code = computed(
  () =>
    '// 判断分数并返回对应提示\nfunction grade(score) {\n  return score >= 60 ? "通过" : "继续练习"\n}\n// 试算当前分数\ngrade(' +
    score.value +
    ')',
)

// 分数限制为零到一百，六十分是演示阈值
function step(delta: number) {
  score.value = Math.min(100, Math.max(0, score.value + delta))
}
</script>

<template>
  <div class="demo">
    <div class="demo-box">
      <small>输入分数</small>
      <div class="row score">
        <button
          type="button"
          class="action"
          aria-label="减一分"
          :disabled="score === 0"
          @click="step(-1)"
        >
          −
        </button>
        <b>{{ score }}</b>
        <button
          type="button"
          class="action"
          aria-label="加一分"
          :disabled="score === 100"
          @click="step(1)"
        >
          +
        </button>
      </div>
    </div>
    <AppIcon name="arrow" />
    <div class="demo-box">
      <small>判断条件</small>
      <strong>≥ 60 分？</strong>
    </div>
    <AppIcon name="arrow" />
    <div class="demo-box">
      <small>输出结果</small>
      <strong aria-live="polite">{{ result }}</strong>
    </div>
  </div>
  <button type="button" class="action ai" :aria-pressed="showCode" @click="showCode = !showCode">
    <AppIcon name="code" />{{ showCode ? '收起代码' : '看代码' }}
  </button>
  <pre v-if="showCode" class="snippet">{{ code }}</pre>
</template>
