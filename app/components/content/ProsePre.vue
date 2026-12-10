<script setup lang="ts">
// 覆寫 Markdown 程式碼區塊：顯示檔名與「複製」按鈕
const props = defineProps<{
  code?: string
  language?: string | null
  filename?: string | null
  highlights?: number[]
  meta?: string | null
  class?: string | null
}>()

const { copy, copied, isSupported } = useClipboard({ copiedDuring: 1500, legacy: true })
const hydrated = useMounted()
</script>

<template>
  <div class="codeblock">
    <div class="bar">
      <span>{{ props.filename || props.language }}</span>
      <button class="copy" :hidden="hydrated && !isSupported" @click="copy(props.code || '')">{{ copied ? '已複製' : '複製' }}</button>
    </div>
    <pre :class="props.class"><slot /></pre>
  </div>
</template>

<style scoped>
.codeblock { border-radius: 18px; overflow: hidden; background: var(--bg-alt); margin: 0 0 28px; border: 1px solid var(--hairline); }
.bar { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 6px 20px; border-bottom: 1px solid var(--hairline); font-size: 13px; color: var(--text-2); }
.copy { min-height: 32px; padding: 0 14px; border: 0; border-radius: 8px; background: var(--surface); font-size: 13px; cursor: pointer; }
pre { margin: 0; padding: 20px; overflow-x: auto; font-family: var(--mono); font-size: 14px; line-height: 1.65; }
</style>
