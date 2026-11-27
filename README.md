# Jessica 學習室

一個放晒所有科目筆記嘅學習 app（心理學、法文……）。

## 放上 GitHub Pages
1. 喺 GitHub 開一個新 repository，例如 `learning`。
2. 將呢個資料夾入面**所有檔案**（index.html、subjects.json、manifest.json、icon.png、subjects 資料夾）上載到 repository 最外層。
3. Settings → Pages → Branch 揀 `main`，資料夾揀 `/ (root)`，Save。
4. 一兩分鐘後喺 `https://<你嘅帳戶>.github.io/learning/` 打開。
5. iPhone：用 Safari 打開 → 分享 → 加至主畫面。

> 直接喺電腦雙擊 index.html 會載入唔到筆記，一定要經 GitHub Pages（或者其他網頁伺服器）打開。

## 加新科目
1. 喺 `subjects/` 加一個新 JSON，例如 `subjects/history.json`，格式同 `french.json` 一樣：
   `{ "id": "history", "name": "歷史", "en": "History", "tagline": "...", "lessons": [ ... ] }`
   - `id` 只可以用細楷英文同數字。
   - 語言科目加 `"speak": "fr-FR"`（或者 `"es-ES"`、`"ja-JP"`），筆記入面用 `<span class="fr">…</span>` 包住嘅字就可以撳嚟聽讀音。
2. 喺 `subjects.json` 加一行：`{"id": "history", "file": "subjects/history.json", "color": 4}`（color 1–8 揀科目顏色）。

最簡單嘅做法：叫 Claude 將新筆記整成呢個格式嘅 JSON，然後上載。
