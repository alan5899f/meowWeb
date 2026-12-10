<script setup lang="ts">
useSeoMeta({
  title: '部落格',
  description: 'iOS、Android、Web 的技術筆記，和每個作品背後的開發歷程。',
  ogTitle: '部落格 · Meow Chen',
  ogDescription: 'iOS、Android、Web 的技術筆記，和每個作品背後的開發歷程。',
})

const route = useRoute()
const router = useRouter()
const cat = computed({
  get: () => (route.query.category as string) || 'all',
  set: (v) => router.replace({ query: v === 'all' ? {} : { category: v } }),
})
const q = ref('')

const { data: posts } = await useAsyncData('blog-list', () => queryCollection('blog').order('date', 'DESC').all())

const featured = computed(() => posts.value?.find((p) => p.featured))
const cats = [{ id: 'all', label: '全部' }, ...Object.entries(blogCategories).map(([id, c]) => ({ id, label: c.label }))]
const shown = computed(() => {
  const term = q.value.trim().toLowerCase()
  return (posts.value || []).filter((p) =>
    (cat.value === 'all' || p.category === cat.value)
    && (!term || [p.title, p.description, ...p.tags].join(' ').toLowerCase().includes(term)))
})
</script>

<template>
  <div>
    <header class="narrow head">
      <h1 class="h-display" v-reveal>部落格</h1>
      <p class="lead" v-reveal="80">iOS、Android、Web 的技術筆記，和每個作品背後的開發歷程。</p>
    </header>

    <section v-if="featured" class="narrow feat-wrap" v-reveal="160">
      <NuxtLink :to="featured.path" class="feat lift">
        <img v-if="featured.cover" :src="featured.cover" :alt="featured.title">
        <div class="feat-body">
          <span class="feat-meta">精選 · {{ blogCategories[featured.category].label }}</span>
          <span class="feat-title">{{ featured.title }}</span>
          <span class="feat-desc">{{ featured.description }}</span>
          <span class="muted small">{{ formatDate(featured.date) }} · 閱讀 {{ readingMinutes(featured.rawbody) }} 分鐘</span>
        </div>
      </NuxtLink>
    </section>

    <section class="narrow list-wrap">
      <div class="toolbar">
        <div class="cats" role="tablist" aria-label="文章分類">
          <button v-for="c in cats" :key="c.id" role="tab" :aria-selected="cat === c.id" class="cat" @click="cat = c.id">{{ c.label }}</button>
        </div>
        <label class="search">
          <AppIcon name="search" :size="16" />
          <span class="sr-only">搜尋文章</span>
          <input v-model="q" type="search" placeholder="搜尋文章">
        </label>
      </div>

      <TransitionGroup tag="ul" name="list" class="list">
        <li v-for="p in shown" :key="p.path">
          <NuxtLink :to="p.path" class="row">
            <span class="date">{{ formatDate(p.date) }}</span>
            <span class="row-body">
              <span class="row-cat" :style="{ color: blogCategories[p.category].color }">{{ blogCategories[p.category].label }}</span>
              <span class="row-title">{{ p.title }}</span>
              <span class="row-desc">{{ p.description }}</span>
            </span>
            <span class="mins">{{ readingMinutes(p.rawbody) }} 分鐘</span>
          </NuxtLink>
        </li>
      </TransitionGroup>
      <p v-if="!shown.length" class="empty">這個分類還沒有文章，或找不到符合的內容。</p>
    </section>

    <section class="narrow subscribe-wrap">
      <div class="subscribe" v-reveal>
        <div>
          <p class="sub-title">有新文章時通知你</p>
          <p class="muted">用 RSS 訂閱，或追蹤我的 GitHub。</p>
        </div>
        <div class="sub-actions">
          <a href="/rss.xml" class="btn btn-primary"><AppIcon name="rss" :size="16" /> RSS 訂閱</a>
          <a :href="useAppConfig().site.github" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.head { padding-top: 80px; padding-bottom: 40px; }
.head .lead { margin: 12px 0 0; }
.feat-wrap { padding-bottom: 64px; }
.feat { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); background: var(--bg-alt); border-radius: var(--radius-lg); overflow: hidden; }
.feat img { width: 100%; height: 100%; min-height: 280px; object-fit: cover; }
.feat-body { padding: 48px; display: flex; flex-direction: column; justify-content: center; gap: 12px; }
.feat-meta { font-size: 12px; font-weight: 600; color: var(--badge); }
.feat-title { font-size: clamp(28px, 3vw, 36px); font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; }
.feat-desc { font-size: 17px; line-height: 1.55; color: var(--text-3); }
.small { font-size: 14px; }
.toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
.cats { display: flex; flex-wrap: wrap; gap: 8px; }
.cat { min-height: 44px; padding: 0 18px; border-radius: 980px; border: 1px solid var(--border); background: var(--bg); font-size: 15px; cursor: pointer; transition: all 0.2s; }
.cat[aria-selected='true'] { background: var(--text); color: var(--bg); border-color: var(--text); }
.search { display: flex; align-items: center; gap: 8px; background: var(--bg-alt); border-radius: 12px; padding: 0 14px; height: 44px; width: 260px; max-width: 100%; color: var(--text-2); }
.search input { border: 0; background: none; font: inherit; font-size: 15px; color: var(--text); outline: none; flex: 1; min-width: 0; }
.list { list-style: none; margin: 0; padding: 0; }
.row { display: grid; grid-template-columns: 120px minmax(0, 1fr) auto; gap: 24px; align-items: start; padding: 28px 16px; border-bottom: 1px solid var(--hairline); border-radius: 12px; transition: background 0.2s; }
.row:hover { background: var(--bg-alt); }
.date, .mins { font-size: 14px; color: var(--text-2); padding-top: 6px; white-space: nowrap; }
.row-body { display: flex; flex-direction: column; gap: 8px; }
.row-cat { font-size: 12px; font-weight: 600; }
.row-title { font-size: 24px; font-weight: 600; line-height: 1.3; }
.row-desc { font-size: 16px; line-height: 1.55; color: var(--text-2); }
.empty { text-align: center; padding: 64px 0; font-size: 19px; color: var(--text-2); }
.subscribe-wrap { padding-top: 96px; padding-bottom: 120px; }
.subscribe { background: var(--bg-alt); border-radius: var(--radius-lg); padding: 56px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; }
.sub-title { margin: 0; font-size: 32px; font-weight: 700; letter-spacing: -0.02em; }
.subscribe .muted { margin: 8px 0 0; font-size: 17px; }
.sub-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.list-enter-active, .list-leave-active { transition: opacity 0.25s, transform 0.25s var(--ease); }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateY(8px); }
@media (max-width: 640px) {
  .row { grid-template-columns: 1fr; gap: 6px; }
  .mins { display: none; }
  .feat-body, .subscribe { padding: 32px; }
}
</style>
