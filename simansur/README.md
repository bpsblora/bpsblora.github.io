# SIMANSUR 3316 — Sistem Manajemen Nomor Surat & Kearsipan Digital
**Instansi:** Badan Pusat Statistik (BPS) Kabupaten Blora (3316)

## Struktur Paket Aplikasi
- `index.html` — Halaman utama aplikasi web (SPA responsif dengan Navigasi Tab Horizontal / Segmented Control).
- `css/style.css` — Tema korporat BPS, gaya *Segmented Control Tabs*, kartu pilihan sub-jenis surat, dan *Multi-Level Tree View*.
- `js/config.js` — Konfigurasi URL Web App Google Apps Script dan konstanta aplikasi.
- `js/kamus-data.js` — Dataset lengkap 701 kode klasifikasi arsip BPS (`kamus gabfas`) siap pakai.
- `js/kamus-tree.js` — Modul pohon hierarki bertingkat (`Fasilitatif/Substantif` -> `Rumpun` -> `KU.000 / KU.100` -> `KU.010 / KU.140` -> `KU.141`) dengan fitur *Expand/Collapse All* dan pencarian *real-time*.
- `js/export.js` — Modul ekspor buku agenda dan rekapitulasi tim ke Excel (`.xlsx`) dan PDF resmi.
- `js/app.js` — Logika autentikasi Ketua Tim, penerbitan nomor satuan & *bulk/batch*, *backdate* sisipan bertitik, serta manajemen arsip Google Drive.

## Cara Menggunakan
1. Buka `js/config.js` dan isi `DEFAULT_GAS_URL` dengan URL Web App Google Apps Script (`/exec`) Anda (atau masukkan langsung melalui tombol *Konfigurasi Endpoint Backend (GAS)* pada layar login).
2. Unggah seluruh isi folder ini ke repositori GitHub Anda dan aktifkan **GitHub Pages**.
