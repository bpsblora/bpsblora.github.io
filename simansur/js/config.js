/**
 * ============================================================================
 * SIMANSUR 3316 - KONFIGURASI APLIKASI & ENDPOINT API
 * Instansi : BPS Kabupaten Blora (3316)
 * ============================================================================
 */

const SIMANSUR_CONFIG = {
  APP_NAME: 'SIMANSUR 3316',
  INSTANSI: 'BPS Kabupaten Blora',

  // Tempel URL Web App Google Apps Script (/exec) hasil Deploy Anda di sini:
  DEFAULT_GAS_URL: 'https://script.google.com/macros/s/AKfycbxM8dlhRRPmeQElJyshNMyjiZhjFKIrCU4KjUQ2SWCxVkFKbT0QzpmSe1MzIy015sgB/exec',

  STORAGE_KEYS: {
    GAS_URL: 'simansur_3316_gas_url',
    SESSION_TIM: 'simansur_3316_session_tim',
    CACHE_MASTER: 'simansur_3316_cache_master',
    FORMAT_VIEW: 'simansur_3316_format_view',
    YEAR_FILTER: 'simansur_3316_year_filter'
  },

  DEFAULT_YEAR: '2027', // tahun pilihan awal bila ada di daftar; jika tidak, tahun server
  ITEMS_PER_PAGE: 15,
  MAX_UPLOAD_BYTES: 10 * 1024 * 1024, // 10 MB
  MAX_BATCH: 200, // harus sama dengan APP_CONFIG.MAX_BATCH di Code.gs

  VIEW_META: {
    dashboard: {
      title: 'Dashboard & Statistik',
      subtitle: 'Ringkasan penomoran surat keluar dan kepatuhan kearsipan digital'
    },
    generator: {
      title: 'Ambil Nomor Surat',
      subtitle: 'Pilih kelompok naskah di bawah, tentukan sub-jenis surat, dan kunci nomor secara otomatis'
    },
    agenda: {
      title: 'Buku Agenda & Arsip',
      subtitle: 'Pencarian nomor surat, unggah dokumen arsip PDF/DOCX, dan ekspor laporan'
    },
    kamus: {
      title: 'Kamus Klasifikasi (Gabfas)',
      subtitle: 'Hierarki pohon kode klasifikasi arsip Fasilitatif & Substantif BPS'
    }
  },

  DEFAULT_KATEGORI: [
    { id_kategori: 'KAT-01', kelompok: 'PPK', sub_jenis: 'SPK Mitra Rutin', kode_subjenis: 'SPK.R', pola_format: 'B-{NO4}{SISIPAN}/3316-SPK.R/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-02', kelompok: 'PPK', sub_jenis: 'SPK Mitra Non Rutin', kode_subjenis: 'SPK.NR', pola_format: 'B-{NO4}{SISIPAN}/3316-SPK.NR/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-03', kelompok: 'PPK', sub_jenis: 'BAST Mitra Rutin', kode_subjenis: 'BAST.R', pola_format: 'B-{NO4}{SISIPAN}/3316-BAST.R/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-04', kelompok: 'PPK', sub_jenis: 'BAST Mitra Non Rutin', kode_subjenis: 'BAST.NR', pola_format: 'B-{NO4}{SISIPAN}/3316-BAST.NR/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-05', kelompok: 'PPK', sub_jenis: 'Pengadaan Barang', kode_subjenis: 'PB', pola_format: 'B-{NO4}{SISIPAN}/3316-PB/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-06', kelompok: 'PPK', sub_jenis: 'Pengadaan Jasa', kode_subjenis: 'PJ', pola_format: 'B-{NO4}{SISIPAN}/3316-PJ/{GABFAS}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-07', kelompok: 'Naskah Dinas', sub_jenis: 'SK Tim', kode_subjenis: 'SK_TIM', pola_format: 'Nomor {NO3}{SISIPAN} Tahun {TAHUN}', digit_urut: 3, butuh_gabfas: false },
    { id_kategori: 'KAT-08', kelompok: 'Naskah Dinas', sub_jenis: 'SK KPA', kode_subjenis: 'SK_KPA', pola_format: '{NO3}{SISIPAN}/KPA/{BLN2}/{TAHUN}', digit_urut: 3, butuh_gabfas: false },
    { id_kategori: 'KAT-09', kelompok: 'Surat Tim', sub_jenis: 'Kegiatan Tim', kode_subjenis: 'KEG_TIM', pola_format: 'B-{NO4}{SISIPAN}/{UNIT}/{GABFAS}/{BLN2}/{TAHUN}', digit_urut: 4, butuh_gabfas: true },
    { id_kategori: 'KAT-10', kelompok: 'Surat Tim', sub_jenis: 'Form Permintaan', kode_subjenis: 'FP_TIM', pola_format: 'B-{NO4}{SISIPAN}/{UNIT}/{GABFAS}/{BLN2}/{TAHUN}', digit_urut: 4, butuh_gabfas: true }
  ],

  getGasUrl: function () {
    const saved = localStorage.getItem(this.STORAGE_KEYS.GAS_URL);
    if (saved && saved.trim().startsWith('https://')) {
      return saved.trim();
    }
    return this.DEFAULT_GAS_URL;
  },

  setGasUrl: function (url) {
    const clean = String(url || '').trim();
    if (clean) {
      localStorage.setItem(this.STORAGE_KEYS.GAS_URL, clean);
    } else {
      localStorage.removeItem(this.STORAGE_KEYS.GAS_URL);
    }
  },

  isGasConfigured: function () {
    const url = this.getGasUrl();
    return Boolean(
      url &&
      url.startsWith('https://script.google.com/') &&
      !url.includes('GANTI_DENGAN_DEPLOYMENT_ID_ANDA')
    );
  }
};
