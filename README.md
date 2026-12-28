# 蔡懿玲 個人網頁 — 正式版（GitHub Pages 可直接部署）

這個 `site/` 資料夾就是可上線的完整網站。

## 正式網址（2026-07-29 起）

- **https://yilingtsai.tw**（`www.yilingtsai.tw` 與舊網址 `yilingwork.github.io` 均自動轉向）
- 域名購自 PChome 買網址（10 年期，2036-07 到期）；DNS 在 PChome 代管後台設定（4 筆 A 紀錄指 GitHub Pages IP＋www CNAME）
- 根目錄的 `CNAME` 檔案是 GitHub Pages 自訂網域設定，**勿刪除**
- HTTPS 由 GitHub 自動簽發與續簽，已開啟強制 HTTPS

## 內容
```
site/
├── index.html            ← 首頁：簡介、數字列、關於、證照、聯絡
├── research/index.html   ← 研究：期刊論文、國際研討會、研究計畫、研究資源（頁籤）
├── talks/index.html      ← 演講：最近 8 場，其餘收合
├── teaching/index.html   ← 教學：開設課程、研究室成員、指導學生
├── assets/               ← 四頁共用的 site.css、site.js 與圖片
└── slides/               ← 演講簡報
```

## 本機預覽
在本資料夾執行 `python3 -m http.server 8792 --bind 127.0.0.1`，瀏覽器開啟 http://127.0.0.1:8792/ 。
（直接雙擊 HTML 時，分頁連結會開成資料夾清單。）

## 部署到 GitHub Pages（步驟）

1. 在 GitHub 建一個**公開** repo（Pages 免費版需公開），例如 `personal-website` 或 `yilingtsai.github.io`。
2. 把 **`site/` 資料夾裡的內容**（`index.html` 與 `slides/`）放到 repo 根目錄，推上去：
   ```bash
   cd site
   git init
   git add .
   git commit -m "個人網頁上線"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<repo名>.git
   git push -u origin main
   ```
3. GitHub repo → **Settings → Pages** → Source 選 `Deploy from a branch` → Branch 選 `main` / `/ (root)` → Save。
4. 等 1–2 分鐘，網址會是：
   - 若 repo 名為 `<帳號>.github.io` → `https://<帳號>.github.io`
   - 其他 repo 名 → `https://<帳號>.github.io/<repo名>/`

> 💡 若用 `yilingtsai.github.io` 這種 repo 名，網址最短、最像個人官網。

## 更新內容
- 四個 HTML 就是正本，直接編輯對應頁面，沒有 build 流程。
- 新增演講：在 `talks/index.html` 清單最上方加入，並把第 9 場移入 `#talkMore`；簡報放 `slides/`，連結寫 `../slides/檔名`。同時更新首頁數字列。
- 新增著作或計畫：編輯 `research/index.html`，同時更新頁籤、標題與首頁數字列的筆數。
- 選單、頁尾、導覽人像在四頁各有一份，修改時四頁都要改。
- 換圖片：直接替換 `assets/img/` 的檔案。
- 發布前執行 `python3 ../check_site.py`，檢查四頁一致、連結與筆數。
