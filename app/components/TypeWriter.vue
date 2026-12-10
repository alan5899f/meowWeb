<script setup lang="ts">
const props = withDefaults(defineProps<{ words: string[]; speed?: number; hold?: number }>(), { speed: 80, hold: 1600 })

const text = ref(props.words[0] ?? '')
const reduced = usePreferredReducedMotion()
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (reduced.value === 'reduce') return
  let w = 0, i = 0, deleting = false
  text.value = ''
  const tick = () => {
    const word = props.words[w] ?? ''
    if (!deleting) {
      i++
      text.value = word.slice(0, i)
      if (i === word.length) { deleting = true; timer = setTimeout(tick, props.hold); return }
    } else {
      i--
      text.value = word.slice(0, i)
      if (i === 0) { deleting = false; w = (w + 1) % props.words.length }
    }
    timer = setTimeout(tick, deleting ? props.speed / 2 : props.speed)
  }
  tick()
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span class="tw"><span class="sr-only">{{ words.join('、') }}</span><span aria-hidden="true">{{ text }}<span class="caret" /></span></span>
</template>

<style scoped>
.caret { display: inline-block; width: 3px; height: 0.9em; margin-left: 4px; vertical-align: -0.08em; background: var(--accent); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
