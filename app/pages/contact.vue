<script setup lang="ts">
const { site } = useAppConfig()
const { public: { googleForm } } = useRuntimeConfig()

useSeoMeta({
  title: '聯絡我',
  description: '工作機會、接案合作，或只是想交流開發心得，都歡迎留言。',
  ogTitle: `聯絡我 · ${site.name}`,
  ogDescription: '工作機會、接案合作，或只是想交流開發心得，都歡迎留言。',
})

const topics = ['工作機會', '接案合作', '技術交流', '其他']
const form = reactive({ topic: topics[0], name: '', email: '', message: '', website: '' })
const phase = ref<'form' | 'sending' | 'done' | 'error'>('form')
const openFaq = ref(0)

const configured = computed(() => !!googleForm.action && !!googleForm.message)

async function submit() {
  if (form.website) { phase.value = 'done'; return } // honeypot：機器人才會填
  if (!configured.value) {
    // 尚未設定 Google 表單時，改用 Email 寄出
    const body = `${form.message}\n\n— ${form.name}（${form.email}）`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${form.topic}] 來自網站的訊息`)}&body=${encodeURIComponent(body)}`
    return
  }
  phase.value = 'sending'
  const data = new FormData()
  data.append(googleForm.name, form.name)
  data.append(googleForm.email, form.email)
  if (googleForm.topic) data.append(googleForm.topic, form.topic)
  data.append(googleForm.message, form.message)
  try {
    // Google 表單不回傳 CORS 標頭，只能用 no-cors 送出；送得出去就視為成功
    await fetch(googleForm.action, { method: 'POST', mode: 'no-cors', body: data })
    phase.value = 'done'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    phase.value = 'error'
  }
}
</script>

<template>
  <div>
    <header class="head">
      <h1 class="h-display" v-reveal>一起聊聊。</h1>
      <p class="lead" v-reveal="80">工作機會、接案合作，或只是想交流開發心得，都歡迎留言。</p>
    </header>

    <section class="container wrap">
      <div class="panel" v-reveal="160">
        <Transition name="swap" mode="out-in">
          <form v-if="phase !== 'done'" key="form" class="form" @submit.prevent="submit">
            <fieldset class="topics">
              <legend>想聊什麼？</legend>
              <label v-for="t in topics" :key="t" class="topic" :class="{ on: form.topic === t }">
                <input v-model="form.topic" type="radio" name="topic" :value="t" class="sr-only">{{ t }}
              </label>
            </fieldset>
            <div class="two">
              <label class="field">姓名<input v-model.trim="form.name" required autocomplete="name" placeholder="怎麼稱呼你"></label>
              <label class="field">Email<input v-model.trim="form.email" type="email" required autocomplete="email" placeholder="name@example.com"></label>
            </div>
            <label class="field">訊息<textarea v-model.trim="form.message" required rows="6" placeholder="簡單說說你的想法" /></label>
            <label class="hp" aria-hidden="true">請勿填寫<input v-model="form.website" tabindex="-1" autocomplete="off"></label>
            <p v-if="phase === 'error'" class="err" role="alert">送出失敗，請稍後再試，或直接寫信到 {{ site.email }}。</p>
            <div class="submit-row">
              <p class="note"><AppIcon name="lock" :size="14" /> 不需要登入，資料只會用來回覆你。</p>
              <button type="submit" class="btn btn-primary send" :disabled="phase === 'sending'">{{ phase === 'sending' ? '傳送中…' : '送出' }}</button>
            </div>
          </form>
          <div v-else key="done" class="done" role="status">
            <span class="check"><AppIcon name="check" :size="36" :stroke="2.5" /></span>
            <p class="done-title">已收到你的訊息</p>
            <p class="muted">我會盡快用 Email 回覆你。</p>
            <button class="btn btn-outline again" @click="phase = 'form'">再寫一封</button>
          </div>
        </Transition>
      </div>

      <div class="channels">
        <a v-reveal="200" :href="`mailto:${site.email}`" class="ch"><AppIcon name="mail" :size="28" :stroke="1.6" /><span><span class="ch-k">Email</span><span class="ch-v">{{ site.email }}</span></span></a>
        <a v-reveal="260" :href="site.github" target="_blank" rel="noopener" class="ch"><AppIcon name="github" :size="28" :stroke="1.6" /><span><span class="ch-k">GitHub</span><span class="ch-v">alan5899f</span></span></a>
        <a v-reveal="320" :href="site.linkedin" target="_blank" rel="noopener" class="ch"><AppIcon name="linkedin" :size="28" :stroke="1.6" /><span><span class="ch-k">LinkedIn</span><span class="ch-v">{{ site.fullName }}</span></span></a>
        <a v-if="site.resume" v-reveal="380" :href="site.resume" download class="ch ink"><AppIcon name="download" :size="28" :stroke="1.6" /><span><span class="ch-k">履歷</span><span class="ch-v">下載 PDF</span></span></a>
      </div>
    </section>

    <section class="section alt">
      <div class="faq">
        <h2 class="h-section" v-reveal>常見問題</h2>
        <div v-for="(f, i) in site.faq" :key="f.q" class="qa">
          <button :id="`faq-q-${i}`" :aria-expanded="openFaq === i" :aria-controls="`faq-a-${i}`" class="q" @click="openFaq = openFaq === i ? -1 : i">
            {{ f.q }}<span class="sign" :class="{ open: openFaq === i }" aria-hidden="true">+</span>
          </button>
          <div :id="`faq-a-${i}`" role="region" :aria-labelledby="`faq-q-${i}`" class="a" :class="{ open: openFaq === i }"><p>{{ f.a }}</p></div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.head { text-align: center; padding: 88px 22px 56px; }
.head .lead { margin: 16px auto 0; max-width: 620px; }
.wrap { display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start; padding-bottom: 112px; }
.panel { flex: 999 1 520px; min-width: 0; background: var(--bg-alt); border-radius: var(--radius-lg); padding: clamp(28px, 5vw, 48px); }
.form { display: flex; flex-direction: column; gap: 22px; }
.topics { border: 0; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
legend { font-size: 15px; font-weight: 600; margin-bottom: 10px; }
.topic { min-height: 44px; display: inline-flex; align-items: center; padding: 0 18px; border-radius: 12px; border: 1px solid var(--border); background: var(--bg); font-size: 15px; cursor: pointer; transition: border-color 0.2s, box-shadow 0.2s; }
.topic.on { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.topic:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }
.two { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.field { display: flex; flex-direction: column; gap: 8px; font-size: 15px; font-weight: 600; }
.field input, .field textarea { border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; font: inherit; font-size: 17px; font-weight: 400; background: var(--bg); color: var(--text); transition: border-color 0.2s, box-shadow 0.2s; }
.field textarea { line-height: 1.5; resize: vertical; }
.field input:focus, .field textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent); }
.hp { position: absolute; left: -9999px; }
.err { margin: 0; color: #d70015; font-size: 15px; }
.submit-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; }
.note { margin: 0; font-size: 13px; color: var(--text-2); display: flex; align-items: center; gap: 6px; }
.send { min-height: 48px; padding: 0 32px; }
.send:disabled { opacity: 0.6; cursor: progress; }
.done { text-align: center; padding: 56px 0; }
.check { width: 72px; height: 72px; border-radius: 50%; background: #1a7f37; color: #fff; display: inline-flex; align-items: center; justify-content: center; animation: pop 0.5s var(--ease); }
@keyframes pop { from { transform: scale(0.4); opacity: 0; } }
.done-title { margin: 24px 0 0; font-size: 32px; font-weight: 700; }
.done .muted { margin: 8px 0 0; font-size: 17px; }
.again { margin-top: 24px; }
.channels { flex: 1 1 280px; display: flex; flex-direction: column; gap: 16px; }
.ch { display: flex; gap: 16px; align-items: center; background: var(--bg-alt); border-radius: var(--radius-md); padding: 24px; transition: transform 0.3s var(--ease); }
.ch:hover { transform: translateY(-3px); }
.ch.ink { background: #1d1d1f; color: #f5f5f7; }
.ch-k { display: block; font-size: 12px; color: var(--text-2); }
.ch-v { font-size: 17px; font-weight: 600; word-break: break-all; }
.faq { max-width: 720px; margin: 0 auto; }
.faq .h-section { margin-bottom: 32px; }
.qa { border-bottom: 1px solid var(--border); }
.q { width: 100%; min-height: 64px; display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 0; background: none; font-size: 19px; font-weight: 600; cursor: pointer; text-align: left; padding: 0; }
.sign { font-size: 26px; font-weight: 300; color: var(--text-2); transition: transform 0.3s var(--ease); }
.sign.open { transform: rotate(45deg); }
.a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s var(--ease); }
.a.open { grid-template-rows: 1fr; }
.a p { overflow: hidden; margin: 0; font-size: 17px; line-height: 1.6; color: var(--text-3); }
.a.open p { padding-bottom: 24px; }
.swap-enter-active, .swap-leave-active { transition: opacity 0.25s, transform 0.25s var(--ease); }
.swap-enter-from, .swap-leave-to { opacity: 0; transform: translateY(8px); }
</style>
