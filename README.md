# 小竑 × 程程｜聖誕約會邀請卡

以 Vue 3 + Vite 製作的互動式聖誕約會邀請卡。轉換保留原有七個全螢幕分頁的文案、SVG 裝飾、樣式和互動；藍紫夜色底、白色手寫字、金色窄體主標、藍色松枝與雪花、吊球和禮物盒均維持原設計。

## 本機預覽

安裝相依套件後執行 `pnpm dev`，再以瀏覽器開啟終端機顯示的網址。正式靜態檔案使用 `pnpm build` 產生於 `dist/`；可用 `pnpm preview` 預覽建置結果。

## 個人化內容

卡片文案集中在 `src/config.js`。要修改名字、日期、每頁標題與說明、行程名稱、地圖連結、按鈕文字、回覆訊息或音樂連結，直接編輯這份設定即可；一般不需要改 `src/App.vue`。

- `people`：邀請人、收件人的稱呼，以及敘述中的人稱代名詞。
- `date.countdownAt`：約會日期與倒數目標時間。修改這一個欄位，封面日期、票券日期、星期、倒數和回覆訊息會一起更新；`location` 是票券上的地點文字。
- `itinerary`：各行程站點的名稱、頁面標題與說明、地點地址、地圖連結和可選時間。封面行程摘要、側欄名稱和上一頁／下一頁順序都會取用這裡的資料。
- `navigation.pages`：全螢幕環節順序由封面、告白、倒數、`itinerary` 各站、回覆頁自動組成。若要增刪或調整行程站點，編輯 `itinerary` 陣列即可；保留每站唯一的 `key`，並讓 `cover` 維持第一個環節。
- `navigation`、`cover`、`confession`、`countdown`、`reply`：對應導覽、封面、告白、倒數和回覆頁的內容。
- `meta`：瀏覽器標題和分享摘要。

文案中可用 `{sender}`、`{recipient}`、`{senderPronoun}`、`{recipientPronoun}`、`{shortDate}` 這些欄位插入稱呼、代名詞或日期；需要分行的文案以陣列逐行編輯。新增站點時，設定唯一的 `key`、`navigationLabel`、`eyebrow`、`kicker`、兩段 `title` 和 `copy` 陣列；`address`、`mapUrl`、`mapLabel`、`time`、`note` 都是可選欄位。時間留空時不顯示；`art` 可沿用 `museum`、`dinner`、`gift` 三種插圖，或留空使用通用說明頁。餐廳名稱、地址與地圖連結可在 `key: 'dinner'` 的項目更新。

頁面結構與 Vue 互動狀態在 `src/App.vue`，Vite 入口為 `src/main.js`，各頁樣式仍由 CSS 檔載入。

「我答應」會把回覆文字複製到剪貼簿；「讓我想一下」是持續躲避的玩笑按鈕，不會送出回覆。網站本身不會收到或儲存選擇。拆信封會播放封口打開、信紙抽出與星光動畫，再進入下一頁。頁面載入 Google Fonts 字型；若沒有網路連線，會使用本機後備字型。

## 部署

這是純靜態網站，可部署到 GitHub Pages、Cloudflare Pages、Netlify 等靜態網站託管服務。準備好實際內容後，可以再一起完成部署設定。
