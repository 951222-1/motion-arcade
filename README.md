# 動作之間｜Motion Arcade

十款遊戲共用一個入口，包含體感互動、音樂節奏與益智桌遊。點插畫封面另開原站，點「介紹」看操作方式、三步玩法與提醒。搜尋「樂齡動動樂」可找到同系列的三款作品，也能搭配人數與類型篩選。

- **正式平台**：https://951222-1.github.io/motion-arcade/
- [作品內容與來源](docs/作品內容.md)
- [建置與驗證紀錄](docs/驗證紀錄.md)

## 作品

| 作品 | 類型 | 遊玩入口 |
|---|---|---|
| 動物幾隻腳 | 認知動作、單人與雙人 | https://951222-1.github.io/AAAnimal/ |
| 體感彈弓射水果 | 上肢互動、單人與雙人 | https://951222-1.github.io/fruit/ |
| 體感淘金尋寶 | 手部互動、單人 | https://951222-1.github.io/GOLD/ |
| 森之鎖匠 | 冒險解謎、單人 | https://951222-1.github.io/key/ |
| 接紅包 | 上肢互動、單人 | https://mediapipe-vision-lab.vercel.app/ |
| 剪刀石頭布 | 手部互動、單人 | https://elderly-hand-reaction-game.vercel.app/ |
| 買菜小幫手 | 上肢互動、單人 | https://grocery-institution-app.vercel.app/ |
| 雀局・台灣麻將 | 益智桌遊、單人、免攝影機 | https://taiwan-mahjong-mvp.vercel.app/ |
| 小星星太鼓 | 音樂節奏、單人 | https://boring-blond.vercel.app |
| 雙手反應日曆 | 手部互動、單人 | https://hand-reaction-calendar.vercel.app/ |

## 下載大廳

在正式平台按「下載大廳」，用瀏覽器開啟下載的 HTML。沒有網路時仍可瀏覽封面、搜尋、篩選及查看介紹。**遊玩需要連網**；這份檔案不含遊戲程式。單檔是下載當時的版本，按「線上平台」可回到正式站。

## 本機啟動

需要 Node.js 22 以上，無 npm 套件依賴。從舊版升級時，如 `dist/` 內還有 `src/` 或 `assets/`，請先把舊建置移到專案外保留。建置不會清空未知檔案。

```sh
npm test
npm run build
npm run dev
```

預覽：http://127.0.0.1:5188/ 。伺服器只提供 `dist/`，不提供原始碼。根目錄的 `index.html` 是模板；要離線開啟或分享，請取建置後的 `dist/index.html`，修改來源後要重新建置。

## 架構

- `src/catalog.mjs`：唯一作品資料與搜尋／篩選函式。
- `src/covers/`：各款 5:4 無字 SVG 封面。
- `src/render.mjs`：卡片、介紹、外部連結檢查、文字編碼與圖片內嵌。
- `src/main.mjs`：表單事件、作品列表、原生 dialog。
- `src/style.css`：響應式版面、鍵盤焦點與減少動畫設定。
- `assets/`：原四款的網站畫面與平台圖示。實際畫面在介紹中預設收合。
- `scripts/build.mjs`：將目錄、圖像、樣式與互動打包在同一份 `dist/index.html`。遇到其他輸出檔案或符號連結拒絕建置。
- `.github/workflows/pages.yml`：main 更新後先測試、建置，再發布 GitHub Pages。

## 新增作品

1. 先確認公開意願、顯示名稱、適用人數與可直接遊玩的 HTTPS 網址。核對原站與操作說明；組員的收件表、離線包與未確認資料都不要提交。
2. 在 `tests/approved.mjs` 登錄獨立核定清單，再於 `src/catalog.mjs` 新增一筆作品。保留網址大小寫與結尾，填入三步操作、提醒與 `coverAlt`。`series` 為選填的作品系列，並非作者名。類型由目錄自動產生。
3. 在 `src/covers/` 製作封面，於 `src/render.mjs` 的 `covers` 依 ID 對應。只有獲准使用的實際畫面才填 `image`、`imageAlt`，路徑為 `./assets/<id>.webp`。
4. 更新本表、來源紀錄、下載檔名及對應測試；按[驗證紀錄](docs/驗證紀錄.md)的步驟測試單檔與網站。確認發布範圍後再更新 `main`。

## 範圍與限制

- 平台不內嵌或複製遊戲，不會主動要求鏡頭權限；「開始遊玩」另開原作品頁。
- 各遊戲仍由原站維護，平台不更改遊戲邏輯、存檔與發布方式。
- 平台適應手機版面，不代表每款遊戲均已實測支援手機鏡頭。
- 遊戲是互動娛樂體驗，不宣稱醫療或復健成效。
- 介紹與截圖是人工整理的快照，未設定自動爬取同步；遊戲實際內容以原網站為準。
- 未加入帳號、排行榜、跨作品存檔、分析追蹤或後端資料庫。
