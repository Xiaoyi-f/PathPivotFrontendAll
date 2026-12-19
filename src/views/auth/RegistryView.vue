<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

// 注册表单（后端认证接口未就绪，提交为占位）
const email = ref('')
const emailCode = ref('')
const password = ref('')
const confirmPassword = ref('')
const captcha = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const router = useRouter()

// 图片验证码：前端生成 4 位字母数字（演示用，正式环境应由后端下发图片）
const CAPTCHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const captchaCode = ref('')
const captchaCanvas = ref<HTMLCanvasElement | null>(null)

function drawCaptcha() {
  captchaCode.value = Array.from({ length: 4 }, () =>
    CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)],
  ).join('')
  const canvas = captchaCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height
  ctx.fillStyle = '#fafaf9'
  ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(16,185,129,${0.2 + Math.random() * 0.3})`
    ctx.beginPath()
    ctx.moveTo(Math.random() * w, Math.random() * h)
    ctx.lineTo(Math.random() * w, Math.random() * h)
    ctx.stroke()
  }
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5)
  }
  ctx.font = 'bold 22px ui-sans-serif, system-ui, sans-serif'
  ctx.textBaseline = 'middle'
  captchaCode.value.split('').forEach((ch, i) => {
    ctx.save()
    ctx.translate(16 + i * 24, h / 2 + (Math.random() * 8 - 4))
    ctx.rotate((Math.random() - 0.5) * 0.5)
    ctx.fillStyle = `hsl(${Math.floor(Math.random() * 360)}, 55%, 38%)`
    ctx.fillText(ch, 0, 0)
    ctx.restore()
  })
}

function refreshCaptcha() {
  drawCaptcha()
}

onMounted(drawCaptcha)

// 密码框聚焦时移除 readonly，避免浏览器弹出原生显示密码小眼睛
function removeReadonly(e: FocusEvent) {
  const input = e.target as HTMLInputElement
  input.removeAttribute('readonly')
}

// TODO(接口) 发送邮箱验证码：接入后端发送验证码
function sendEmailCode() {
  // 占位：待接入后端
}

// 演示注册：校验验证码后进入选择角色页（正式环境应调用注册接口）
function handleSubmit() {
  if (captcha.value.toUpperCase() !== captchaCode.value) {
    refreshCaptcha()
    captcha.value = ''
    return
  }
  router.push('/onboarding/role')
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-stone-50 text-stone-800 antialiased">
    <!-- 顶部导航 -->
    <header class="sticky top-0 z-20 border-b border-stone-200/60 bg-white/60 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="group flex items-center gap-2">
          <img src="/pathpivot.svg" alt="景枢知途"
            class="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <span class="text-lg font-bold tracking-tight text-stone-900">景枢知途</span>
        </RouterLink>
        <RouterLink to="/"
          class="rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition-colors duration-300 hover:bg-stone-100 hover:text-stone-900">
          返回首页
        </RouterLink>
      </nav>
    </header>

    <!-- 注册表单 -->
    <section class="relative flex flex-1 items-center justify-center overflow-hidden">
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/70 via-white to-stone-50"
        aria-hidden="true"></div>
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(16,185,129,0.08)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"></div>

      <div class="relative w-full max-w-md px-6 py-6">
        <div class="rounded-3xl border border-white/60 bg-white/60 p-6 shadow-sm backdrop-blur-xl sm:p-8">
          <span
            class="animate-fade-up inline-flex items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-emerald-700">
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"></span>
            创建账号
          </span>
          <h1 class="animate-fade-up mt-4 text-3xl font-bold tracking-tight text-stone-900"
            style="animation-delay: 100ms">
            注册景枢知途
          </h1>
          <p class="animate-fade-up mt-2 text-stone-600" style="animation-delay: 200ms">
            开启你的职业成长之旅，从现在开始。
          </p>

          <form class="animate-fade-up mt-6 space-y-4" style="animation-delay: 300ms" @submit.prevent="handleSubmit">
            <div>
              <label for="email" class="mb-1.5 block text-sm font-medium text-stone-700">邮箱</label>
              <input id="email" v-model="email" type="email" placeholder="请输入邮箱"
                class="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
            </div>
            <div>
              <label for="email-code" class="mb-1.5 block text-sm font-medium text-stone-700">邮箱验证码</label>
              <div class="flex gap-3">
                <input id="email-code" v-model="emailCode" type="text" placeholder="请输入邮箱验证码"
                  class="w-full flex-1 rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                <button type="button" @click="sendEmailCode"
                  class="h-11 w-28 shrink-0 rounded-xl border border-emerald-200 bg-emerald-50 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100">
                  发送验证码
                </button>
              </div>
            </div>
            <div>
              <label for="password" class="mb-1.5 block text-sm font-medium text-stone-700">密码</label>
              <div class="relative">
                <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'"
                  placeholder="请输入密码" readonly @focus="removeReadonly"
                  class="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 pr-11 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                <button type="button" @click="showPassword = !showPassword"
                  :aria-label="showPassword ? '隐藏密码' : '显示密码'"
                  class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-stone-400 transition hover:text-stone-600">
                  <svg v-if="showPassword" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                  <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </button>
              </div>
            </div>
            <div>
              <label for="confirm-password" class="mb-1.5 block text-sm font-medium text-stone-700">确认密码</label>
              <div class="relative">
                <input id="confirm-password" v-model="confirmPassword" :type="showConfirmPassword ? 'text' : 'password'"
                  placeholder="请再次输入密码" readonly @focus="removeReadonly"
                  class="w-full rounded-xl border border-stone-200 bg-white/80 px-4 py-3 pr-11 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                <button type="button" @click="showConfirmPassword = !showConfirmPassword"
                  :aria-label="showConfirmPassword ? '隐藏密码' : '显示密码'"
                  class="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-stone-400 transition hover:text-stone-600">
                  <svg v-if="showConfirmPassword" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                  <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </button>
              </div>
            </div>
            <div>
              <label for="captcha" class="mb-1.5 block text-sm font-medium text-stone-700">图片验证码</label>
              <div class="flex gap-3">
                <input id="captcha" v-model="captcha" type="text" placeholder="请输入验证码"
                  class="w-full flex-1 rounded-xl border border-stone-200 bg-white/80 px-4 py-3 text-sm text-stone-800 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />
                <canvas ref="captchaCanvas" width="112" height="44" @click="refreshCaptcha"
                  class="h-11 w-28 shrink-0 cursor-pointer rounded-xl border border-stone-200 bg-stone-100"></canvas>
              </div>
            </div>
            <button type="submit"
              class="w-full rounded-xl bg-stone-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-stone-800 hover:shadow-lg">
              注册
            </button>
          </form>

          <p class="animate-fade-up mt-5 text-center text-sm text-stone-500" style="animation-delay: 400ms">
            已有账号？
            <RouterLink to="/login" class="font-medium text-emerald-600 transition hover:text-emerald-700">
              去登录
            </RouterLink>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-up {
  animation: fade-up 0.6s ease-out both;
}

input::-ms-reveal,
input::-ms-clear {
  display: none;
}
</style>
