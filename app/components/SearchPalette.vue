<script setup lang="ts">
const open = useState('search-open', () => false)
const q = ref('')
const active = ref(0)
const input = ref<HTMLInputElement | null>(null)

const { data: index } = await useAsyncData('search-index', async () => {
  const [projects, posts] = await Promise.all([
    queryCollection('projects').order('order', 'ASC').select('slug', 'title', 'summary', 'tags', 'platforms').all(),
    queryCollection('blog').order('date', 'DESC').select('path', 'title', 'description', 'tags', 'category').all(),
  ])
  return [
    ...projects.map((p) => ({ kind: '作品', to: `/projects/${p.slug}`, title: p.title, sub: p.summary, text: [p.title, p.summary, ...p.tags, ...p.platforms].join(' ') })),
    ...posts.map((p) => ({ kind: '文章', to: p.path, title: p.title, sub: p.description, text: [p.title, p.description, ...p.tags].join(' ') })),
  ]
})

const results = computed(() => {
  const all = index.value || []
  const term = q.value.trim().toLowerCase()
  if (!term) return all.slice(0, 8)
  const words = term.split(/\s+/)
  return all.filter((r) => words.every((w) => r.text.toLowerCase().includes(w))).slice(0, 10)
})

watch(results, () => { active.value = 0 })
watch(open, async (v) => {
  if (v) { q.value = ''; await nextTick(); input.value?.focus() }
})

const go = (to?: string) => {
  if (!to) return
  open.value = false
  navigateTo(to)
}

const onKey = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open.value = !open.value; return }
  if (!open.value) return
  if (e.key === 'Escape') open.value = false
  else if (e.key === 'ArrowDown') { e.preventDefault(); active.value = Math.min(active.value + 1, results.value.length - 1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); active.value = Math.max(active.value - 1, 0) }
  else if (e.key === 'Enter') go(results.value[active.value]?.to)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="palette">
      <div v-if="open" class="backdrop" @click.self="open = false">
        <div class="panel" role="dialog" aria-modal="true" aria-label="搜尋作品與文章">
          <label class="field">
            <AppIcon name="search" :size="18" />
            <span class="sr-only">搜尋</span>
            <input ref="input" v-model="q" type="search" placeholder="搜尋作品或文章…" role="combobox" aria-controls="search-results" :aria-expanded="results.length > 0" :aria-activedescendant="results.length ? `sr-${active}` : undefined">
            <kbd>esc</kbd>
          </label>
          <ul id="search-results" role="listbox" class="list">
            <li v-for="(r, i) in results" :id="`sr-${i}`" :key="r.to" role="option" :aria-selected="i === active" class="item" :class="{ on: i === active }" @mouseenter="active = i" @click="go(r.to)">
              <span class="kind">{{ r.kind }}</span>
              <span class="body"><span class="title">{{ r.title }}</span><span class="sub">{{ r.sub }}</span></span>
            </li>
            <li v-if="!results.length" class="empty">找不到「{{ q }}」相關的內容</li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.backdrop { position: fixed; inset: 0; z-index: 100; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(4px); display: flex; justify-content: center; align-items: flex-start; padding: 12vh 16px 16px; }
.panel { width: 100%; max-width: 620px; background: var(--surface); border-radius: 20px; box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3); overflow: hidden; border: 1px solid var(--hairline); }
.field { display: flex; align-items: center; gap: 12px; padding: 0 20px; height: 60px; border-bottom: 1px solid var(--hairline); color: var(--text-2); }
.field input { flex: 1; min-width: 0; border: 0; background: none; outline: none; font: inherit; font-size: 19px; color: var(--text); }
kbd { font-family: var(--mono); font-size: 11px; padding: 3px 6px; border-radius: 6px; border: 1px solid var(--border); }
.list { list-style: none; margin: 0; padding: 8px; max-height: 60vh; overflow-y: auto; }
.item { display: flex; gap: 14px; align-items: flex-start; padding: 12px; border-radius: 12px; cursor: pointer; }
.item.on { background: var(--bg-alt); }
.kind { flex: 0 0 auto; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 6px; background: var(--bg-alt); color: var(--text-2); margin-top: 2px; }
.item.on .kind { background: var(--surface); }
.body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.title { font-size: 16px; font-weight: 600; }
.sub { font-size: 13px; color: var(--text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.empty { padding: 32px; text-align: center; color: var(--text-2); }
.palette-enter-active, .palette-leave-active { transition: opacity 0.2s; }
.palette-enter-active .panel, .palette-leave-active .panel { transition: transform 0.25s var(--ease); }
.palette-enter-from, .palette-leave-to { opacity: 0; }
.palette-enter-from .panel { transform: scale(0.97) translateY(-8px); }
</style>
