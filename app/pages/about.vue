<script setup lang="ts">
const { site } = useAppConfig()
useSeoMeta({
  title: '關於我',
  description: `${site.name}：iOS 開發者，也寫 Android 和 Web，也是打棒球的人。`,
  ogTitle: `關於我 · ${site.name}`,
  ogDescription: '寫程式的人，也是打棒球的人。',
})

const tab = ref<'work' | 'edu'>('work')
const tabs = [{ id: 'work', label: '工作' }, { id: 'edu', label: '學歷與證照' }] as const
</script>

<template>
  <div>
    <section class="hero">
      <p class="eyebrow" v-reveal>關於我</p>
      <h1 class="h-display title" v-reveal="80">寫程式的人，<br>也是打棒球的人。</h1>
      <p class="intro" v-reveal="160">我是 {{ site.name }}（{{ site.fullName }}），主要做 iOS App，也寫 Android 和 Web。喜歡把生活裡遇到的小問題，做成一個真的有人在用的 App。</p>
      <img src="/images/profile.png" :alt="`${site.name} 穿著棒球隊上衣`" class="photo" width="1383" height="924">
    </section>

    <section class="section alt">
      <div class="narrow">
        <div class="exp-head" v-reveal>
          <h2 class="h-section">經歷</h2>
          <div class="segmented" role="tablist" aria-label="經歷類型">
            <button v-for="t in tabs" :key="t.id" role="tab" :aria-selected="tab === t.id" @click="tab = t.id">{{ t.label }}</button>
          </div>
        </div>
        <Transition name="fade" mode="out-in">
          <ol :key="tab" class="exp">
            <li v-for="e in site.experience[tab]" :key="e.title + e.when">
              <span class="when">{{ e.when }}</span>
              <div><p class="e-title">{{ e.title }}</p><p class="muted e-org">{{ e.org }}</p><p class="e-desc">{{ e.desc }}</p></div>
            </li>
          </ol>
        </Transition>
      </div>
    </section>

    <section class="section">
      <div class="narrow">
        <h2 class="h-section" v-reveal>技能</h2>
        <div class="skills">
          <div v-for="(g, i) in site.skills" :key="g.group" v-reveal="i * 80" class="skill">
            <p class="s-title">{{ g.group }}</p>
            <ul><li v-for="s in g.items" :key="s">{{ s }}</li></ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section ink">
      <div class="narrow ball">
        <div v-reveal>
          <p class="ball-eyebrow">工作以外</p>
          <h2 class="h-section">球場，是我的<br>第二個辦公室。</h2>
          <p class="ball-text">大學時是文化大學棒球校隊，打進大專棒球聯賽一般組四強。因為打球，我做了 CABL、Rookies 和就是棒聯賽的 App，興趣和程式常常就這樣接在一起。</p>
          <NuxtLink to="/projects/cabl" class="ball-link">看 CABL 作品 ›</NuxtLink>
        </div>
        <div class="logos" v-reveal="120">
          <NuxtLink to="/projects/cabl"><img src="/images/projects/cabl.png" alt="CABL"></NuxtLink>
          <NuxtLink to="/projects/rookies"><img src="/images/projects/rookies.png" alt="Rookies"></NuxtLink>
          <NuxtLink to="/projects/just-best"><img src="/images/projects/just-best.png" alt="就是棒聯賽"></NuxtLink>
        </div>
      </div>
    </section>

    <section class="section center">
      <h2 class="h-section" v-reveal>想更認識我？</h2>
      <div class="cta" v-reveal="80">
        <a v-if="site.resume" :href="site.resume" class="btn btn-primary" download><AppIcon name="download" :size="16" /> 下載履歷 PDF</a>
        <NuxtLink to="/contact" class="btn" :class="site.resume ? 'btn-outline' : 'btn-primary'">跟我聯絡</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero { padding: 96px 22px 0; text-align: center; overflow: hidden; }
.title { margin: 12px auto 0; max-width: 900px; font-size: clamp(44px, 6vw, 72px); }
.intro { margin: 24px auto 0; font-size: 21px; line-height: 1.6; color: var(--text-3); max-width: 640px; }
.photo { width: 100%; max-width: 760px; height: auto; margin: 48px auto 0; }
:global(.dark .photo) { border-radius: 32px 32px 0 0; }
.exp-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 40px; }
.exp { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px; }
.exp li { background: var(--surface); border-radius: var(--radius-md); padding: 28px 32px; display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 24px; }
.when { font-size: 15px; color: var(--text-2); padding-top: 4px; }
.e-title { margin: 0; font-size: 21px; font-weight: 600; }
.e-org { margin: 4px 0 0; font-size: 17px; }
.e-desc { margin: 12px 0 0; font-size: 16px; line-height: 1.6; color: var(--text-3); }
.skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; margin-top: 40px; }
.skill { background: var(--bg-alt); border-radius: 24px; padding: 32px; }
.s-title { margin: 0 0 16px; font-size: 21px; font-weight: 600; }
.skill ul { list-style: none; margin: 0; padding: 0; font-size: 17px; line-height: 2; color: var(--text-3); }
.ball { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 48px; align-items: center; }
.ball-eyebrow { margin: 0 0 8px; font-size: 17px; font-weight: 600; color: #f5a25d; }
.ball-text { margin: 20px 0 0; font-size: 19px; line-height: 1.6; color: #a1a1a6; }
.ball-link { display: inline-block; margin-top: 20px; font-size: 17px; color: #2997ff; }
.ball-link:hover { text-decoration: underline; }
.logos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.logos img { width: 100%; aspect-ratio: 1; border-radius: 22%; background: #fff; transition: transform 0.4s var(--ease); }
.logos a:hover img { transform: translateY(-6px) rotate(-3deg); }
.center { text-align: center; }
.cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 28px; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s, transform 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(6px); }
@media (max-width: 640px) { .exp li { grid-template-columns: 1fr; gap: 8px; } }
</style>
