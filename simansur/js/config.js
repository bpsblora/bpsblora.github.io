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
    CACHE_MASTER: 'simansur_3316_cache_master'
  },

  DEFAULT_YEAR: '2027',
  ITEMS_PER_PAGE: 15,
  MAX_UPLOAD_BYTES: 10 * 1024 * 1024, // 10 MB

  BULAN_NAMES: {
    '01': 'Januari',
    '02': 'Februari',
    '03': 'Maret',
    '04': 'April',
    '05': 'Mei',
    '06': 'Juni',
    '07': 'Juli',
    '08': 'Agustus',
    '09': 'September',
    '10': 'Oktober',
    '11': 'November',
    '12': 'Desember'
  },

  VIEW_META: {
    dashboard: {
      title: 'Dashboard & Statistik',
      subtitle: 'Ringkasan penomoran surat keluar dan kepatuhan kearsipan digital'
    },
    generator: {
      title: 'Ambil Nomor Surat',
      subtitle: 'Penerbitan nomor satuan, bulk/batch mitra, dan sisipan backdate bertitik'
    },
    agenda: {
      title: 'Buku Agenda & Arsip',
      subtitle: 'Pencarian nomor surat, unggah dokumen arsip, dan ekspor laporan'
    },
    kamus: {
      title: 'Kamus Klasifikasi (Gabfas)',
      subtitle: 'Hierarki kode klasifikasi arsip Fasilitatif & Substantif BPS'
    }
  },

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
    return Boolean(url && url.startsWith('https://script.google.com/') && !url.includes('GANTI_DENGAN_DEPLOYMENT_ID_ANDA'));
  }
};