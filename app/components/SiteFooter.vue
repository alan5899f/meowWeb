<script setup lang="ts">
const { site } = useAppConfig()
</script>

<template>
  <footer class="footer">
    <div class="narrow inner">
      <span>Copyright © {{ new Date().getFullYear() }} {{ site.name }}. All rights reserved.</span>
      <nav aria-label="頁尾連結" class="links">
        <NuxtLink to="/projects">作品集</NuxtLink>
        <NuxtLink to="/blog">部落格</NuxtLink>
        <NuxtLink to="/about">關於我</NuxtLink>
        <NuxtLink to="/contact">聯絡我</NuxtLink>
        <a :href="site.github" target="_blank" rel="noopener">GitHub</a>
        <a href="/rss.xml">RSS</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--bg-alt); padding: 32px 0; font-size: 12px; color: var(--text-2); }
.inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; }
.links { display: flex; flex-wrap: wrap; gap: 20px; }
.links a:hover { color: var(--text); text-decoration: underline; }
</style>
