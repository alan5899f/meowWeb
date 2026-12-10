<script setup lang="ts">
defineProps<{
  project: {
    slug: string; title: string; platforms: string[]; badge?: string; summary: string; tags: string[]
    cover?: string; coverStyle: 'cover' | 'icon' | 'text'; coverBg: string; coverFg?: string
  }
}>()
</script>

<template>
  <NuxtLink :to="`/projects/${project.slug}`" class="pcard lift">
    <div class="media" :style="{ background: project.coverBg }">
      <img v-if="project.coverStyle === 'cover' && project.cover" :src="project.cover" :alt="`${project.title} 宣傳圖`" class="cover" loading="lazy">
      <img v-else-if="project.coverStyle === 'icon' && project.cover" :src="project.cover" :alt="`${project.title} App 圖示`" class="icon" loading="lazy">
      <span v-else class="word" :style="{ color: project.coverFg }">{{ project.title }}</span>
    </div>
    <div class="body">
      <p class="meta"><span>{{ project.platforms.join(' · ') }}</span><span v-if="project.badge" class="badge">· {{ project.badge }}</span></p>
      <h3 class="title">{{ project.title }}</h3>
      <p class="summary">{{ project.summary }}</p>
      <ul class="tags" aria-label="使用技術">
        <li v-for="t in project.tags.slice(0, 4)" :key="t" class="chip">{{ t }}</li>
      </ul>
      <span class="more">了解更多 ›</span>
    </div>
  </NuxtLink>
</template>

<style scoped>
.pcard { display: flex; flex-direction: column; background: var(--bg-alt); border-radius: 24px; overflow: hidden; }
.media { aspect-ratio: 16 / 10; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.cover { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s var(--ease); }
.pcard:hover .cover { transform: scale(1.04); }
.icon { height: 72%; width: auto; aspect-ratio: 1; border-radius: 22%; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14); transition: transform 0.5s var(--ease); }
.pcard:hover .icon { transform: scale(1.06) rotate(-2deg); }
.word { font-size: 40px; font-weight: 700; letter-spacing: -0.02em; text-align: center; padding: 0 16px; }
.body { padding: 24px 24px 28px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.meta { margin: 0; display: flex; gap: 6px; font-size: 12px; font-weight: 600; color: var(--text-2); }
.badge { color: var(--badge); }
.title { margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.01em; }
.summary { margin: 0; font-size: 17px; line-height: 1.5; color: var(--text-3); }
.tags { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 8px 0 0; padding: 0; }
.more { margin-top: auto; padding-top: 16px; font-size: 17px; color: var(--accent-text); }
</style>
