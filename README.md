# meow-web-v2

Meow Chen 個人網站改版，使用 Nuxt 4（Vue 3）、Nuxt Content，靜態產生後部署到 Netlify。

## 開發

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # 產生靜態網站到 .output/public
```

需要 Node.js 22.21 以上（目前用 22.17 也能建置，但 Nuxt 會出現版本警告）。

## 要改內容，改這些檔案

| 內容 | 位置 |
| --- | --- |
| 名字、Email、社群連結、職稱輪播、技能、經歷、常見問題、履歷 | `app/app.config.ts` |
| 作品（一個作品一個檔案） | `content/projects/*.json` |
| 文章（一篇一個 Markdown 檔） | `content/blog/*.md` |
| 圖片 | `public/images/` |
| 顏色、字體等設計規格 | `app/assets/css/main.css` 最上面的 `:root` 與 `.dark` |

### 新增作品

複製 `content/projects/rookies.json` 改內容即可。欄位都是選填的，有填才會出現對應區塊：

- `screenshots`：截圖輪播
- `problem` / `solution` / `result`：問題 → 解法 → 成果
- `features`：設計重點（`icon` 可用 `anon`、`blur`、`timer`、`heart`、`grid` 等，見 `app/components/AppIcon.vue`）
- `stack`：開發工具清單（沒填就顯示 `tags`）
- `timeline`：開發歷程
- `theme`：作品頁專屬深色主題（參考 `spotnote.json`）
- `coverStyle`：`cover`（滿版宣傳圖）、`icon`（App 圖示）、`text`（沒有圖片時顯示文字）
- `featured: true`：出現在首頁「精選作品」

### 新增文章

在 `content/blog/` 新增 `.md`，最上面寫：

```yaml
---
title: 文章標題
description: 一句話摘要
date: 2026-12-10
category: ios   # ios / android / web / journey（開發歷程）/ life（生活）
tags: [Swift, SwiftUI]
featured: false # true 會顯示在部落格頁最上面的大卡
cover: /images/xxx.jpg # 選填
---
```

程式碼區塊寫成 ```` ```swift [檔名.swift] ```` 就會顯示檔名和「複製」按鈕。

## 聯絡表單（Google 表單）

已接上 Google 表單「Meow Chen 網站聯絡表單」（alan5899f@gmail.com 的雲端硬碟），設定在 `nuxt.config.ts` 的 `runtimeConfig.public.googleForm`。回覆在表單的「回覆」分頁，也可以按「連結至試算表」存到 Google 試算表。

- 訪客不用登入：表單的「收集電子郵件地址」是「不收集」、「僅限回覆 1 次」關閉。這兩個不要打開，也不要加「上傳檔案」題型，否則訪客會被要求登入。
- 改題目時不要刪掉再重建，entry 編號會變；改了的話要重新查編號（打開表單的公開網址，在原始碼搜尋 `FB_PUBLIC_LOAD_DATA_`）。
- 網站用 `no-cors` 送出，瀏覽器看不到 Google 的回應，所以網站顯示「已收到」只代表有送出去；要確認請看表單的回覆頁。
- 表單另有隱藏欄位擋機器人；如果 `action` 留空，送出會改開 Email。

## 部署到 Netlify

`netlify.toml` 已設定好（建置指令 `npm run generate`，發布資料夾 `.output/public`）。

- **連 Git 自動部署（建議）**：把這個資料夾推到 GitHub，在 Netlify 的網站設定 → Build & deploy → Link repository。
- **手動上傳**：執行 `npm run generate`，把 `.output/public` 整個資料夾拖到 Netlify 的 Deploys 頁面。

每一頁都是預先產生好的 HTML，所以直接開子頁面不會 404，也不需要 `_redirects`。

## 待補內容

搜尋 `[` 可以找到所有待填的地方：

- `app/app.config.ts`：經歷、學歷、常見問題答案、履歷 PDF
- Google 表單裡的測試回覆（姓名「網站測試」）可以刪掉
- `content/projects/adoption-home.json`：角色、開發期間
- `content/projects/spotnote.json`：角色、上架日期
- `content/projects/just-best.json`：一句話介紹
- 賓果分析大師、3D 賽馬場、meow_web 的截圖
