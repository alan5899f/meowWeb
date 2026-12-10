export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content', '@nuxtjs/color-mode', '@vueuse/nuxt'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'zh-Hant' },
      titleTemplate: '%s · Meow Chen',
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }],
      meta: [{ name: 'theme-color', content: '#ffffff' }],
    },
  },

  colorMode: { preference: 'system', fallback: 'light', classSuffix: '' },

  content: {
    build: {
      markdown: {
        toc: { depth: 2 },
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['swift', 'kotlin', 'js', 'ts', 'vue', 'json', 'bash', 'python'],
        },
      },
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://meowweb.netlify.app',
      // Google 表單：填入表單的 formResponse 網址與各欄位的 entry 編號（見 README）
      googleForm: {
        // 「Meow Chen 網站聯絡表單」，回覆在 Google 表單的「回覆」分頁
        action: 'https://docs.google.com/forms/d/e/1FAIpQLScC3mMRzQFbq6Z3SZim11t8j17w4sWITp1hN72mgtqu2aQkJA/formResponse',
        name: 'entry.1634834530',
        email: 'entry.189098242',
        topic: 'entry.1911856285',
        message: 'entry.748485878',
      },
    },
  },

  nitro: {
    // 固定用 static：在 Netlify 上 Nuxt 會自動改用 netlify-static 並輸出到 dist/，和 netlify.toml 的 .output/public 對不上
    preset: 'static',
    // 產生 /about.html 而不是 /about/index.html，Netlify 才會直接回應 /about，不會先 301 到 /about/
    prerender: { crawlLinks: true, routes: ['/', '/rss.xml'], autoSubfolderIndex: false },
  },
})
