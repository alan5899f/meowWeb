// v-reveal：區塊進入畫面時淡入上浮。可傳延遲毫秒數：v-reveal="120"
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              observer!.unobserve(e.target)
            }
          }
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
      )
    }
    return observer
  }

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    // 伺服器端先加上 reveal（隱藏），避免畫面閃一下；client 端的 vnode 沒有這個 class，所以標記允許 class 不一致
    getSSRProps: () => ({ 'class': 'reveal', 'data-allow-mismatch': 'class' }),
    mounted(el, binding) {
      el.classList.add('reveal')
      if (binding.value) el.style.transitionDelay = `${binding.value}ms`
      getObserver().observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
