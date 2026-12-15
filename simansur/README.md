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

## Pembaruan Keamanan & Operasional (revisi)
- **Backend wajib di-deploy ulang.** Ganti isi `Code.gs` dengan `gas/Code.gs`, lalu *Deploy > Manage deployments > Edit > New version*. URL `/exec` tetap sama.
- Login kini menghasilkan **token sesi** (berlaku 6 jam). Semua aksi selain `initData` dan `login` ditolak tanpa token yang valid; identitas tim diambil dari sesi, bukan dari kiriman klien. Sesi lama di browser otomatis dianggap kedaluwarsa dan pengguna diminta login ulang.
- PIN salah 5 kali mengunci login tim tersebut selama 15 menit.
- Penerbitan nomor memakai `request_id` sehingga klik ganda atau ulang setelah timeout tidak menerbitkan nomor dua kali. Maksimal 200 nomor per penerbitan (`MAX_BATCH`, sinkronkan nilainya di `js/config.js` dan `Code.gs`).
- `initData` tidak lagi mengirim `nip_ketua`. Tim berstatus tidak aktif otomatis tidak bisa login atau memakai sesi.
- Daftar tahun, jumlah jenis per tab, jumlah kategori, dan rentang tim kini dihitung dari data server.
- Endpoint baru `getCounters` memberi nomor terakhir per kategori agar estimasi nomor memakai nomor berikutnya yang sebenarnya.

## Penomoran Tanggal Mundur (Otomatis)
- Mode default **Otomatis**: bila tanggal surat >= tanggal nomor terakhir, nomor baru diambil seperti biasa.
- Bila tanggal surat **lebih mundur** (mis. surat 20 Agustus yang baru dibuat Desember), sistem mencari nomor non-void terakhir yang bertanggal <= tanggal surat, lalu menyisipkan dengan akhiran huruf: `0112.A`, `0112.B`, dst. Induknya ikut sisipan sebelumnya berdasarkan tanggal, jadi surat 25 Agustus setelah `0112.A` (20 Agustus) tetap berinduk `0112` dan mendapat `.B`.
- Bila belum ada nomor bertanggal sebelum itu, dipakai nomor baru yang ditandai backdate.
- Pilihan lain ada di **Opsi lanjutan**: "Selalu nomor baru" dan "Sisipan manual".
- Keterbatasan: huruf sisipan diberikan menurut urutan pembuatan, tidak disusun ulang menurut tanggal. Bila surat 20 Agustus dibuat lebih dulu daripada surat 15 Agustus, hasilnya `.A` (20 Agt) dan `.B` (15 Agt).
