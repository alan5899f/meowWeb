<script setup lang="ts">
const route = useRoute()
const { site } = useAppConfig()
const config = useRuntimeConfig()
const path = `/blog/${route.params.slug}`

const { data: post } = await useAsyncData(`post-${path}`, () => queryCollection('blog').path(path).first())
if (!post.value) throw createError({ statusCode: 404, statusMessage: '找不到這篇文章', fatal: true })

const { data: around } = await useAsyncData(`around-${path}`, () =>
  queryCollectionItemSurroundings('blog', path, { fields: ['title', 'description'] }).order('date', 'DESC'),
)

const p = post.value!
const cat = blogCategories[p.category]
const toc = computed(() => p.body?.toc?.links || [])

useSeoMeta({
  title: p.title,
  description: p.description,
  ogTitle: p.title,
  ogDescription: p.description,
  ogType: 'article',
  ogImage: p.cover ? config.public.siteUrl + p.cover : undefined,
  articlePublishedTime: new Date(p.date).toISOString(),
})

// 閱讀進度
const article = ref<HTMLElement | null>(null)
const { y } = useWindowScroll()
const progress = computed(() => {
  const el = article.value
  if (!import.meta.client || !el) return 0
  const start = el.offsetTop
  const total = Math.max(el.offsetHeight - window.innerHeight, 1)
  return Math.min(100, Math.max(0, ((y.value - start) / total) * 100))
})

// 目錄高亮
const activeId = ref('')
let io: IntersectionObserver | undefined
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) activeId.value = e.target.id
  }, { rootMargin: '-80px 0px -70% 0px' })
  article.value?.querySelectorAll('h2[id]').forEach((h) => io!.observe(h))
})
onBeforeUnmount(() => io?.disconnect())

const liked = useLocalStorage(`liked:${path}`, false)
const { share, isSupported: canShare } = useShare()
const { copy, copied } = useClipboard({ copiedDuring: 1500 })
const sharePost = () => {
  const url = config.public.siteUrl + path
  if (canShare.value) share({ title: p.title, text: p.description, url })
  else copy(url)
}
</script>

<template>
  <div>
    <div class="progress" role="progressbar" aria-label="閱讀進度" :aria-valuenow="Math.round(progress)" aria-valuemin="0" aria-valuemax="100">
      <div :style="{ transform: `scaleX(${progress / 100})` }" />
    </div>

    <header class="head">
      <NuxtLink to="/blog" class="link back">‹ 部落格</NuxtLink>
      <p class="cat" :style="{ color: cat.color }">{{ cat.label }}</p>
      <h1 class="title">{{ p.title }}</h1>
      <p class="desc">{{ p.description }}</p>
      <div class="byline">
        <img src="/images/profile.png" alt="" class="avatar">
        <span><strong>{{ site.name }}</strong> · {{ formatDate(p.date) }} · 閱讀 {{ readingMinutes(p.rawbody) }} 分鐘</span>
      </div>
    </header>

    <div class="layout">
      <article ref="article" class="prose">
        <ContentRenderer :value="p" />
        <ul class="tags"><li v-for="t in p.tags" :key="t">#{{ t }}</li></ul>
        <div class="actions">
          <button class="pill" :aria-pressed="liked" @click="liked = !liked"><AppIcon name="heart" :size="16" /> {{ liked ? '已按讚' : '按讚' }}</button>
          <button class="pill" @click="sharePost">{{ copied ? '已複製連結' : '分享文章' }}</button>
        </div>
      </article>
      <aside v-if="toc.length" class="toc" aria-label="本文目錄">
        <p class="toc-title">本文目錄</p>
        <a v-for="l in toc" :key="l.id" :href="`#${l.id}`" :class="{ on: activeId === l.id }">{{ l.text }}</a>
      </aside>
    </div>

    <nav class="around narrow" aria-label="上一篇與下一篇">
      <NuxtLink v-if="around?.[0]" :to="around[0].path" class="nav-card"><span class="muted">‹ 較新的文章</span><span class="nav-title">{{ around[0].title }}</span></NuxtLink>
      <span v-else />
      <NuxtLink v-if="around?.[1]" :to="around[1].path" class="nav-card right"><span class="muted">較舊的文章 ›</span><span class="nav-title">{{ around[1].title }}</span></NuxtLink>
    </nav>

    <section class="author">
      <div class="author-inner">
        <img src="/images/profile.png" alt="" class="avatar lg">
        <div class="author-text"><p class="name">{{ site.name }}</p><p class="muted">iOS 開發者，也寫 Android 和 Web。喜歡把想法做成 App，也是棒球迷。</p></div>
        <NuxtLink to="/contact" class="btn btn-primary">跟我聊聊</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.progress { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 60; pointer-events: none; }
.progress div { height: 100%; background: var(--accent); transform-origin: left; }
.head { max-width: 720px; margin: 0 auto; padding: 72px 22px 40px; }
.back { font-size: 15px; }
.cat { margin: 32px 0 0; font-size: 14px; font-weight: 600; }
.title { margin: 8px 0 0; font-size: clamp(34px, 5vw, 48px); line-height: 1.15; font-weight: 700; letter-spacing: -0.02em; }
.desc { margin: 20px 0 0; font-size: 21px; line-height: 1.5; color: var(--text-3); }
.byline { display: flex; align-items: center; gap: 12px; margin-top: 28px; font-size: 14px; color: var(--text-2); }
.byline strong { color: var(--text); font-weight: 600; }
.avatar { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; object-position: 50% 15%; background: var(--bg-alt); }
.avatar.lg { width: 80px; height: 80px; }
.layout { max-width: 1100px; margin: 0 auto; padding: 0 22px 96px; display: flex; flex-wrap: wrap; gap: 64px; justify-content: center; }
.prose { flex: 0 1 720px; min-width: 0; font-size: 19px; line-height: 1.8; }
.prose :deep(p) { margin: 0 0 24px; }
.prose :deep(h2) { font-size: 28px; line-height: 1.3; margin: 48px 0 16px; letter-spacing: -0.01em; }
.prose :deep(h2 a) { color: inherit; }
.prose :deep(a) { color: var(--accent-text); }
.prose :deep(code:not(pre code)) { font-family: var(--mono); font-size: 0.88em; background: var(--bg-alt); padding: 2px 6px; border-radius: 6px; }
.prose :deep(blockquote) { margin: 0 0 24px; padding: 20px 24px; background: var(--bg-alt); border-radius: 18px; font-size: 17px; }
.prose :deep(img) { border-radius: 18px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; margin: 40px 0 0; padding: 0; }
.tags li { font-size: 14px; background: var(--bg-alt); border-radius: 980px; padding: 6px 14px; }
.actions { display: flex; gap: 12px; margin-top: 24px; }
.pill { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 18px; border-radius: 980px; border: 1px solid var(--border); background: var(--bg); font-size: 15px; cursor: pointer; }
.pill[aria-pressed='true'] { color: #e0245e; border-color: #e0245e; }
.toc { flex: 0 0 220px; align-self: flex-start; position: sticky; top: 96px; display: flex; flex-direction: column; gap: 10px; font-size: 14px; color: var(--text-2); border-left: 2px solid var(--hairline); padding-left: 14px; }
.toc-title { margin: 0 0 4px; font-weight: 600; color: var(--text); }
.toc a { transition: color 0.2s; margin-left: -16px; padding-left: 14px; border-left: 2px solid transparent; }
.toc a:hover { color: var(--text); }
.toc a.on { color: var(--text); font-weight: 600; border-left-color: var(--accent); }
.around { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; padding-top: 48px; padding-bottom: 48px; border-top: 1px solid var(--hairline); }
.nav-card { background: var(--bg-alt); border-radius: var(--radius-md); padding: 28px; display: flex; flex-direction: column; gap: 6px; transition: transform 0.3s var(--ease); }
.nav-card:hover { transform: translateY(-3px); }
.nav-card.right { text-align: right; }
.nav-card .muted { font-size: 12px; }
.nav-title { font-size: 19px; font-weight: 600; }
.author { background: var(--bg-alt); padding: 56px 22px; }
.author-inner { max-width: 720px; margin: 0 auto; display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
.author-text { flex: 1 1 300px; }
.name { margin: 0; font-size: 19px; font-weight: 600; }
.author .muted { margin: 4px 0 0; font-size: 15px; line-height: 1.55; }
@media (max-width: 1000px) { .toc { display: none; } }
</style>
