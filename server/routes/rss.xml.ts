const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig().public
  const posts = await queryCollection(event, 'blog').order('date', 'DESC').all()

  const items = posts.map((p) => `
    <item>
      <title>${esc(p.title)}</title>
      <link>${siteUrl}${p.path}</link>
      <guid>${siteUrl}${p.path}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`).join('')

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Meow Chen 部落格</title>
    <link>${siteUrl}/blog</link>
    <description>iOS、Android、Web 的技術筆記，和每個作品背後的開發歷程。</description>
    <language>zh-TW</language>${items}
  </channel>
</rss>`
})
