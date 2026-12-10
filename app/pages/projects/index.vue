<script setup lang="ts">
useSeoMeta({
  title: '作品集',
  description: 'Meow Chen 的作品集：iOS、Android、Web App，從想法到上架。',
  ogTitle: '作品集 · Meow Chen',
  ogDescription: 'iOS、Android、Web App，從想法到上架。',
})

const route = useRoute()
const router = useRouter()
const filter = computed({
  get: () => (route.query.platform as string) || 'all',
  set: (v) => router.replace({ query: v === 'all' ? {} : { platform: v } }),
})

const { data: projects } = await useAsyncData('projects', () => queryCollection('projects').order('order', 'ASC').all())

const shown = computed(() => (projects.value || []).filter((p) => filter.value === 'all' || p.categories.includes(filter.value as never)))
const countOf = (id: string) => (projects.value || []).filter((p) => id === 'all' || p.categories.includes(id as never)).length
</script>

<template>
  <div>
    <header class="head">
      <h1 class="h-display" v-reveal>作品集</h1>
      <p class="lead" v-reveal="80">每個專案都是一次解決真實問題的嘗試。</p>
    </header>

    <div class="filters" v-reveal="160">
      <div class="segmented" role="tablist" aria-label="依平台篩選">
        <button v-for="f in projectFilters" :key="f.id" role="tab" :aria-selected="filter === f.id" @click="filter = f.id">
          {{ f.label }} <span class="count">{{ countOf(f.id) }}</span>
        </button>
      </div>
    </div>

    <section class="container grid-wrap">
      <TransitionGroup tag="div" name="grid" class="grid">
        <ProjectCard v-for="p in shown" :key="p.slug" :project="p" />
      </TransitionGroup>
      <p v-if="!shown.length" class="empty">這個分類的作品正在路上，敬請期待。</p>
    </section>
  </div>
</template>

<style scoped>
.head { padding: 96px 22px 48px; text-align: center; }
.head .lead { margin: 16px auto 0; max-width: 640px; }
.filters { display: flex; justify-content: center; padding: 0 22px 56px; }
.count { font-size: 12px; color: var(--text-2); margin-left: 2px; }
.grid-wrap { padding-bottom: 120px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); gap: 24px; }
.empty { text-align: center; font-size: 19px; color: var(--text-2); padding: 48px 0; }
.grid-enter-active, .grid-leave-active { transition: opacity 0.3s, transform 0.3s var(--ease); }
.grid-enter-from, .grid-leave-to { opacity: 0; transform: scale(0.96); }
.grid-move { transition: transform 0.4s var(--ease); }
</style>
