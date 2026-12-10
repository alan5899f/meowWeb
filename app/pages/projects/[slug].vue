<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
const config = useRuntimeConfig()

const { data: all } = await useAsyncData('projects', () => queryCollection('projects').order('order', 'ASC').all())
const project = computed(() => all.value?.find((p) => p.slug === slug))
if (!project.value) throw createError({ statusCode: 404, statusMessage: '找不到這個作品', fatal: true })

const p = project.value!
const next = computed(() => {
  const list = all.value || []
  const i = list.findIndex((x) => x.slug === slug)
  return list[(i + 1) % list.length]
})

const { data: post } = await useAsyncData(`project-post-${slug}`, () =>
  p.post ? queryCollection('blog').path(`/blog/${p.post}`).first() : Promise.resolve(null),
)

useSeoMeta({
  title: p.title,
  description: p.summary,
  ogTitle: `${p.title} · Meow Chen 作品集`,
  ogDescription: p.summary,
  ogImage: p.cover ? config.public.siteUrl + p.cover : undefined,
})

const themed = !!p.theme
// 有專屬主題的作品頁，全站導覽列也跟著換成深色
useHead({ bodyAttrs: { class: themed ? 'nav-ink' : '' } })
const themeStyle = p.theme
  ? { '--bg': p.theme.bg, '--bg-alt': p.theme.surface, '--surface': p.theme.surface, '--text': '#f5f5f7', '--text-2': '#a1a1a6', '--text-3': '#c7c7cc', '--hairline': 'rgba(255,255,255,0.1)', '--accent': p.theme.accent, '--accent-text': p.theme.accent, '--badge': p.theme.accent, '--ctl': '#2a3342', '--dot': '#3a4456' }
  : {}

const facts = [
  { k: '類型', v: p.type || p.platforms.join(' · ') + ' App' },
  { k: '平台', v: p.platforms.join(' · ') },
  { k: '我的角色', v: p.role },
  { k: '開發期間', v: p.period },
  { k: '狀態', v: p.status, hl: true },
].filter((f) => f.v)

const links = [
  p.appStore && { href: p.appStore, label: '在 App Store 下載' },
  p.playStore && { href: p.playStore, label: '在 Google Play 下載' },
  p.website && { href: p.website, label: '開啟網站' },
  p.github && { href: p.github, label: '查看原始碼' },
].filter(Boolean) as { href: string; label: string }[]

const sections = [
  { id: 'shots', label: '畫面', show: !!p.screenshots?.length },
  { id: 'story', label: '概覽', show: !!p.problem },
  { id: 'features', label: '設計重點', show: !!p.features?.length },
  { id: 'tech', label: '技術', show: true },
  { id: 'journey', label: '開發歷程', show: !!p.timeline?.length },
].filter((s) => s.show)
</script>

<template>
  <div class="project" :class="{ themed }" :style="themeStyle">
    <div class="localnav">
      <div class="narrow ln-inner">
        <span class="ln-title">{{ p.title }}</span>
        <nav class="ln-links" aria-label="本頁章節">
          <a v-for="s in sections" :key="s.id" :href="`#${s.id}`">{{ s.label }}</a>
          <a v-if="links[0]" :href="links[0].href" target="_blank" rel="noopener" class="ln-cta">{{ p.appStore || p.playStore ? '下載' : '前往網站' }}</a>
          <span v-else-if="p.status" class="ln-cta">{{ p.status }}</span>
        </nav>
      </div>
    </div>

    <section class="hero" :class="{ 'on-dark': !themed && p.coverStyle === 'cover' && p.dark }" :style="!themed && p.coverStyle === 'cover' ? { background: p.coverBg, color: p.dark ? '#f5f5f7' : '#1d1d1f' } : {}">
      <img v-if="p.coverStyle === 'icon' && p.cover" v-reveal :src="p.cover" :alt="`${p.title} App 圖示`" class="hero-icon">
      <p class="hero-eyebrow" v-reveal="60">{{ p.platforms.join(' · ') }}<template v-if="p.badge"> · {{ p.badge }}</template></p>
      <h1 class="hero-title" v-reveal="120">{{ p.title }}</h1>
      <p class="hero-tag" v-reveal="180">{{ p.tagline || p.summary }}</p>
      <p v-if="p.intro" class="hero-intro" v-reveal="240">{{ p.intro }}</p>
      <div v-if="links.length || post" class="hero-cta" v-reveal="300">
        <a v-for="l in links" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="btn btn-primary">{{ l.label }}</a>
        <NuxtLink v-if="post" :to="post.path" class="btn btn-outline">閱讀開發回顧</NuxtLink>
      </div>
      <img v-if="p.coverStyle === 'cover' && p.cover" :src="p.cover" :alt="`${p.title} 宣傳圖`" class="hero-cover">
    </section>

    <section v-if="facts.length > 2" class="facts">
      <dl class="narrow facts-grid">
        <div v-for="f in facts" :key="f.k"><dt>{{ f.k }}</dt><dd :class="{ hl: f.hl }">{{ f.v }}</dd></div>
      </dl>
    </section>

    <section v-if="p.screenshots?.length" id="shots" class="shots">
      <ShotCarousel :shots="p.screenshots">
        <h2 class="h-section">畫面一覽</h2>
      </ShotCarousel>
    </section>

    <section v-if="p.problem" id="story" class="section alt">
      <div class="narrow story">
        <div v-reveal><p class="label">問題</p><p class="big">{{ p.problem }}</p></div>
        <div v-reveal="100"><p class="label">解法</p><p class="big">{{ p.solution }}</p></div>
        <div v-reveal="200"><p class="label">成果</p><p class="big">{{ p.result }}</p></div>
      </div>
    </section>

    <section v-if="p.features?.length" id="features" class="section">
      <div class="narrow">
        <h2 class="h-section" v-reveal>設計重點</h2>
        <div class="features">
          <div v-for="(f, i) in p.features" :key="f.title" v-reveal="i * 80" class="feature">
            <span class="f-icon"><AppIcon :name="f.icon || 'grid'" :size="28" :stroke="1.6" /></span>
            <p class="f-title">{{ f.title }}</p>
            <p class="f-text">{{ f.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="tech" class="section ink">
      <div class="narrow tech">
        <div v-reveal>
          <h2 class="h-section">開發工具</h2>
          <p class="tech-sub">這個作品用到的語言、框架與工具。</p>
        </div>
        <ul v-if="p.stack?.length" class="rows" v-reveal="100">
          <li v-for="s in p.stack" :key="s.name"><span>{{ s.name }}</span><span class="muted-ink">{{ s.use }}</span></li>
        </ul>
        <ul v-else class="chips" v-reveal="100">
          <li v-for="t in p.tags" :key="t">{{ t }}</li>
        </ul>
      </div>
    </section>

    <section v-if="p.timeline?.length" id="journey" class="section">
      <div class="journey">
        <h2 class="h-section" v-reveal>開發歷程</h2>
        <ol class="timeline">
          <li v-for="(t, i) in p.timeline" :key="t.title" v-reveal="i * 80">
            <p class="t-date">{{ t.date }}</p>
            <p class="t-title">{{ t.title }}</p>
            <p v-if="t.text" class="t-text">{{ t.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="pager">
      <div class="narrow pager-inner">
        <NuxtLink to="/projects" class="link">‹ 所有作品</NuxtLink>
        <NuxtLink v-if="next" :to="`/projects/${next.slug}`" class="next">
          <span class="muted">下一個作品</span>
          <span class="next-title">{{ next.title }} ›</span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.project { background: var(--bg); color: var(--text); }
.localnav { position: sticky; top: 44px; z-index: 40; background: var(--nav-bg); backdrop-filter: saturate(180%) blur(20px); border-bottom: 1px solid var(--hairline); }
.themed .localnav { background: color-mix(in srgb, var(--bg) 85%, transparent); }
.ln-inner { height: 52px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.ln-title { font-size: 21px; font-weight: 600; white-space: nowrap; }
.ln-links { display: flex; align-items: center; gap: 22px; font-size: 12px; color: var(--text-3); overflow-x: auto; }
.ln-links a:hover { color: var(--text); }
.ln-cta { background: var(--accent); color: #fff; padding: 6px 14px; border-radius: 980px; white-space: nowrap; }
.themed .ln-cta { color: #1d1608; font-weight: 600; }
.themed .btn-primary { color: #1d1608; font-weight: 600; }

.hero { padding: 88px 22px 72px; text-align: center; }
.hero:has(.hero-cover) { padding-bottom: 0; }
.hero-icon { width: 128px; height: 128px; margin: 0 auto 28px; border-radius: 29px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25); }
.hero-eyebrow { margin: 0; font-size: 17px; font-weight: 600; color: var(--badge); }
.hero:not(:has(.hero-icon)) .hero-eyebrow { color: inherit; opacity: 0.75; }
.hero-title { margin: 8px 0 0; font-size: clamp(56px, 8vw, 88px); font-weight: 700; letter-spacing: -0.03em; line-height: 1.05; }
.hero-tag { margin: 16px auto 0; font-size: clamp(22px, 3vw, 30px); font-weight: 600; line-height: 1.35; max-width: 760px; }
.hero-intro { margin: 20px auto 0; font-size: 19px; line-height: 1.6; color: var(--text-2); max-width: 600px; }
.hero-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 32px; }
.hero:not(:has(.hero-icon)) .btn-primary { background: #1d1d1f; }
.hero:not(:has(.hero-icon)) .btn-outline { border-color: currentColor; }
.hero.on-dark .btn-primary { background: #f5f5f7; color: #1d1d1f; }
.hero.on-dark .btn-outline:hover { background: #f5f5f7; color: #1d1d1f; }
.hero-cover { width: 100%; max-width: 900px; margin: 48px auto 0; }

.facts { border-block: 1px solid var(--hairline); padding: 40px 0; }
.facts-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; margin: 0 auto; }
dt { font-size: 12px; color: var(--text-2); }
dd { margin: 6px 0 0; font-size: 19px; font-weight: 600; }
dd.hl { color: var(--badge); }

.shots { padding: 112px 0; overflow: hidden; }
.story { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 48px; }
.label { margin: 0; font-size: 14px; font-weight: 600; color: var(--accent-text); }
.big { margin: 12px 0 0; font-size: 24px; font-weight: 600; line-height: 1.45; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; margin-top: 40px; }
.feature { background: var(--bg-alt); border-radius: 24px; padding: 32px; }
.f-icon { color: var(--accent); }
.f-title { margin: 20px 0 6px; font-size: 21px; font-weight: 600; }
.f-text { margin: 0; font-size: 15px; line-height: 1.55; color: var(--text-2); }
.tech { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 48px; }
.tech-sub { margin: 16px 0 0; font-size: 19px; line-height: 1.6; color: #a1a1a6; }
.rows { list-style: none; margin: 0; padding: 0; }
.rows li { display: flex; justify-content: space-between; gap: 16px; padding: 18px 0; border-bottom: 1px solid #333336; font-size: 19px; }
.rows li:last-child { border-bottom: 0; }
.muted-ink { color: #a1a1a6; }
.chips { display: flex; flex-wrap: wrap; gap: 12px; list-style: none; margin: 0; padding: 0; align-content: flex-start; }
.chips li { border: 1px solid #424245; border-radius: 980px; padding: 10px 20px; font-size: 17px; }
.journey { max-width: 720px; margin: 0 auto; }
.timeline { list-style: none; margin: 40px 0 0; padding: 0 0 0 28px; border-left: 2px solid var(--hairline); display: flex; flex-direction: column; gap: 36px; }
.timeline li { position: relative; }
.timeline li::before { content: ''; position: absolute; left: -35px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: var(--accent); }
.t-date { margin: 0; font-size: 14px; color: var(--text-2); }
.t-title { margin: 4px 0 0; font-size: 21px; font-weight: 600; }
.t-text { margin: 4px 0 0; font-size: 17px; color: var(--text-2); }
.pager { background: var(--bg-alt); padding: 56px 0; }
.pager-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; }
.next { text-align: right; display: flex; flex-direction: column; }
.next .muted { font-size: 12px; }
.next-title { font-size: 24px; font-weight: 600; }
@media (max-width: 720px) { .ln-links a:not(.ln-cta) { display: none; } }
</style>
