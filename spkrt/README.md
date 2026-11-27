# Pencari Kode SPKRT 2027

Aplikasi statis (HTML + JS modul + CSS, tanpa build) untuk mencari kode komoditas & kualitas dari `master.json`.

```
index.html        kerangka halaman
css/style.css     tampilan (mobile-first, ungu + hijau zamrud)
js/search.js      logika inti: initMasterData, searchMasterData(query, options), searchBatch, aliasMap
js/app.js         UI: pencarian, jelajah hierarki (lazy DOM), salin, antrean (localStorage)
master.json       data (5 array tuple; semua kode String)
```

## Jalankan lokal
Harus lewat server HTTP (fetch `master.json` tidak jalan dari `file://`):
- `python3 -m http.server 8080` lalu buka http://localhost:8080
- atau `npm start`

## Deploy
- **Cloudflare Pages**: Create project → Direct Upload, unggah folder ini (atau hubungkan repo). Build command kosong, output directory `/`.
- **GitHub Pages**: push ke repo, Settings → Pages → Deploy from branch (`main`, folder `/root`).

## Mengubah sinonim
Edit `aliasMap` di `js/search.js` (arah sebaliknya dibuat otomatis).

## Dipakai ulang untuk OCR / batch
```js
import { initMasterData, searchMasterData } from './js/search.js';
initMasterData(masterJson);
const hasil = searchMasterData('indomie goreng', { minChars: 3 });
```
