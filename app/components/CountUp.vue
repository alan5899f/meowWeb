<script setup lang="ts">
const props = withDefaults(defineProps<{ to: number; prefix?: string; suffix?: string; duration?: number }>(), { prefix: '', suffix: '', duration: 1200 })

const el = ref<HTMLElement | null>(null)
const shown = ref(props.to)
const reduced = usePreferredReducedMotion()
let started = false

onMounted(() => {
  if (reduced.value === 'reduce') return
  shown.value = 0
  const { stop } = useIntersectionObserver(el, ([entry]) => {
    if (!entry?.isIntersecting || started) return
    started = true
    stop()
    const t0 = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / props.duration)
      shown.value = Math.round(props.to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  })
})
</script>

<template>
  <span ref="el">{{ prefix }}{{ shown }}{{ suffix }}</span>
</template>
