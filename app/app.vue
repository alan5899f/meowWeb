<script setup lang="ts">
const { site } = useAppConfig()
const config = useRuntimeConfig()
const route = useRoute()

useSeoMeta({
  ogSiteName: site.name,
  ogType: 'website',
  ogImage: `${config.public.siteUrl}/images/profile.png`,
  twitterCard: 'summary_large_image',
})
useHead({
  link: [{ rel: 'canonical', href: computed(() => config.public.siteUrl + route.path) }, { rel: 'alternate', type: 'application/rss+xml', title: `${site.name} 部落格`, href: '/rss.xml' }],
  noscript: [{ innerHTML: '<style>.reveal{opacity:1!important;transform:none!important}</style>' }],
})
</script>

<template>
  <div>
    <a href="#main" class="skip">跳到主要內容</a>
    <SiteNav />
    <main id="main">
      <NuxtPage />
    </main>
    <SiteFooter />
    <SearchPalette />
  </div>
</template>

<style>
.skip { position: absolute; left: -9999px; top: 8px; z-index: 200; background: var(--text); color: var(--bg); padding: 10px 16px; border-radius: 10px; }
.skip:focus { left: 8px; }
</style>
