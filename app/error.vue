<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: notFound.value ? '找不到頁面' : '發生錯誤', robots: 'noindex' })
</script>

<template>
  <div>
    <SiteNav />
    <main class="err">
      <img src="/images/projects/adoption-home.jpg" alt="兩隻手繪貓咪問 Where my home?" class="cat">
      <p class="code">{{ error.statusCode }}</p>
      <h1 class="h-section">{{ notFound ? '這隻貓迷路了。' : '出了一點問題。' }}</h1>
      <p class="lead">{{ notFound ? '你要找的頁面不存在，可能已經搬家了。' : error.statusMessage }}</p>
      <div class="cta">
        <button class="btn btn-primary" @click="clearError({ redirect: '/' })">回到首頁</button>
        <button class="btn btn-outline" @click="clearError({ redirect: '/projects' })">看作品集</button>
      </div>
    </main>
    <SiteFooter />
    <SearchPalette />
  </div>
</template>

<style scoped>
.err { min-height: 70vh; padding: 64px 22px 96px; text-align: center; display: flex; flex-direction: column; align-items: center; }
.cat { width: min(360px, 80vw); border-radius: 28px; }
.code { margin: 32px 0 8px; font-size: 15px; font-weight: 600; color: var(--text-2); letter-spacing: 0.1em; }
.lead { margin: 16px 0 0; }
.cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin-top: 32px; }
</style>
