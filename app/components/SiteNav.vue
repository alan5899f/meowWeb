<script setup lang="ts">
const route = useRoute()
const colorMode = useColorMode()
const menuOpen = ref(false)
const search = useState('search-open', () => false)

const links = [
  { to: '/projects', label: '作品集' },
  { to: '/blog', label: '部落格' },
  { to: '/about', label: '關於我' },
  { to: '/contact', label: '聯絡我' },
]

const isDark = computed(() => colorMode.value === 'dark')
const toggleTheme = () => { colorMode.preference = isDark.value ? 'light' : 'dark' }

const { y } = useWindowScroll()
const compact = computed(() => y.value > 8)

watch(() => route.fullPath, () => { menuOpen.value = false })
watch(menuOpen, (v) => { if (import.meta.client) document.body.style.overflow = v ? 'hidden' : '' })
</script>

<template>
  <header class="nav" :class="{ compact }">
    <nav class="nav-inner" aria-label="主要導覽">
      <NuxtLink to="/" class="brand">Meow</NuxtLink>
      <ul class="links">
        <li v-for="l in links" :key="l.to">
          <NuxtLink :to="l.to" class="nav-link">{{ l.label }}</NuxtLink>
        </li>
      </ul>
      <div class="actions">
        <button class="icon-btn" aria-label="搜尋（⌘K）" @click="search = true"><AppIcon name="search" :size="16" /></button>
        <ClientOnly>
          <button class="icon-btn" :aria-label="isDark ? '切換成淺色模式' : '切換成深色模式'" @click="toggleTheme">
            <AppIcon :name="isDark ? 'sun' : 'moon'" :size="16" />
          </button>
          <template #fallback><span class="icon-btn" aria-hidden="true" /></template>
        </ClientOnly>
        <button class="icon-btn menu-btn" :aria-label="menuOpen ? '關閉選單' : '開啟選單'" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="18" />
        </button>
      </div>
    </nav>
    <!-- 放到 body 底下：導覽列的 backdrop-filter 會讓 fixed 子元素失去以視窗為基準的定位 -->
    <Teleport to="body">
      <Transition name="sheet">
        <nav v-if="menuOpen" class="sheet" aria-label="行動版選單">
          <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="sheet-link">{{ l.label }}</NuxtLink>
        </nav>
      </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.nav {
  position: sticky; top: 0; z-index: 50;
  background: var(--nav-bg);
  backdrop-filter: saturate(180%) blur(20px);
 
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s;
}
.nav.compact { border-bottom-color: var(--hairline); }
.nav-inner { max-width: 1024px; margin: 0 auto; padding: 0 12px 0 22px; height: 52px; display: flex; align-items: center; justify-content: space-between; transition: height 0.3s var(--ease); }
.compact .nav-inner { height: 44px; }
.brand { font-weight: 600; font-size: 19px; letter-spacing: -0.02em; }
.links { display: flex; gap: 32px; list-style: none; margin: 0; padding: 0; font-size: 13px; }
.nav-link { color: var(--text-3); transition: color 0.2s; }
.nav-link:hover, .nav-link.router-link-active { color: var(--text); }
.nav-link.router-link-active { font-weight: 600; }
.actions { display: flex; }
.icon-btn { width: 44px; height: 44px; display: inline-flex; align-items: center; justify-content: center; border: 0; background: none; color: var(--text-3); cursor: pointer; border-radius: 50%; }
.icon-btn:hover { color: var(--text); }
.menu-btn { display: none; }
.sheet { position: fixed; inset: 52px 0 0; z-index: 49; background: var(--bg); padding: 24px 40px; display: flex; flex-direction: column; gap: 4px; }
.sheet-link { font-size: 28px; font-weight: 600; padding: 10px 0; }
.sheet-enter-active, .sheet-leave-active { transition: opacity 0.25s, transform 0.25s var(--ease); }
.sheet-enter-from, .sheet-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 720px) {
  .links { display: none; }
  .menu-btn { display: inline-flex; }
}
:global(body.nav-ink .nav) { --nav-bg: rgba(15, 21, 32, 0.8); --hairline: rgba(255, 255, 255, 0.1); color: #f5f5f7; }
:global(body.nav-ink .nav .nav-link), :global(body.nav-ink .nav .icon-btn) { color: #c7c7cc; }
:global(body.nav-ink .nav .nav-link.router-link-active), :global(body.nav-ink .nav .nav-link:hover) { color: #f5f5f7; }
</style>
