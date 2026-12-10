<script setup lang="ts">
const props = defineProps<{ shots: { src: string; alt: string }[] }>()

const track = ref<HTMLElement | null>(null)
const index = ref(0)

const step = () => {
  const first = track.value?.children[0] as HTMLElement | undefined
  return first ? first.offsetWidth + 24 : 300
}
const scrollTo = (i: number) => {
  const max = props.shots.length - 1
  index.value = Math.max(0, Math.min(max, i))
  track.value?.scrollTo({ left: index.value * step(), behavior: 'smooth' })
}
const onScroll = useDebounceFn(() => {
  if (track.value) index.value = Math.round(track.value.scrollLeft / step())
}, 60)
</script>

<template>
  <div class="carousel">
    <div class="head narrow">
      <slot />
      <div class="ctrl">
        <button class="arrow" aria-label="上一張" :disabled="index === 0" @click="scrollTo(index - 1)"><AppIcon name="left" :size="16" :stroke="2.5" /></button>
        <button class="arrow" aria-label="下一張" :disabled="index >= shots.length - 1" @click="scrollTo(index + 1)"><AppIcon name="right" :size="16" :stroke="2.5" /></button>
      </div>
    </div>
    <div ref="track" class="track" tabindex="0" aria-label="App 截圖，可左右捲動" @scroll="onScroll">
      <img v-for="s in shots" :key="s.src" :src="s.src" :alt="s.alt" class="shot" loading="lazy">
    </div>
    <div class="dots">
      <button v-for="(s, i) in shots" :key="s.src" :aria-label="`第 ${i + 1} 張`" :aria-current="i === index" class="dot" :class="{ on: i === index }" @click="scrollTo(i)" />
    </div>
  </div>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
.ctrl { display: flex; gap: 12px; }
.arrow { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ctl, var(--bg-alt)); color: inherit; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: opacity 0.2s; }
.arrow:disabled { opacity: 0.35; cursor: default; }
.track {
  display: flex; gap: 24px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
  padding: 48px max(22px, calc((100% - 980px) / 2)) 8px;
}
.track::-webkit-scrollbar { display: none; }
.shot { flex: 0 0 auto; width: clamp(220px, 24vw, 280px); height: auto; border-radius: 24px; scroll-snap-align: start; transition: transform 0.35s var(--ease); }
.shot:hover { transform: translateY(-6px); }
.dots { display: flex; justify-content: center; gap: 8px; margin-top: 28px; }
.dot { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 980px; background: var(--dot, var(--border)); cursor: pointer; transition: width 0.3s var(--ease), background 0.3s; }
.dot.on { width: 24px; background: var(--dot-on, var(--accent)); }
</style>
