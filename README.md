# Jessica 學習室

一個放晒所有科目筆記嘅學習 app（心理學、法文……）。

## 放上 GitHub Pages
1. 喺 GitHub 開一個新 repository，例如 `learning`。
2. 將呢個資料夾入面**所有檔案同資料夾**（index.html、subjects.json、manifest.json、icon.png、apple-touch-icon.png、subjects、audio）上載到 repository 最外層。
   - GitHub 網頁版一次最多拖 100 個檔案，所以分 6 次上載，每次一格，唔會重複：
     1. 第 1 次：index.html、subjects.json、manifest.json、icon.png、README.md、subjects 資料夾
     2. 第 2 次：audio/fr-FR/f1（第 1 課讀音，57 個）
     3. 第 3 次：audio/fr-FR/f2（56 個）
     4. 第 4 次：audio/fr-FR/f3（64 個）
     5. 第 5 次：audio/fr-FR/f4（45 個）
     6. 第 6 次：audio/fr-FR/f5（46 個）
   - 上載 audio 嗰陣，要先喺 GitHub 入到 `audio/fr-FR/` 呢層，再拖成個 `f1` 資料夾入去，咁路徑先會啱。
3. Settings → Pages → Branch 揀 `main`，資料夾揀 `/ (root)`，Save。
4. 一兩分鐘後喺 `https://<你嘅帳戶>.github.io/learning/` 打開。
5. iPhone：用 Safari 打開 → 分享 → 加至主畫面。

> 直接喺電腦雙擊 index.html 會載入唔到筆記，一定要經 GitHub Pages（或者其他網頁伺服器）打開。

## 法文讀音
每句法文都有一個預先用 AI 語音（Kokoro，法文女聲）錄好嘅 mp3，每課一個資料夾：`audio/fr-FR/f1/`、`f2/`……
如果某句搵唔到 mp3，就會改用電話本身嘅語音。

## 加新科目
1. 喺 `subjects/` 加一個新 JSON，例如 `subjects/history.json`，格式同 `french.json` 一樣：
   `{ "id": "history", "name": "歷史", "en": "History", "tagline": "...", "lessons": [ ... ] }`
   - `id` 只可以用細楷英文同數字。
   - 語言科目加 `"speak": "fr-FR"`，筆記入面 `<span class="fr" data-a="檔名">…</span>` 會播 `audio/fr-FR/課/檔名.mp3`。
2. 喺 `subjects.json` 加一行：`{"id": "history", "file": "subjects/history.json", "color": 4}`（color 1–8 揀科目顏色）。

最簡單嘅做法：將新筆記交俾 Claude，叫佢整成呢個格式（連埋讀音 mp3），然後上載。

## 大腦地圖
`brain/` 資料夾係 3D 大腦（brain.json、mesh.json）同課堂入面嘅細圖（thumbs/）。上載時成個 `brain` 資料夾一齊上載（29 個檔案，一次拖得晒）。
3D 模型來自開源軟件 NiiVue（BSD-2 授權）嘅 MNI 標準腦網格，分區用 AAL 同 CIT168 腦圖譜。

## 離線使用（iPad / iPhone）
1. 上載晒所有檔案之後，用 Safari 打開網址一次（要有網）。
2. 撳「分享」→「加至主畫面」。之後一直用主畫面嘅 icon 打開，冇網都用得。
3. 想確認：封面右上角齒輪 →「設定同備份」，會顯示「已經可以離線使用」。
4. 之後更新咗 GitHub 嘅檔案，有網打開 app 兩次就會用新版本。

## 螢光筆、備註、我嘅筆記
- 上堂時用手指選一段字，底部會出現顏色掣（黃、綠、藍、粉紅）同「備註」。
- 撳返已經畫咗嘅螢光筆，可以改顏色、寫備註或者刪除。
- 每個 Part 最尾有「我嘅筆記」格。
- 每個科目底部「筆記」分頁會集合晒所有螢光筆、備註同筆記。

## Google Sheet 備份
Apps Script 程式碼喺 `apps-script.gs`，設定步驟喺 app 入面「設定同備份」頁（撳「點樣設定 Google Sheet」）。
