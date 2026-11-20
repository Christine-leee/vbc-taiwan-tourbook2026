# VBC 台灣巡演手冊（可離線版）上線步驟

這個資料夾裡的檔案要「整包」一起上傳，不能只傳 index.html。

```
vbc-pwa/
├── index.html            手冊本體
├── manifest.webmanifest  App 名稱、圖示設定
├── sw.js                 離線下載的程式
└── icons/                主畫面圖示
```

## 方法 A：Netlify Drop（最簡單，約 2 分鐘）

1. 用電腦打開 https://app.netlify.com/drop
2. 把整個 `vbc-pwa` 資料夾拖進網頁中間的框框
3. 幾秒後會出現一個網址（例如 `https://xxxx.netlify.app`），這就是給老師們的連結
4. 建議註冊／登入 Netlify 帳號並「Claim」這個網站，否則網站可能在一段時間後被刪除
5. 在 Site settings 可以把網址改成好記的名稱，例如 `vbc-taiwan-2026.netlify.app`

## 方法 B：GitHub Pages

1. 在 GitHub 新增一個公開的 repository，例如 `vbc-taiwan`
2. 把資料夾裡的所有檔案（含 icons 資料夾）上傳到 repository 根目錄
3. Settings → Pages → Source 選 `main` branch、`/ (root)` → Save
4. 約 1 分鐘後網址會是 `https://你的帳號.github.io/vbc-taiwan/`

## 之後要更新內容時（很重要）

1. 修改 `index.html`
2. 打開 `sw.js`，把第 3 行的 `vbc-taiwan-v1` 改成 `vbc-taiwan-v2`（每次更新都 +1）
3. 重新上傳（Netlify：在網站的 Deploys 頁面再拖一次資料夾；GitHub：上傳覆蓋）

老師們下次有網路時打開連結，就會自動拿到新版本並重新存好。

## 給老師們的說明

> Open this link once with Wi-Fi and wait for "✓ Saved for offline use" at the top.
> After that, it works even without internet. Tip: add it to your home screen.
