<script setup lang="ts">
const { site } = useAppConfig()

useSeoMeta({
  title: '首頁',
  titleTemplate: 'Meow Chen · iOS / Android / Web 開發者',
  description: '我是 Meow Chen，專注在 iOS App，也寫 Android 和 Web。這裡有我的作品集、開發筆記和聯絡方式。',
  ogTitle: 'Meow Chen · iOS / Android / Web 開發者',
  ogDescription: '作品集、開發筆記和聯絡方式。',
})

const { data: featured } = await useAsyncData('home-featured', () =>
  queryCollection('projects').where('featured', '=', true).order('order', 'ASC').all(),
)
const { data: posts } = await useAsyncData('home-posts', () =>
  queryCollection('blog').order('date', 'DESC').limit(3).all(),
)
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-text">
          <p class="hello" v-reveal>Hello Guys!</p>
          <h1 class="h-display" v-reveal="80">I'm <span class="accent">{{ site.name }}</span></h1>
          <p class="role" v-reveal="160"><TypeWriter :words="site.roles" /></p>
          <p class="intro" v-reveal="240">我目前從事軟體開發，專注在 iOS App，也寫 Android 和 Web。如果你有興趣，歡迎跟我聯絡。</p>
          <div class="cta" v-reveal="320">
            <NuxtLink to="/projects" class="btn btn-primary">看作品集</NuxtLink>
            <NuxtLink to="/contact" class="link">跟我聯絡 ›</NuxtLink>
          </div>
          <div class="social" v-reveal="400">
            <a :href="site.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><AppIcon name="linkedin" /></a>
            <a :href="site.github" target="_blank" rel="noopener" aria-label="GitHub"><AppIcon name="github" /></a>
            <NuxtLink to="/contact" aria-label="寫信給我"><AppIcon name="mail" /></NuxtLink>
          </div>
        </div>
        <div class="hero-photo">
          <img src="/images/profile.png" :alt="`${site.name} 穿著棒球隊上衣的照片`" width="1383" height="924" fetchpriority="high">
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <h2 class="h-section center" v-reveal>精選作品</h2>
        <p class="lead center sub" v-reveal="80">從一個想法開始，上架到 App Store。</p>
        <div class="tiles">
          <article v-for="(p, i) in featured" :key="p.slug" v-reveal="i * 120" class="tile lift" :class="{ dark: p.dark }">
            <p class="tile-badge">{{ p.badge }}</p>
            <h3 class="tile-title"><NuxtLink :to="`/projects/${p.slug}`" class="stretched">{{ p.title }}</NuxtLink></h3>
            <p class="tile-tag">{{ p.tagline }}</p>
            <div class="tile-links"><span aria-hidden="true">了解更多 ›</span><a v-if="p.appStore" :href="p.appStore" target="_blank" rel="noopener" class="above">App Store ›</a></div>
            <img :src="p.cover" :alt="`${p.title} 宣傳圖`" loading="lazy">
          </article>
        </div>
        <p class="center more" v-reveal><NuxtLink to="/projects" class="link">查看全部作品 ›</NuxtLink></p>
      </div>
    </section>

    <section class="section">
      <div class="container stats">
        <div v-for="(s, i) in site.stats" :key="s.label" v-reveal="i * 100" class="stat">
          <p class="num"><CountUp :to="s.value" :prefix="s.prefix" :suffix="s.suffix" /></p>
          <p class="muted">{{ s.label }}</p>
        </div>
      </div>
    </section>

    <section class="section alt">
      <div class="container">
        <h2 class="h-section" v-reveal>我常用的工具</h2>
        <ul class="stack">
          <li v-for="(s, i) in site.stack" :key="s" v-reveal="i * 40">{{ s }}</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="row-head" v-reveal>
          <h2 class="h-section">最新文章</h2>
          <NuxtLink to="/blog" class="link">所有文章 ›</NuxtLink>
        </div>
        <div class="posts">
          <NuxtLink v-for="(p, i) in posts" :key="p.path" v-reveal="i * 100" :to="p.path" class="post lift">
            <span class="post-meta" :style="{ color: blogCategories[p.category].color }">{{ blogCategories[p.category].label }} <span class="muted">· {{ formatDate(p.date) }}</span></span>
            <span class="post-title">{{ p.title }}</span>
            <span class="post-desc">{{ p.description }}</span>
            <span class="post-more">閱讀 {{ readingMinutes(p.rawbody) }} 分鐘 ›</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section ink center">
      <h2 class="h-section" v-reveal>有想法？一起聊聊。</h2>
      <p class="lead ink-sub" v-reveal="80">合作、接案，或只是想交流 iOS 開發，都歡迎。</p>
      <NuxtLink v-reveal="160" to="/contact" class="btn ink-btn">寫信給我</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
.hero { padding: 64px 0 0; overflow: hidden; }
.hero-grid { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; }
.hero-text { flex: 1 1 420px; min-width: 0; padding-bottom: 48px; }
.hero-photo { flex: 1 1 460px; min-width: 0; align-self: flex-end; }
.hero-photo img { width: 100%; height: auto; }
.dark .hero-photo img { border-radius: 32px 32px 0 0; }
.hello { margin: 0 0 12px; font-size: 24px; font-weight: 500; color: var(--text-2); }
.accent { color: var(--accent); }
.role { margin: 20px 0 0; font-size: clamp(24px, 3vw, 32px); font-weight: 600; min-height: 1.3em; }
.intro { margin: 20px 0 0; font-size: 19px; line-height: 1.6; color: var(--text-2); max-width: 460px; }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: 32px; }
.social { display: flex; gap: 8px; margin-top: 32px; }
.social a { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: var(--bg-alt); color: var(--text-2); transition: color 0.2s, transform 0.2s; }
.social a:hover { color: var(--text); transform: translateY(-2px); }

.center { text-align: center; }
.sub { margin: 12px 0 48px; }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 20px; }
.tile { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; background: var(--surface); border-radius: var(--radius-lg); overflow: hidden; padding-top: 48px; }
.tile.dark { background: #000; color: #f5f5f7; }
.tile-badge { margin: 0; font-size: 14px; font-weight: 600; color: var(--badge); }
.tile.dark .tile-badge { color: #f5a25d; }
.tile-title { margin: 6px 0 0; font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
.tile-tag { margin: 8px 24px 0; font-size: 19px; color: var(--text-2); }
.tile.dark .tile-tag { color: #a1a1a6; }
.tile-links { display: flex; gap: 20px; margin-top: 16px; font-size: 17px; color: var(--accent-text); }
.tile.dark .tile-links { color: #2997ff; }
.tile-links a:hover { text-decoration: underline; }
.stretched::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
.stretched:focus-visible { outline: none; }
.tile:has(.stretched:focus-visible) { outline: 2px solid var(--accent); outline-offset: 4px; }
.above { position: relative; z-index: 1; }
.tile img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; margin-top: 24px; transition: transform 0.6s var(--ease); }
.tile:hover img { transform: scale(1.03); }
.more { margin-top: 40px; }

.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 40px; text-align: center; }
.num { margin: 0; font-size: 64px; font-weight: 700; letter-spacing: -0.03em; color: var(--accent); font-variant-numeric: tabular-nums; }
.stat .muted { margin: 4px 0 0; font-size: 17px; }

.stack { display: flex; flex-wrap: wrap; gap: 12px; list-style: none; margin: 32px 0 0; padding: 0; }
.stack li { background: var(--surface); border-radius: 980px; padding: 12px 22px; font-size: 17px; font-weight: 500; transition: transform 0.2s; }
.stack li:hover { transform: translateY(-3px); }

.row-head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 12px; margin-bottom: 32px; }
.posts { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.post { display: flex; flex-direction: column; gap: 10px; background: var(--bg-alt); border-radius: var(--radius-md); padding: 28px; min-height: 220px; }
.post-meta { font-size: 12px; font-weight: 600; letter-spacing: 0.04em; }
.post-title { font-size: 21px; font-weight: 600; line-height: 1.35; }
.post-desc { font-size: 15px; line-height: 1.5; color: var(--text-2); }
.post-more { margin-top: auto; font-size: 15px; color: var(--accent-text); }

.ink-sub { color: #a1a1a6; margin: 16px 0 32px; }
.ink-btn { background: #fff; color: #1d1d1f; }
</style>
