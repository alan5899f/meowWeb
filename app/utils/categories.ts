export const blogCategories = {
  ios: { label: 'iOS', color: 'var(--c-ios)' },
  android: { label: 'Android', color: 'var(--c-android)' },
  web: { label: 'Web', color: 'var(--c-web)' },
  journey: { label: '開發歷程', color: 'var(--c-journey)' },
  life: { label: '生活', color: 'var(--c-life)' },
} as const

export type BlogCategory = keyof typeof blogCategories

export const projectFilters = [
  { id: 'all', label: '全部' },
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
  { id: 'web', label: 'Web' },
  { id: 'other', label: '其他' },
] as const

export function formatDate(d: string | Date) {
  const date = new Date(d)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// 中文約每分鐘 400 字
export function readingMinutes(text = '') {
  return Math.max(1, Math.round(text.replace(/\s+/g, '').length / 400))
}
