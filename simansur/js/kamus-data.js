/**
 * ============================================================================
 * SIMANSUR 3316 - DATASET MASTER KAMUS KLASIFIKASI ARSIP BPS (701 KODE)
 * Sumber: kamus gabfas.xlsx (Sudah dinormalisasi untuk Tree View Multi-Level)
 * ============================================================================
 */
const DEFAULT_KAMUS_GABFAS = [
  {
    "kode_gabfas": "KU.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "0",
    "keterangan_fas": "PELAKSANAAN ANGGARAN",
    "kode_ket_lengkap": "KU.000 - PELAKSANAAN ANGGARAN"
  },
  {
    "kode_gabfas": "KU.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "10",
    "keterangan_fas": "Ketentuan/Peraturan Menteri Keuangan Menyangkut Pelaksanaan dan Penatausahaan.",
    "kode_ket_lengkap": "KU.010 - Ketentuan/Peraturan Menteri Keuangan Menyangkut Pelaksanaan dan Penatausahaan."
  },
  {
    "kode_gabfas": "KU.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "100",
    "keterangan_fas": "REALISASI PENDAPATAN / PENERIMAAN NEGARA",
    "kode_ket_lengkap": "KU.100 - REALISASI PENDAPATAN / PENERIMAAN NEGARA"
  },
  {
    "kode_gabfas": "KU.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "110",
    "keterangan_fas": "Surat Setoran Pajak (SSP).",
    "kode_ket_lengkap": "KU.110 - Surat Setoran Pajak (SSP)."
  },
  {
    "kode_gabfas": "KU.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "120",
    "keterangan_fas": "Surat Setoran Bukan Pajak (SSBP).",
    "kode_ket_lengkap": "KU.120 - Surat Setoran Bukan Pajak (SSBP)."
  },
  {
    "kode_gabfas": "KU.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "130",
    "keterangan_fas": "Bukti Penerimaan Bukan Pajak (PNBP).",
    "kode_ket_lengkap": "KU.130 - Bukti Penerimaan Bukan Pajak (PNBP)."
  },
  {
    "kode_gabfas": "KU.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "140",
    "keterangan_fas": "Dana Bagi Hasil yang bersumber dari Pajak:",
    "kode_ket_lengkap": "KU.140 - Dana Bagi Hasil yang bersumber dari Pajak:"
  },
  {
    "kode_gabfas": "KU.141",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "141",
    "keterangan_fas": "Pajak Bumi Bangunan.",
    "kode_ket_lengkap": "KU.141 - Pajak Bumi Bangunan."
  },
  {
    "kode_gabfas": "KU.142",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "142",
    "keterangan_fas": "Bea Perolehan Hak Atas Tanah dan Bangunan (BPHTB).",
    "kode_ket_lengkap": "KU.142 - Bea Perolehan Hak Atas Tanah dan Bangunan (BPHTB)."
  },
  {
    "kode_gabfas": "KU.143",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "143",
    "keterangan_fas": "Pajak Penghasilan (Pph) Pasal 21, 25 dan 29.",
    "kode_ket_lengkap": "KU.143 - Pajak Penghasilan (Pph) Pasal 21, 25 dan 29."
  },
  {
    "kode_gabfas": "KU.150",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "150",
    "keterangan_fas": "Bukti Setor Sisa Anggaran Lebih atau Bukti Setor Pengembalian Belanja (SSPB).",
    "kode_ket_lengkap": "KU.150 - Bukti Setor Sisa Anggaran Lebih atau Bukti Setor Pengembalian Belanja (SSPB)."
  },
  {
    "kode_gabfas": "KU.160",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "160",
    "keterangan_fas": "Bunga dan/ atau Jasa Giro pada Bank.",
    "kode_ket_lengkap": "KU.160 - Bunga dan/ atau Jasa Giro pada Bank."
  },
  {
    "kode_gabfas": "KU.170",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "170",
    "keterangan_fas": "Piutang Negara.",
    "kode_ket_lengkap": "KU.170 - Piutang Negara."
  },
  {
    "kode_gabfas": "KU.180",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "180",
    "keterangan_fas": "Pengelolaan Investasi dan Penyertaan Modal.",
    "kode_ket_lengkap": "KU.180 - Pengelolaan Investasi dan Penyertaan Modal."
  },
  {
    "kode_gabfas": "KU.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "200",
    "keterangan_fas": "PENGELOLAAN PERBENDAHARAAN",
    "kode_ket_lengkap": "KU.200 - PENGELOLAAN PERBENDAHARAAN"
  },
  {
    "kode_gabfas": "KU.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "210",
    "keterangan_fas": "Pejabat Penguji dan Penandatanganan SPM.",
    "kode_ket_lengkap": "KU.210 - Pejabat Penguji dan Penandatanganan SPM."
  },
  {
    "kode_gabfas": "KU.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "220",
    "keterangan_fas": "Bendahara Penerimaan.",
    "kode_ket_lengkap": "KU.220 - Bendahara Penerimaan."
  },
  {
    "kode_gabfas": "KU.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "230",
    "keterangan_fas": "Bendahara Pengeluaran.",
    "kode_ket_lengkap": "KU.230 - Bendahara Pengeluaran."
  },
  {
    "kode_gabfas": "KU.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "240",
    "keterangan_fas": "Kartu Pengawasan Pembayaran Penghasilan Pegawai (KP4).",
    "kode_ket_lengkap": "KU.240 - Kartu Pengawasan Pembayaran Penghasilan Pegawai (KP4)."
  },
  {
    "kode_gabfas": "KU.250",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "250",
    "keterangan_fas": "Pengembalian Belanja.",
    "kode_ket_lengkap": "KU.250 - Pengembalian Belanja."
  },
  {
    "kode_gabfas": "KU.260",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "260",
    "keterangan_fas": "Pembukuan Anggaran:",
    "kode_ket_lengkap": "KU.260 - Pembukuan Anggaran:"
  },
  {
    "kode_gabfas": "KU.261",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "261",
    "keterangan_fas": "Buku Kas Umum (BKU).",
    "kode_ket_lengkap": "KU.261 - Buku Kas Umum (BKU)."
  },
  {
    "kode_gabfas": "KU.262",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "262",
    "keterangan_fas": "Buku Kas Pembantu.",
    "kode_ket_lengkap": "KU.262 - Buku Kas Pembantu."
  },
  {
    "kode_gabfas": "KU.263",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "263",
    "keterangan_fas": "Kartu Realisasi Anggaran dan Pengawasan Realisasi Anggaran.",
    "kode_ket_lengkap": "KU.263 - Kartu Realisasi Anggaran dan Pengawasan Realisasi Anggaran."
  },
  {
    "kode_gabfas": "KU.270",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "270",
    "keterangan_fas": "Berita Acara Pemeriksanaan Kas.",
    "kode_ket_lengkap": "KU.270 - Berita Acara Pemeriksanaan Kas."
  },
  {
    "kode_gabfas": "KU.280",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "280",
    "keterangan_fas": "Daftar Gaji/ Kartu Gaji.",
    "kode_ket_lengkap": "KU.280 - Daftar Gaji/ Kartu Gaji."
  },
  {
    "kode_gabfas": "KU.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "300",
    "keterangan_fas": "PENGELUARAN ANGGARAN",
    "kode_ket_lengkap": "KU.300 - PENGELUARAN ANGGARAN"
  },
  {
    "kode_gabfas": "KU.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "310",
    "keterangan_fas": "Belanja Bahan.",
    "kode_ket_lengkap": "KU.310 - Belanja Bahan."
  },
  {
    "kode_gabfas": "KU.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "320",
    "keterangan_fas": "Belanja Barang.",
    "kode_ket_lengkap": "KU.320 - Belanja Barang."
  },
  {
    "kode_gabfas": "KU.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "330",
    "keterangan_fas": "Belanja Jasa (Konsultan, Profesi).",
    "kode_ket_lengkap": "KU.330 - Belanja Jasa (Konsultan, Profesi)."
  },
  {
    "kode_gabfas": "KU.340",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "340",
    "keterangan_fas": "Belanja Perjalanan.",
    "kode_ket_lengkap": "KU.340 - Belanja Perjalanan."
  },
  {
    "kode_gabfas": "KU.350",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "350",
    "keterangan_fas": "Belanja Pegawai.",
    "kode_ket_lengkap": "KU.350 - Belanja Pegawai."
  },
  {
    "kode_gabfas": "KU.360",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "360",
    "keterangan_fas": "Belanja Paket Meeting Dalam Kota.",
    "kode_ket_lengkap": "KU.360 - Belanja Paket Meeting Dalam Kota."
  },
  {
    "kode_gabfas": "KU.370",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "370",
    "keterangan_fas": "Belanja Paket Meeting Luar Kota.",
    "kode_ket_lengkap": "KU.370 - Belanja Paket Meeting Luar Kota."
  },
  {
    "kode_gabfas": "KU.380",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "380",
    "keterangan_fas": "Belanja Akun Kombinasi.",
    "kode_ket_lengkap": "KU.380 - Belanja Akun Kombinasi."
  },
  {
    "kode_gabfas": "KU.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "400",
    "keterangan_fas": "VERIFIKASI ANGGARAN",
    "kode_ket_lengkap": "KU.400 - VERIFIKASI ANGGARAN"
  },
  {
    "kode_gabfas": "KU.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "410",
    "keterangan_fas": "Surat Permintaan Pembayaran (SPP) beserta lampirannya.",
    "kode_ket_lengkap": "KU.410 - Surat Permintaan Pembayaran (SPP) beserta lampirannya."
  },
  {
    "kode_gabfas": "KU.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "420",
    "keterangan_fas": "Surat Perintah Membayar (SPM), Surat perintah Pencairan dana (SP2D).",
    "kode_ket_lengkap": "KU.420 - Surat Perintah Membayar (SPM), Surat perintah Pencairan dana (SP2D)."
  },
  {
    "kode_gabfas": "KU.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "500",
    "keterangan_fas": "PELAPORAN",
    "kode_ket_lengkap": "KU.500 - PELAPORAN"
  },
  {
    "kode_gabfas": "KU.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "510",
    "keterangan_fas": "Akuntansi Keuangan:",
    "kode_ket_lengkap": "KU.510 - Akuntansi Keuangan:"
  },
  {
    "kode_gabfas": "KU.511",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "511",
    "keterangan_fas": "Berita Acara Pemeriksaan Kas",
    "kode_ket_lengkap": "KU.511 - Berita Acara Pemeriksaan Kas"
  },
  {
    "kode_gabfas": "KU.512",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "512",
    "keterangan_fas": "Kas/Register Penutupan Kas.",
    "kode_ket_lengkap": "KU.512 - Kas/Register Penutupan Kas."
  },
  {
    "kode_gabfas": "KU.513",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "513",
    "keterangan_fas": "Laporan Pendapatan Negara.",
    "kode_ket_lengkap": "KU.513 - Laporan Pendapatan Negara."
  },
  {
    "kode_gabfas": "KU.514",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "514",
    "keterangan_fas": "Arsip Data Komputer (ADK).",
    "kode_ket_lengkap": "KU.514 - Arsip Data Komputer (ADK)."
  },
  {
    "kode_gabfas": "KU.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "520",
    "keterangan_fas": "Pengumpulan, Pemantauan, Evaluasi dan Laporan Keuangan:",
    "kode_ket_lengkap": "KU.520 - Pengumpulan, Pemantauan, Evaluasi dan Laporan Keuangan:"
  },
  {
    "kode_gabfas": "KU.521",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "521",
    "keterangan_fas": "Keadaan Kredit Anggaran (LKKA) Bulanan/ Triwulanan / Semesteran",
    "kode_ket_lengkap": "KU.521 - Keadaan Kredit Anggaran (LKKA) Bulanan/ Triwulanan / Semesteran"
  },
  {
    "kode_gabfas": "KU.521.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "521.a",
    "keterangan_fas": "a. Laporan Realisasi Anggaran (RKA);",
    "kode_ket_lengkap": "KU.521.a - a. Laporan Realisasi Anggaran (RKA);"
  },
  {
    "kode_gabfas": "KU.521.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "521.b",
    "keterangan_fas": "b. Neraca;",
    "kode_ket_lengkap": "KU.521.b - b. Neraca;"
  },
  {
    "kode_gabfas": "KU.521.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "521.c",
    "keterangan_fas": "c. Laporan Arus Kas;",
    "kode_ket_lengkap": "KU.521.c - c. Laporan Arus Kas;"
  },
  {
    "kode_gabfas": "KU.521.d",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "521.d",
    "keterangan_fas": "d. Catatan Atas Laporan Keuangan (CALK)",
    "kode_ket_lengkap": "KU.521.d - d. Catatan Atas Laporan Keuangan (CALK)"
  },
  {
    "kode_gabfas": "KU.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "530",
    "keterangan_fas": "Rekonsiliasi Data Laporan Keuangan.",
    "kode_ket_lengkap": "KU.530 - Rekonsiliasi Data Laporan Keuangan."
  },
  {
    "kode_gabfas": "KU.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "600",
    "keterangan_fas": "BANTUAN PINJAMAN LUAR NEGERI",
    "kode_ket_lengkap": "KU.600 - BANTUAN PINJAMAN LUAR NEGERI"
  },
  {
    "kode_gabfas": "KU.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "610",
    "keterangan_fas": "Permohonan Pinjaman Luar Negeri (Blue Book).",
    "kode_ket_lengkap": "KU.610 - Permohonan Pinjaman Luar Negeri (Blue Book)."
  },
  {
    "kode_gabfas": "KU.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "620",
    "keterangan_fas": "Dokumen Kesanggupan negara donor (Gray Book).",
    "kode_ket_lengkap": "KU.620 - Dokumen Kesanggupan negara donor (Gray Book)."
  },
  {
    "kode_gabfas": "KU.630",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "630",
    "keterangan_fas": "Memorandum of Understand (MOU) dan dokumen sejenisnya.",
    "kode_ket_lengkap": "KU.630 - Memorandum of Understand (MOU) dan dokumen sejenisnya."
  },
  {
    "kode_gabfas": "KU.640",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "640",
    "keterangan_fas": "Loan Agreement Pinjaman/Hibah Luar Negeri (PHLN), legal opinion, surat-menyurat dengan lender, konsultan.",
    "kode_ket_lengkap": "KU.640 - Loan Agreement Pinjaman/Hibah Luar Negeri (PHLN), legal opinion, surat-menyurat dengan lender, konsultan."
  },
  {
    "kode_gabfas": "KU.650",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "650",
    "keterangan_fas": "Alokasi dan Relokasi Penggunaan Dana Pinjaman/Hibah Luar Negeri.",
    "kode_ket_lengkap": "KU.650 - Alokasi dan Relokasi Penggunaan Dana Pinjaman/Hibah Luar Negeri."
  },
  {
    "kode_gabfas": "KU.660",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "660",
    "keterangan_fas": "Penarikan Dana Bantuan Luar Negeri (BLN).",
    "kode_ket_lengkap": "KU.660 - Penarikan Dana Bantuan Luar Negeri (BLN)."
  },
  {
    "kode_gabfas": "KU.661",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "661",
    "keterangan_fas": "Aplikasi Penarikan Dana Bantuan Luar Negeri (BLN) berikut lampirannya:",
    "kode_ket_lengkap": "KU.661 - Aplikasi Penarikan Dana Bantuan Luar Negeri (BLN) berikut lampirannya:"
  },
  {
    "kode_gabfas": "KU.661.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "661.a",
    "keterangan_fas": "a. Reimbursment;",
    "kode_ket_lengkap": "KU.661.a - a. Reimbursment;"
  },
  {
    "kode_gabfas": "KU.661.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "661.b",
    "keterangan_fas": "b. Direct Payment/ Transfer Procedure;",
    "kode_ket_lengkap": "KU.661.b - b. Direct Payment/ Transfer Procedure;"
  },
  {
    "kode_gabfas": "KU.661.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "661.c",
    "keterangan_fas": "c. Special Comitment/L/C Opening;",
    "kode_ket_lengkap": "KU.661.c - c. Special Comitment/L/C Opening;"
  },
  {
    "kode_gabfas": "KU.661.d",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "661.d",
    "keterangan_fas": "d. Special Account/Imprest Fund.",
    "kode_ket_lengkap": "KU.661.d - d. Special Account/Imprest Fund."
  },
  {
    "kode_gabfas": "KU.662",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "662",
    "keterangan_fas": "Otorisasi Penarikan Dana (Payment Advice).",
    "kode_ket_lengkap": "KU.662 - Otorisasi Penarikan Dana (Payment Advice)."
  },
  {
    "kode_gabfas": "KU.663",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "663",
    "keterangan_fas": "Replenisment (permintaan penarikan dana dari negara donor) meliputi:",
    "kode_ket_lengkap": "KU.663 - Replenisment (permintaan penarikan dana dari negara donor) meliputi:"
  },
  {
    "kode_gabfas": "KU.663.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "663.a",
    "keterangan_fas": "a. No Objection Letter (NOL);",
    "kode_ket_lengkap": "KU.663.a - a. No Objection Letter (NOL);"
  },
  {
    "kode_gabfas": "KU.663.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "663.b",
    "keterangan_fas": "b. Notification of Contract;",
    "kode_ket_lengkap": "KU.663.b - b. Notification of Contract;"
  },
  {
    "kode_gabfas": "KU.663.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "663.c",
    "keterangan_fas": "c. Withdrawal Authorization (WA);",
    "kode_ket_lengkap": "KU.663.c - c. Withdrawal Authorization (WA);"
  },
  {
    "kode_gabfas": "KU.663.d",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "663.d",
    "keterangan_fas": "d. Statement of Expenditur (SE).",
    "kode_ket_lengkap": "KU.663.d - d. Statement of Expenditur (SE)."
  },
  {
    "kode_gabfas": "KU.670",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "670",
    "keterangan_fas": "Realisasi Pencairan Dana Bantuan Luar Negeri:",
    "kode_ket_lengkap": "KU.670 - Realisasi Pencairan Dana Bantuan Luar Negeri:"
  },
  {
    "kode_gabfas": "KU.670.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "670.a",
    "keterangan_fas": "a. Surat Perintah Pencairan Dana (SP2D)",
    "kode_ket_lengkap": "KU.670.a - a. Surat Perintah Pencairan Dana (SP2D)"
  },
  {
    "kode_gabfas": "KU.670.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "670.b",
    "keterangan_fas": "b. SPM beserta lampirannya: SPP, Kontrak, BA dan data pendukung lainnya.",
    "kode_ket_lengkap": "KU.670.b - b. SPM beserta lampirannya: SPP, Kontrak, BA dan data pendukung lainnya."
  },
  {
    "kode_gabfas": "KU.680",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "680",
    "keterangan_fas": "Ketentuan/ Peraturan yang Menyangkut Bantuan/ Pinjaman Luar Negeri.",
    "kode_ket_lengkap": "KU.680 - Ketentuan/ Peraturan yang Menyangkut Bantuan/ Pinjaman Luar Negeri."
  },
  {
    "kode_gabfas": "KU.690",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "690",
    "keterangan_fas": "Laporan-Laporan Pelaksanaan Bantuan/ Pinjaman Luar Negeri.",
    "kode_ket_lengkap": "KU.690 - Laporan-Laporan Pelaksanaan Bantuan/ Pinjaman Luar Negeri."
  },
  {
    "kode_gabfas": "KU.691",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "691",
    "keterangan_fas": "StaffAppraisal Report.",
    "kode_ket_lengkap": "KU.691 - StaffAppraisal Report."
  },
  {
    "kode_gabfas": "KU.692",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "692",
    "keterangan_fas": "Report/ Laporan yang terdiri dari:",
    "kode_ket_lengkap": "KU.692 - Report/ Laporan yang terdiri dari:"
  },
  {
    "kode_gabfas": "KU.692.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "692.a",
    "keterangan_fas": "a. Progress Report;",
    "kode_ket_lengkap": "KU.692.a - a. Progress Report;"
  },
  {
    "kode_gabfas": "KU.692.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "692.b",
    "keterangan_fas": "b. Monthly Report;",
    "kode_ket_lengkap": "KU.692.b - b. Monthly Report;"
  },
  {
    "kode_gabfas": "KU.692.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "692.c",
    "keterangan_fas": "c. Quartely Report.",
    "kode_ket_lengkap": "KU.692.c - c. Quartely Report."
  },
  {
    "kode_gabfas": "KU.693",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "693",
    "keterangan_fas": "Laporan Hutang Negara:",
    "kode_ket_lengkap": "KU.693 - Laporan Hutang Negara:"
  },
  {
    "kode_gabfas": "KU.693.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "693.a",
    "keterangan_fas": "a. Laporan Pembayaran Hutang Negara;",
    "kode_ket_lengkap": "KU.693.a - a. Laporan Pembayaran Hutang Negara;"
  },
  {
    "kode_gabfas": "KU.693.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "693.b",
    "keterangan_fas": "b. Laporan Posisi Hutang Negara.",
    "kode_ket_lengkap": "KU.693.b - b. Laporan Posisi Hutang Negara."
  },
  {
    "kode_gabfas": "KU.694",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "694",
    "keterangan_fas": "Completion Report/Annual Report.",
    "kode_ket_lengkap": "KU.694 - Completion Report/Annual Report."
  },
  {
    "kode_gabfas": "KU.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "700",
    "keterangan_fas": "PENGELOLA APBN / DANA PINJAMAN / HIBAH LUAR NEGERI (PHLN)",
    "kode_ket_lengkap": "KU.700 - PENGELOLA APBN / DANA PINJAMAN / HIBAH LUAR NEGERI (PHLN)"
  },
  {
    "kode_gabfas": "KU.710",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "710",
    "keterangan_fas": "Keputusan Kepala BPS tentang Penetapan:",
    "kode_ket_lengkap": "KU.710 - Keputusan Kepala BPS tentang Penetapan:"
  },
  {
    "kode_gabfas": "KU.711",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "711",
    "keterangan_fas": "Kuasa Pengguna Anggaran (KPA), Pejabat Pembuat Komitmen (PPK);",
    "kode_ket_lengkap": "KU.711 - Kuasa Pengguna Anggaran (KPA), Pejabat Pembuat Komitmen (PPK);"
  },
  {
    "kode_gabfas": "KU.712",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "712",
    "keterangan_fas": "Pejabat Pembuat Daftar Gaji ;",
    "kode_ket_lengkap": "KU.712 - Pejabat Pembuat Daftar Gaji ;"
  },
  {
    "kode_gabfas": "KU.713",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "713",
    "keterangan_fas": "Penandatangan SPM•,",
    "kode_ket_lengkap": "KU.713 - Penandatangan SPM•,"
  },
  {
    "kode_gabfas": "KU.714",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "714",
    "keterangan_fas": "Bendahara Penerimaan/ Pengeluaran, Pengelola Barang.",
    "kode_ket_lengkap": "KU.714 - Bendahara Penerimaan/ Pengeluaran, Pengelola Barang."
  },
  {
    "kode_gabfas": "KU.800",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "800",
    "keterangan_fas": "SISTEM AKUNTANSI INSTANSI (SAI)",
    "kode_ket_lengkap": "KU.800 - SISTEM AKUNTANSI INSTANSI (SAI)"
  },
  {
    "kode_gabfas": "KU.810",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "810",
    "keterangan_fas": "Manual Implementasi Sistem Akuntansi Instansi (SAI).",
    "kode_ket_lengkap": "KU.810 - Manual Implementasi Sistem Akuntansi Instansi (SAI)."
  },
  {
    "kode_gabfas": "KU.820",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "820",
    "keterangan_fas": "Arsip Data Komputer dan Berita Acara Rekonsiliasi.",
    "kode_ket_lengkap": "KU.820 - Arsip Data Komputer dan Berita Acara Rekonsiliasi."
  },
  {
    "kode_gabfas": "KU.830.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "830.a",
    "keterangan_fas": "a. Daftar Transaksi (DT), Pengeluaran (PK), Penerimaan (PN).",
    "kode_ket_lengkap": "KU.830.a - a. Daftar Transaksi (DT), Pengeluaran (PK), Penerimaan (PN)."
  },
  {
    "kode_gabfas": "KU.830.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "830.b",
    "keterangan_fas": "b. Dokumen Sumber (DS), Bukti Jurnal (BJ) Surat Tanda Setor (STS).",
    "kode_ket_lengkap": "KU.830.b - b. Dokumen Sumber (DS), Bukti Jurnal (BJ) Surat Tanda Setor (STS)."
  },
  {
    "kode_gabfas": "KU.830.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "830.c",
    "keterangan_fas": "c. Surat Setor Bukan Pajak (SSBP), Surat Perintah Pencairan Dana (SP2D).",
    "kode_ket_lengkap": "KU.830.c - c. Surat Setor Bukan Pajak (SSBP), Surat Perintah Pencairan Dana (SP2D)."
  },
  {
    "kode_gabfas": "KU.830.d",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "830.d",
    "keterangan_fas": "d. SPM dalam Daftar Ringkasan Pengembalian dan Potongan dari Pengeluaran (SPDR).",
    "kode_ket_lengkap": "KU.830.d - d. SPM dalam Daftar Ringkasan Pengembalian dan Potongan dari Pengeluaran (SPDR)."
  },
  {
    "kode_gabfas": "KU.840",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "840",
    "keterangan_fas": "Listing (Daftar Rekaman Penerimaan) Buku Temuan dan Tindakan Lain (SAI).",
    "kode_ket_lengkap": "KU.840 - Listing (Daftar Rekaman Penerimaan) Buku Temuan dan Tindakan Lain (SAI)."
  },
  {
    "kode_gabfas": "KU.850",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "850",
    "keterangan_fas": "Laporan Realisasi Bulanan SAI.",
    "kode_ket_lengkap": "KU.850 - Laporan Realisasi Bulanan SAI."
  },
  {
    "kode_gabfas": "KU.860",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "860",
    "keterangan_fas": "Laporan Realisasi Triwulanan SAI dari Unit Akuntansi Wilayah (UAW) dan Gabungan semua UAW/ Unit Akuntansi Kantor Pusat Instansi (UAKPI).",
    "kode_ket_lengkap": "KU.860 - Laporan Realisasi Triwulanan SAI dari Unit Akuntansi Wilayah (UAW) dan Gabungan semua UAW/ Unit Akuntansi Kantor Pusat Instansi (UAKPI)."
  },
  {
    "kode_gabfas": "KU.900",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "900",
    "keterangan_fas": "PERTANGGUNGJAWABAN KEUANGAN NEGARA",
    "kode_ket_lengkap": "KU.900 - PERTANGGUNGJAWABAN KEUANGAN NEGARA"
  },
  {
    "kode_gabfas": "KU.910",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "910",
    "keterangan_fas": "Laporan Hasil Pemeriksaan atas Laporan Keuangan oleh BPK RI.",
    "kode_ket_lengkap": "KU.910 - Laporan Hasil Pemeriksaan atas Laporan Keuangan oleh BPK RI."
  },
  {
    "kode_gabfas": "KU.920",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "920",
    "keterangan_fas": "Hasil Pengawasan dan Pemeriksaan Internal.",
    "kode_ket_lengkap": "KU.920 - Hasil Pengawasan dan Pemeriksaan Internal."
  },
  {
    "kode_gabfas": "KU.930",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "930",
    "keterangan_fas": "Laporan Aparat Pemeriksa Fungsional:",
    "kode_ket_lengkap": "KU.930 - Laporan Aparat Pemeriksa Fungsional:"
  },
  {
    "kode_gabfas": "KU.931",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "931",
    "keterangan_fas": "Laporan Hasil Pemeriksaan (LHP).",
    "kode_ket_lengkap": "KU.931 - Laporan Hasil Pemeriksaan (LHP)."
  },
  {
    "kode_gabfas": "KU.932",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "932",
    "keterangan_fas": "Memorandum Hasil Pemeriksaaan (MHP).",
    "kode_ket_lengkap": "KU.932 - Memorandum Hasil Pemeriksaaan (MHP)."
  },
  {
    "kode_gabfas": "KU.933",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "933",
    "keterangan_fas": "Tindak Lanjut/Tanggapan LHP.",
    "kode_ket_lengkap": "KU.933 - Tindak Lanjut/Tanggapan LHP."
  },
  {
    "kode_gabfas": "KU.940",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "940",
    "keterangan_fas": "Dokumentasi Penyelesaian Keuangan Negara:",
    "kode_ket_lengkap": "KU.940 - Dokumentasi Penyelesaian Keuangan Negara:"
  },
  {
    "kode_gabfas": "KU.941",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "941",
    "keterangan_fas": "Tuntutan Perbendaharaan.",
    "kode_ket_lengkap": "KU.941 - Tuntutan Perbendaharaan."
  },
  {
    "kode_gabfas": "KU.942",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KU - PELAKSANA ANGGARAN",
    "kode_depan": "KU",
    "kode_belakang": "942",
    "keterangan_fas": "Tuntutan Ganti Rugi.",
    "kode_ket_lengkap": "KU.942 - Tuntutan Ganti Rugi."
  },
  {
    "kode_gabfas": "KP.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "0",
    "keterangan_fas": "FORMASI PEGAWAI",
    "kode_ket_lengkap": "KP.0 - FORMASI PEGAWAI"
  },
  {
    "kode_gabfas": "KP.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "10",
    "keterangan_fas": "Usulan dari Unit Kerja.",
    "kode_ket_lengkap": "KP.010 - Usulan dari Unit Kerja."
  },
  {
    "kode_gabfas": "KP.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "20",
    "keterangan_fas": "Usulan Permintaan Formasi kepada Menpan dan Kepala BKN.",
    "kode_ket_lengkap": "KP.020 - Usulan Permintaan Formasi kepada Menpan dan Kepala BKN."
  },
  {
    "kode_gabfas": "KP.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "30",
    "keterangan_fas": "Persetujuan Menpan.",
    "kode_ket_lengkap": "KP.030 - Persetujuan Menpan."
  },
  {
    "kode_gabfas": "KP.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "40",
    "keterangan_fas": "Penetapan Formasi.",
    "kode_ket_lengkap": "KP.040 - Penetapan Formasi."
  },
  {
    "kode_gabfas": "KP.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "50",
    "keterangan_fas": "Penetapan Formasi Khusus.",
    "kode_ket_lengkap": "KP.050 - Penetapan Formasi Khusus."
  },
  {
    "kode_gabfas": "KP.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "100",
    "keterangan_fas": "PENGADAAN DAN PENGANGKATAN PEGAWAI",
    "kode_ket_lengkap": "KP.100 - PENGADAAN DAN PENGANGKATAN PEGAWAI"
  },
  {
    "kode_gabfas": "KP.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "110",
    "keterangan_fas": "Proses Penerimaan Pegawai:",
    "kode_ket_lengkap": "KP.110 - Proses Penerimaan Pegawai:"
  },
  {
    "kode_gabfas": "KP.111",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "111",
    "keterangan_fas": "Pengumuman.",
    "kode_ket_lengkap": "KP.111 - Pengumuman."
  },
  {
    "kode_gabfas": "KP.112",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "112",
    "keterangan_fas": "Seleksi Administrasi.",
    "kode_ket_lengkap": "KP.112 - Seleksi Administrasi."
  },
  {
    "kode_gabfas": "KP.113",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "113",
    "keterangan_fas": "Pemanggilan Peserta Tes.",
    "kode_ket_lengkap": "KP.113 - Pemanggilan Peserta Tes."
  },
  {
    "kode_gabfas": "KP.114",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "114",
    "keterangan_fas": "Pelaksanaan Ujian (tertulis, psikotes, wawancara).",
    "kode_ket_lengkap": "KP.114 - Pelaksanaan Ujian (tertulis, psikotes, wawancara)."
  },
  {
    "kode_gabfas": "KP.115",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "115",
    "keterangan_fas": "Keputusan Hasil Ujian.",
    "kode_ket_lengkap": "KP.115 - Keputusan Hasil Ujian."
  },
  {
    "kode_gabfas": "KP.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "120",
    "keterangan_fas": "Penetapan Pengumuman Kelulusan.",
    "kode_ket_lengkap": "KP.120 - Penetapan Pengumuman Kelulusan."
  },
  {
    "kode_gabfas": "KP.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "130",
    "keterangan_fas": "Berkas Lamaran yang Tidak Diterima.",
    "kode_ket_lengkap": "KP.130 - Berkas Lamaran yang Tidak Diterima."
  },
  {
    "kode_gabfas": "KP.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "140",
    "keterangan_fas": "Nota Usul dan Kelengkapan Penetapan NIP.",
    "kode_ket_lengkap": "KP.140 - Nota Usul dan Kelengkapan Penetapan NIP."
  },
  {
    "kode_gabfas": "KP.150",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "150",
    "keterangan_fas": "Nota Usul Pengangkatan CPNS menjadi PNS.",
    "kode_ket_lengkap": "KP.150 - Nota Usul Pengangkatan CPNS menjadi PNS."
  },
  {
    "kode_gabfas": "KP.160",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "160",
    "keterangan_fas": "Nota Usul Pengangkatan CPNS menjadi PNS Lebih 2 Tahun.",
    "kode_ket_lengkap": "KP.160 - Nota Usul Pengangkatan CPNS menjadi PNS Lebih 2 Tahun."
  },
  {
    "kode_gabfas": "KP.170",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "170",
    "keterangan_fas": "SK CPNS/PNS Kolektif.",
    "kode_ket_lengkap": "KP.170 - SK CPNS/PNS Kolektif."
  },
  {
    "kode_gabfas": "KP.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "200",
    "keterangan_fas": "BERKAS PEGAWAI TIDAK TETAP/MITRA STATISTIK",
    "kode_ket_lengkap": "KP.200 - BERKAS PEGAWAI TIDAK TETAP/MITRA STATISTIK"
  },
  {
    "kode_gabfas": "KP.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "300",
    "keterangan_fas": "PEMBINAAN KARIR PEGAWAI",
    "kode_ket_lengkap": "KP.300 - PEMBINAAN KARIR PEGAWAI"
  },
  {
    "kode_gabfas": "KP.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "310",
    "keterangan_fas": "Diklat Kursus/Tugas Belajar/Ujian Dinas/lzin Belajar Pegawai:",
    "kode_ket_lengkap": "KP.310 - Diklat Kursus/Tugas Belajar/Ujian Dinas/lzin Belajar Pegawai:"
  },
  {
    "kode_gabfas": "KP.311",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "311",
    "keterangan_fas": "Surat Perintah/Surat Tugas/ SK/ Surat Izin.",
    "kode_ket_lengkap": "KP.311 - Surat Perintah/Surat Tugas/ SK/ Surat Izin."
  },
  {
    "kode_gabfas": "KP.312",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "312",
    "keterangan_fas": "Laporan Kegiatan Pengembangan Diri.",
    "kode_ket_lengkap": "KP.312 - Laporan Kegiatan Pengembangan Diri."
  },
  {
    "kode_gabfas": "KP.313",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "313",
    "keterangan_fas": "Surat Tanda Tamat Pendidikan dan Pelatihan.",
    "kode_ket_lengkap": "KP.313 - Surat Tanda Tamat Pendidikan dan Pelatihan."
  },
  {
    "kode_gabfas": "KP.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "320",
    "keterangan_fas": "Ujian Kompetensi",
    "kode_ket_lengkap": "KP.320 - Ujian Kompetensi"
  },
  {
    "kode_gabfas": "KP.321",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "321",
    "keterangan_fas": "Assesment Tes Pegawai.",
    "kode_ket_lengkap": "KP.321 - Assesment Tes Pegawai."
  },
  {
    "kode_gabfas": "KP.322",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "322",
    "keterangan_fas": "Pemetaan/Mapping Talent Pegawai.",
    "kode_ket_lengkap": "KP.322 - Pemetaan/Mapping Talent Pegawai."
  },
  {
    "kode_gabfas": "KP.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "330",
    "keterangan_fas": "Daftar Penilaian Pelaksanaan Pekerjaan (DP3) dan Sasaran Kinerja Pegawai (SKP).",
    "kode_ket_lengkap": "KP.330 - Daftar Penilaian Pelaksanaan Pekerjaan (DP3) dan Sasaran Kinerja Pegawai (SKP)."
  },
  {
    "kode_gabfas": "KP.340",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "340",
    "keterangan_fas": "Pakta Integritas Pegawai.",
    "kode_ket_lengkap": "KP.340 - Pakta Integritas Pegawai."
  },
  {
    "kode_gabfas": "KP.350",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "350",
    "keterangan_fas": "Laporan Hasil Kekayaan Penyelenggaraan Negara (LHKPN).",
    "kode_ket_lengkap": "KP.350 - Laporan Hasil Kekayaan Penyelenggaraan Negara (LHKPN)."
  },
  {
    "kode_gabfas": "KP.360",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "360",
    "keterangan_fas": "Daftar Usul Penetapan Angka Kredit Fungsional.",
    "kode_ket_lengkap": "KP.360 - Daftar Usul Penetapan Angka Kredit Fungsional."
  },
  {
    "kode_gabfas": "KP.370",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "370",
    "keterangan_fas": "Disiplin Pegawai:",
    "kode_ket_lengkap": "KP.370 - Disiplin Pegawai:"
  },
  {
    "kode_gabfas": "KP.371",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "371",
    "keterangan_fas": "Daftar Hadir.",
    "kode_ket_lengkap": "KP.371 - Daftar Hadir."
  },
  {
    "kode_gabfas": "KP.372",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "372",
    "keterangan_fas": "Rekapitulasi Daftar Hadir.",
    "kode_ket_lengkap": "KP.372 - Rekapitulasi Daftar Hadir."
  },
  {
    "kode_gabfas": "KP.380",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "380",
    "keterangan_fas": "Berkas Hukuman Disiplin.",
    "kode_ket_lengkap": "KP.380 - Berkas Hukuman Disiplin."
  },
  {
    "kode_gabfas": "KP.390",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "390",
    "keterangan_fas": "Penghargaan dan Tanda Jasa (Satya Lencana/Bintang Jasa).",
    "kode_ket_lengkap": "KP.390 - Penghargaan dan Tanda Jasa (Satya Lencana/Bintang Jasa)."
  },
  {
    "kode_gabfas": "KP.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "400",
    "keterangan_fas": "PENYELESAIAN PENGELOLAAN KEBERATAN PEGAWAI",
    "kode_ket_lengkap": "KP.400 - PENYELESAIAN PENGELOLAAN KEBERATAN PEGAWAI"
  },
  {
    "kode_gabfas": "KP.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "500",
    "keterangan_fas": "MUTASI PEGAWAI",
    "kode_ket_lengkap": "KP.500 - MUTASI PEGAWAI"
  },
  {
    "kode_gabfas": "KP.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "510",
    "keterangan_fas": "Alih Status, Pindah Instansi, Pindah Wilayah Kerja, Diperbantukan, Dipekerjakan, Penugasan Sementara, Mutasi Antar Perwakilan, Mutasi ke dan dari perwakilan Sementara, Mutasi Antar Unit.",
    "kode_ket_lengkap": "KP.510 - Alih Status, Pindah Instansi, Pindah Wilayah Kerja, Diperbantukan, Dipekerjakan, Penugasan Sementara, Mutasi Antar Perwakilan, Mutasi ke dan dari perwakilan Sementara, Mutasi Antar Unit."
  },
  {
    "kode_gabfas": "KP.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "520",
    "keterangan_fas": "Nota Persetujuan/Pertimbangan Kepala BKN.",
    "kode_ket_lengkap": "KP.520 - Nota Persetujuan/Pertimbangan Kepala BKN."
  },
  {
    "kode_gabfas": "KP.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "530",
    "keterangan_fas": "Mutasi Keluarga:",
    "kode_ket_lengkap": "KP.530 - Mutasi Keluarga:"
  },
  {
    "kode_gabfas": "KP.531",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "531",
    "keterangan_fas": "Surat Izin Pernikahan/ Perceraian.",
    "kode_ket_lengkap": "KP.531 - Surat Izin Pernikahan/ Perceraian."
  },
  {
    "kode_gabfas": "KP.532",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "532",
    "keterangan_fas": "Surat Penolakan Izin Pernikahan/Perceraian.",
    "kode_ket_lengkap": "KP.532 - Surat Penolakan Izin Pernikahan/Perceraian."
  },
  {
    "kode_gabfas": "KP.533",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "533",
    "keterangan_fas": "Akte Nikah/ Cerai.",
    "kode_ket_lengkap": "KP.533 - Akte Nikah/ Cerai."
  },
  {
    "kode_gabfas": "KP.534",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "534",
    "keterangan_fas": "Surat Keterangan Meninggal Dunia.",
    "kode_ket_lengkap": "KP.534 - Surat Keterangan Meninggal Dunia."
  },
  {
    "kode_gabfas": "KP.540",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "540",
    "keterangan_fas": "Usul Kenaikan Pangkat/Golongan/Jabatan.",
    "kode_ket_lengkap": "KP.540 - Usul Kenaikan Pangkat/Golongan/Jabatan."
  },
  {
    "kode_gabfas": "KP.550",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "550",
    "keterangan_fas": "Usul Pengangkatan dan Pemberhentian dalam Jabatan Struktural/ Fungsional.",
    "kode_ket_lengkap": "KP.550 - Usul Pengangkatan dan Pemberhentian dalam Jabatan Struktural/ Fungsional."
  },
  {
    "kode_gabfas": "KP.560",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "560",
    "keterangan_fas": "Usul Penetapan Perubahan Data Dasar/ Status/ Kedudukan Hukum Pegawai.",
    "kode_ket_lengkap": "KP.560 - Usul Penetapan Perubahan Data Dasar/ Status/ Kedudukan Hukum Pegawai."
  },
  {
    "kode_gabfas": "KP.570",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "570",
    "keterangan_fas": "Peninjauan Masa Kerja.",
    "kode_ket_lengkap": "KP.570 - Peninjauan Masa Kerja."
  },
  {
    "kode_gabfas": "KP.580",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "580",
    "keterangan_fas": "Berkas Baperjakat.",
    "kode_ket_lengkap": "KP.580 - Berkas Baperjakat."
  },
  {
    "kode_gabfas": "KP.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "600",
    "keterangan_fas": "ADMINISTRASI PEGAWAI",
    "kode_ket_lengkap": "KP.600 - ADMINISTRASI PEGAWAI"
  },
  {
    "kode_gabfas": "KP.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "610",
    "keterangan_fas": "Dokumentasi Identitas Pegawai:",
    "kode_ket_lengkap": "KP.610 - Dokumentasi Identitas Pegawai:"
  },
  {
    "kode_gabfas": "KP.611",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "611",
    "keterangan_fas": "Usul Penetapan Karpeg/KPE/Karis/Karsu.",
    "kode_ket_lengkap": "KP.611 - Usul Penetapan Karpeg/KPE/Karis/Karsu."
  },
  {
    "kode_gabfas": "KP.612",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "612",
    "keterangan_fas": "Keanggotaaan Organisasi Profesi/ Kedinasan.",
    "kode_ket_lengkap": "KP.612 - Keanggotaaan Organisasi Profesi/ Kedinasan."
  },
  {
    "kode_gabfas": "KP.613",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "613",
    "keterangan_fas": "Laporan Pajak Penghasilan Pribadi (LP2P).",
    "kode_ket_lengkap": "KP.613 - Laporan Pajak Penghasilan Pribadi (LP2P)."
  },
  {
    "kode_gabfas": "KP.614",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "614",
    "keterangan_fas": "Keterangan Penerimaan Penghasilan Pegawai (KP4).",
    "kode_ket_lengkap": "KP.614 - Keterangan Penerimaan Penghasilan Pegawai (KP4)."
  },
  {
    "kode_gabfas": "KP.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "620",
    "keterangan_fas": "Berkas Kepegawaian dan Daftar Urut Kepangkatan (DUK),",
    "kode_ket_lengkap": "KP.620 - Berkas Kepegawaian dan Daftar Urut Kepangkatan (DUK),"
  },
  {
    "kode_gabfas": "KP.630",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630",
    "keterangan_fas": "Berkas Perorangan Pegawai Negeri Sipil:",
    "kode_ket_lengkap": "KP.630 - Berkas Perorangan Pegawai Negeri Sipil:"
  },
  {
    "kode_gabfas": "KP.630.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.a",
    "keterangan_fas": "a. Nota Penetapan NIP dan kelengkapannya;",
    "kode_ket_lengkap": "KP.630.a - a. Nota Penetapan NIP dan kelengkapannya;"
  },
  {
    "kode_gabfas": "KP.630.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.b",
    "keterangan_fas": "b. Nota Persetujuan/Pertimbangan Kepala BKN;",
    "kode_ket_lengkap": "KP.630.b - b. Nota Persetujuan/Pertimbangan Kepala BKN;"
  },
  {
    "kode_gabfas": "KP.630.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.c",
    "keterangan_fas": "c. SK Pengangkatan CPNS•,",
    "kode_ket_lengkap": "KP.630.c - c. SK Pengangkatan CPNS•,"
  },
  {
    "kode_gabfas": "KP.630.d",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.d",
    "keterangan_fas": "d. Hasil Pengujian Kesehatan;",
    "kode_ket_lengkap": "KP.630.d - d. Hasil Pengujian Kesehatan;"
  },
  {
    "kode_gabfas": "KP.630.e",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.e",
    "keterangan_fas": "e. SK Pengangkatan PNS;",
    "kode_ket_lengkap": "KP.630.e - e. SK Pengangkatan PNS;"
  },
  {
    "kode_gabfas": "KP.630.f",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.f",
    "keterangan_fas": "f. SK Peninjauan Masa Kerja;",
    "kode_ket_lengkap": "KP.630.f - f. SK Peninjauan Masa Kerja;"
  },
  {
    "kode_gabfas": "KP.630.g",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.g",
    "keterangan_fas": "g. SK Kenaikan Pangkat;",
    "kode_ket_lengkap": "KP.630.g - g. SK Kenaikan Pangkat;"
  },
  {
    "kode_gabfas": "KP.630.h",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.h",
    "keterangan_fas": "h. Surat Pernyataan Melaksanakan Tugas /Menduduki Jabatan/ Surat Pernyataan Pelantikan;",
    "kode_ket_lengkap": "KP.630.h - h. Surat Pernyataan Melaksanakan Tugas /Menduduki Jabatan/ Surat Pernyataan Pelantikan;"
  },
  {
    "kode_gabfas": "KP.630.i",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.i",
    "keterangan_fas": "i. SK Pengangkatan Dalam atau Pemberhentian Dari Jabatan Struktural/Fungsiona1;",
    "kode_ket_lengkap": "KP.630.i - i. SK Pengangkatan Dalam atau Pemberhentian Dari Jabatan Struktural/Fungsiona1;"
  },
  {
    "kode_gabfas": "KP.630.j",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.j",
    "keterangan_fas": "j. SK Perpindahan Wilayah Kerja;",
    "kode_ket_lengkap": "KP.630.j - j. SK Perpindahan Wilayah Kerja;"
  },
  {
    "kode_gabfas": "KP.630.k",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.k",
    "keterangan_fas": "k. SK Perpindahan Antar Instansi;",
    "kode_ket_lengkap": "KP.630.k - k. SK Perpindahan Antar Instansi;"
  },
  {
    "kode_gabfas": "KP.630.l",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.l",
    "keterangan_fas": "1. SK Cuti di Luar Tanggungan Negara (CLTN);",
    "kode_ket_lengkap": "KP.630.l - 1. SK Cuti di Luar Tanggungan Negara (CLTN);"
  },
  {
    "kode_gabfas": "KP.630.m",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.m",
    "keterangan_fas": "m. Berita Acara Pemeriksaan;",
    "kode_ket_lengkap": "KP.630.m - m. Berita Acara Pemeriksaan;"
  },
  {
    "kode_gabfas": "KP.630.n",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.n",
    "keterangan_fas": "n. SK Hukuman Jabatan/Hukuman Disiplin PNS;",
    "kode_ket_lengkap": "KP.630.n - n. SK Hukuman Jabatan/Hukuman Disiplin PNS;"
  },
  {
    "kode_gabfas": "KP.630.o",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.o",
    "keterangan_fas": "o. SK Perbantuan/Dipekerjakan Diluar Instansi Induk;",
    "kode_ket_lengkap": "KP.630.o - o. SK Perbantuan/Dipekerjakan Diluar Instansi Induk;"
  },
  {
    "kode_gabfas": "KP.630.p",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.p",
    "keterangan_fas": "p. SK Penarikan Kembali dan Perbantuan/Dipekerjakan;",
    "kode_ket_lengkap": "KP.630.p - p. SK Penarikan Kembali dan Perbantuan/Dipekerjakan;"
  },
  {
    "kode_gabfas": "KP.630.q",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.q",
    "keterangan_fas": "q. SK Pemberian Uang Tunggu; SK Pembebasan Dari Jabatan Organik Karena Diangkat Sebagai Pejabat Negara;",
    "kode_ket_lengkap": "KP.630.q - q. SK Pemberian Uang Tunggu; SK Pembebasan Dari Jabatan Organik Karena Diangkat Sebagai Pejabat Negara;"
  },
  {
    "kode_gabfas": "KP.630.s",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.s",
    "keterangan_fas": "s. SK Pengalihan PNS•,",
    "kode_ket_lengkap": "KP.630.s - s. SK Pengalihan PNS•,"
  },
  {
    "kode_gabfas": "KP.630.t",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.t",
    "keterangan_fas": "t. SK Pemberhentian Sebagai PNS;",
    "kode_ket_lengkap": "KP.630.t - t. SK Pemberhentian Sebagai PNS;"
  },
  {
    "kode_gabfas": "KP.630.u",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.u",
    "keterangan_fas": "u. SK Pemberhentian Sementara;",
    "kode_ket_lengkap": "KP.630.u - u. SK Pemberhentian Sementara;"
  },
  {
    "kode_gabfas": "KP.630.v",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.v",
    "keterangan_fas": "v. Surat Keterangan Pernyataan Hilang;",
    "kode_ket_lengkap": "KP.630.v - v. Surat Keterangan Pernyataan Hilang;"
  },
  {
    "kode_gabfas": "KP.630.w",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.w",
    "keterangan_fas": "w. Surat Keterangan Kembalinya PNS Yang Dinyatakan Hilang;",
    "kode_ket_lengkap": "KP.630.w - w. Surat Keterangan Kembalinya PNS Yang Dinyatakan Hilang;"
  },
  {
    "kode_gabfas": "KP.630.x",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.x",
    "keterangan_fas": "x. SK Penggantian Nama;",
    "kode_ket_lengkap": "KP.630.x - x. SK Penggantian Nama;"
  },
  {
    "kode_gabfas": "KP.630.y",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.y",
    "keterangan_fas": "y. Surat Perbaikan Tanggal Tahun Kelahiran;",
    "kode_ket_lengkap": "KP.630.y - y. Surat Perbaikan Tanggal Tahun Kelahiran;"
  },
  {
    "kode_gabfas": "KP.630.z",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.z",
    "keterangan_fas": "z. Akta Nikah/ Cerai;",
    "kode_ket_lengkap": "KP.630.z - z. Akta Nikah/ Cerai;"
  },
  {
    "kode_gabfas": "KP.630.aa",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.aa",
    "keterangan_fas": "aa. Akta Kelahiran;",
    "kode_ket_lengkap": "KP.630.aa - aa. Akta Kelahiran;"
  },
  {
    "kode_gabfas": "KP.630.bb",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.bb",
    "keterangan_fas": "bb. Isian Formulir PUPNS;",
    "kode_ket_lengkap": "KP.630.bb - bb. Isian Formulir PUPNS;"
  },
  {
    "kode_gabfas": "KP.630.cc",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.cc",
    "keterangan_fas": "cc. Berita Acara Pengambilan Sumpah/Janji PNS dari Jabatan;",
    "kode_ket_lengkap": "KP.630.cc - cc. Berita Acara Pengambilan Sumpah/Janji PNS dari Jabatan;"
  },
  {
    "kode_gabfas": "KP.630.dd",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.dd",
    "keterangan_fas": "dd. Surat Permohonan Menjadi Anggota Parpol;",
    "kode_ket_lengkap": "KP.630.dd - dd. Surat Permohonan Menjadi Anggota Parpol;"
  },
  {
    "kode_gabfas": "KP.630.ee",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.ee",
    "keterangan_fas": "ee. Surat Keterangan Mutasi Keluarga;",
    "kode_ket_lengkap": "KP.630.ee - ee. Surat Keterangan Mutasi Keluarga;"
  },
  {
    "kode_gabfas": "KP.630.ff",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.ff",
    "keterangan_fas": "ff. Surat Keterangan Meninggal Dunia;",
    "kode_ket_lengkap": "KP.630.ff - ff. Surat Keterangan Meninggal Dunia;"
  },
  {
    "kode_gabfas": "KP.630.gg",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.gg",
    "keterangan_fas": "gg. Surat Keterangan Peningkatan Pendidikan;",
    "kode_ket_lengkap": "KP.630.gg - gg. Surat Keterangan Peningkatan Pendidikan;"
  },
  {
    "kode_gabfas": "KP.630.hh",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.hh",
    "keterangan_fas": "hh. Penetapan Angka Kredit Jabatan Fungsional;",
    "kode_ket_lengkap": "KP.630.hh - hh. Penetapan Angka Kredit Jabatan Fungsional;"
  },
  {
    "kode_gabfas": "KP.630.ii",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.ii",
    "keterangan_fas": "ii. Surat Keterangan Hasil Penelitian Khusus;",
    "kode_ket_lengkap": "KP.630.ii - ii. Surat Keterangan Hasil Penelitian Khusus;"
  },
  {
    "kode_gabfas": "KP.630.jj",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.jj",
    "keterangan_fas": "jj. Surat Pemberitahuan Kenaikan Gaji Berkala;",
    "kode_ket_lengkap": "KP.630.jj - jj. Surat Pemberitahuan Kenaikan Gaji Berkala;"
  },
  {
    "kode_gabfas": "KP.630.kk",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.kk",
    "keterangan_fas": "kk. Surat Tugas/lzin Belajar Dalam/Luar Negeri;",
    "kode_ket_lengkap": "KP.630.kk - kk. Surat Tugas/lzin Belajar Dalam/Luar Negeri;"
  },
  {
    "kode_gabfas": "KP.630.ll",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.ll",
    "keterangan_fas": "ll. Surat Izin Bepergian ke Luar Negeri;",
    "kode_ket_lengkap": "KP.630.ll - ll. Surat Izin Bepergian ke Luar Negeri;"
  },
  {
    "kode_gabfas": "KP.630.mm",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.mm",
    "keterangan_fas": "mm. Kartu Pendaftaran Ulang (Kardaf) PNS;",
    "kode_ket_lengkap": "KP.630.mm - mm. Kartu Pendaftaran Ulang (Kardaf) PNS;"
  },
  {
    "kode_gabfas": "KP.630.nn",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.nn",
    "keterangan_fas": "nn. Ijasah/ Sertifikat;",
    "kode_ket_lengkap": "KP.630.nn - nn. Ijasah/ Sertifikat;"
  },
  {
    "kode_gabfas": "KP.630.oo",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.oo",
    "keterangan_fas": "00. SK Penempatan/ Penarikan Pegawai;",
    "kode_ket_lengkap": "KP.630.oo - 00. SK Penempatan/ Penarikan Pegawai;"
  },
  {
    "kode_gabfas": "KP.630.pp",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.pp",
    "keterangan_fas": "pp. SK Pengangkatan Pada Jabatan Diluar Instansi",
    "kode_ket_lengkap": "KP.630.pp - pp. SK Pengangkatan Pada Jabatan Diluar Instansi"
  },
  {
    "kode_gabfas": "KP.630.qq",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.qq",
    "keterangan_fas": "qq. Surat Pertimbangan Status TNI;",
    "kode_ket_lengkap": "KP.630.qq - qq. Surat Pertimbangan Status TNI;"
  },
  {
    "kode_gabfas": "KP.630.rr",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.rr",
    "keterangan_fas": "rr. SK Pengaktifan Kembali Sebagai PNS;",
    "kode_ket_lengkap": "KP.630.rr - rr. SK Pengaktifan Kembali Sebagai PNS;"
  },
  {
    "kode_gabfas": "KP.630.ss",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "630.ss",
    "keterangan_fas": "SS. Surat Pernyataan Pengunduran Diri Dari Jabatan Organik Karena Dicalonkan Sebagai Kepala/Wakil Kepala Daerah.",
    "kode_ket_lengkap": "KP.630.ss - SS. Surat Pernyataan Pengunduran Diri Dari Jabatan Organik Karena Dicalonkan Sebagai Kepala/Wakil Kepala Daerah."
  },
  {
    "kode_gabfas": "KP.640",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "640",
    "keterangan_fas": "Berkas Perseorangan Pejabat Negara:",
    "kode_ket_lengkap": "KP.640 - Berkas Perseorangan Pejabat Negara:"
  },
  {
    "kode_gabfas": "KP.641",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "641",
    "keterangan_fas": "Kepala BPS;",
    "kode_ket_lengkap": "KP.641 - Kepala BPS;"
  },
  {
    "kode_gabfas": "KP.642",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "642",
    "keterangan_fas": "Pejabat Negara Lain yang ditentukan oleh Undang-Undang;",
    "kode_ket_lengkap": "KP.642 - Pejabat Negara Lain yang ditentukan oleh Undang-Undang;"
  },
  {
    "kode_gabfas": "KP.650",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "650",
    "keterangan_fas": "Surat Perintah Dinas/ Surat Tugas.",
    "kode_ket_lengkap": "KP.650 - Surat Perintah Dinas/ Surat Tugas."
  },
  {
    "kode_gabfas": "KP.660",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "660",
    "keterangan_fas": "Berkas Cuti Pegawai:",
    "kode_ket_lengkap": "KP.660 - Berkas Cuti Pegawai:"
  },
  {
    "kode_gabfas": "KP.661",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "661",
    "keterangan_fas": "Cuti Sakit.",
    "kode_ket_lengkap": "KP.661 - Cuti Sakit."
  },
  {
    "kode_gabfas": "KP.662",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "662",
    "keterangan_fas": "Cuti Bersalin.",
    "kode_ket_lengkap": "KP.662 - Cuti Bersalin."
  },
  {
    "kode_gabfas": "KP.663",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "663",
    "keterangan_fas": "Cuti Tahunan.",
    "kode_ket_lengkap": "KP.663 - Cuti Tahunan."
  },
  {
    "kode_gabfas": "KP.664",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "664",
    "keterangan_fas": "Cuti Alasan Penting.",
    "kode_ket_lengkap": "KP.664 - Cuti Alasan Penting."
  },
  {
    "kode_gabfas": "KP.665",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "665",
    "keterangan_fas": "Cuti Luar Tanggungan Negara (CTLN).",
    "kode_ket_lengkap": "KP.665 - Cuti Luar Tanggungan Negara (CTLN)."
  },
  {
    "kode_gabfas": "KP.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "700",
    "keterangan_fas": "KESEJAHTERAAN PEGAWAI",
    "kode_ket_lengkap": "KP.700 - KESEJAHTERAAN PEGAWAI"
  },
  {
    "kode_gabfas": "KP.710",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "710",
    "keterangan_fas": "Berkas Tentang Layanan Tunjangan/ Gaji.",
    "kode_ket_lengkap": "KP.710 - Berkas Tentang Layanan Tunjangan/ Gaji."
  },
  {
    "kode_gabfas": "KP.720",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "720",
    "keterangan_fas": "Berkas Tentang Layanan Pemeliharaan Kesehatan Pegawai.",
    "kode_ket_lengkap": "KP.720 - Berkas Tentang Layanan Pemeliharaan Kesehatan Pegawai."
  },
  {
    "kode_gabfas": "KP.730",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "730",
    "keterangan_fas": "Berkas Tentang Layanan Asuransi Pegawai.",
    "kode_ket_lengkap": "KP.730 - Berkas Tentang Layanan Asuransi Pegawai."
  },
  {
    "kode_gabfas": "KP.740",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "740",
    "keterangan_fas": "Berkas Tentang Layanan Bantuan Sosial.",
    "kode_ket_lengkap": "KP.740 - Berkas Tentang Layanan Bantuan Sosial."
  },
  {
    "kode_gabfas": "KP.750",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "750",
    "keterangan_fas": "Berkas Tentang Layanan Olahraga Dan Rekreasi.",
    "kode_ket_lengkap": "KP.750 - Berkas Tentang Layanan Olahraga Dan Rekreasi."
  },
  {
    "kode_gabfas": "KP.760",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "760",
    "keterangan_fas": "Berkas Tentang Layanan Pengurusan Jenasah.",
    "kode_ket_lengkap": "KP.760 - Berkas Tentang Layanan Pengurusan Jenasah."
  },
  {
    "kode_gabfas": "KP.770",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "770",
    "keterangan_fas": "Berkas Tentang Layanan Organisasi Non Kedinasan (Korpri, Dharma Wanita, Koperasi).",
    "kode_ket_lengkap": "KP.770 - Berkas Tentang Layanan Organisasi Non Kedinasan (Korpri, Dharma Wanita, Koperasi)."
  },
  {
    "kode_gabfas": "KP.800",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "800",
    "keterangan_fas": "PEMBERHENTIAN PEGAWAI TANPA HAK PENSIUN",
    "kode_ket_lengkap": "KP.800 - PEMBERHENTIAN PEGAWAI TANPA HAK PENSIUN"
  },
  {
    "kode_gabfas": "KP.900",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KP - KEPEGAWAIAN",
    "kode_depan": "KP",
    "kode_belakang": "900",
    "keterangan_fas": "USUL PEMBERHDNTIAN DAN PENETAPAN PENSIUN PEGAWAI/JANDA/DUDA & PNS YANG TEWAS",
    "kode_ket_lengkap": "KP.900 - USUL PEMBERHDNTIAN DAN PENETAPAN PENSIUN PEGAWAI/JANDA/DUDA & PNS YANG TEWAS"
  },
  {
    "kode_gabfas": "PR.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "0",
    "keterangan_fas": "POKOK-POKOK KEBIJAKAN DAN STRATEGI PEMBANGUNAN",
    "kode_ket_lengkap": "PR.000 - POKOK-POKOK KEBIJAKAN DAN STRATEGI PEMBANGUNAN"
  },
  {
    "kode_gabfas": "PR.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "10",
    "keterangan_fas": "Pengumpulan Data.",
    "kode_ket_lengkap": "PR.010 - Pengumpulan Data."
  },
  {
    "kode_gabfas": "PR.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "20",
    "keterangan_fas": "Rencana Pembangunan Jangka Panjang (RPJP).",
    "kode_ket_lengkap": "PR.020 - Rencana Pembangunan Jangka Panjang (RPJP)."
  },
  {
    "kode_gabfas": "PR.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "30",
    "keterangan_fas": "Rencana Pembangunan Jangka Panjang (RPJP).",
    "kode_ket_lengkap": "PR.030 - Rencana Pembangunan Jangka Panjang (RPJP)."
  },
  {
    "kode_gabfas": "PR.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "40",
    "keterangan_fas": "Rencana Kerja Pemerintah (RKP).",
    "kode_ket_lengkap": "PR.040 - Rencana Kerja Pemerintah (RKP)."
  },
  {
    "kode_gabfas": "PR.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "50",
    "keterangan_fas": "Penyelenggaraan Musyawarah Perencanaan Pembangunan (Musrenbang).",
    "kode_ket_lengkap": "PR.050 - Penyelenggaraan Musyawarah Perencanaan Pembangunan (Musrenbang)."
  },
  {
    "kode_gabfas": "PR.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "100",
    "keterangan_fas": "PENYUSUNAN RENCANA",
    "kode_ket_lengkap": "PR.100 - PENYUSUNAN RENCANA"
  },
  {
    "kode_gabfas": "PR.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "110",
    "keterangan_fas": "Rencana Kegiatan Teknis.",
    "kode_ket_lengkap": "PR.110 - Rencana Kegiatan Teknis."
  },
  {
    "kode_gabfas": "PR.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "120",
    "keterangan_fas": "Rencana Kegiatan Non Teknis.",
    "kode_ket_lengkap": "PR.120 - Rencana Kegiatan Non Teknis."
  },
  {
    "kode_gabfas": "PR.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "130",
    "keterangan_fas": "Keterpaduan Rencana Teknis dan Non teknis.",
    "kode_ket_lengkap": "PR.130 - Keterpaduan Rencana Teknis dan Non teknis."
  },
  {
    "kode_gabfas": "PR.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "200",
    "keterangan_fas": "PROGRAM KERJA TAHUNAN",
    "kode_ket_lengkap": "PR.200 - PROGRAM KERJA TAHUNAN"
  },
  {
    "kode_gabfas": "PR.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "210",
    "keterangan_fas": "Usulan Unit Kerja beserta data pendukungnya.",
    "kode_ket_lengkap": "PR.210 - Usulan Unit Kerja beserta data pendukungnya."
  },
  {
    "kode_gabfas": "PR.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "220",
    "keterangan_fas": "Program Kerja Tahunan Unit Kerja.",
    "kode_ket_lengkap": "PR.220 - Program Kerja Tahunan Unit Kerja."
  },
  {
    "kode_gabfas": "PR.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "230",
    "keterangan_fas": "Program Kerja Tahunan Instansi/Lembaga.",
    "kode_ket_lengkap": "PR.230 - Program Kerja Tahunan Instansi/Lembaga."
  },
  {
    "kode_gabfas": "PR.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "300",
    "keterangan_fas": "RENCANA ANGGARAN PENDAPATAN DAN BELANJA NEGARA (RAPBN)",
    "kode_ket_lengkap": "PR.300 - RENCANA ANGGARAN PENDAPATAN DAN BELANJA NEGARA (RAPBN)"
  },
  {
    "kode_gabfas": "PR.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "310",
    "keterangan_fas": "Penyusunan RAPBN",
    "kode_ket_lengkap": "PR.310 - Penyusunan RAPBN"
  },
  {
    "kode_gabfas": "PR.311",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "311",
    "keterangan_fas": "Arah kebijakan Umum, Strategi, Prioritas dan Renstra:",
    "kode_ket_lengkap": "PR.311 - Arah kebijakan Umum, Strategi, Prioritas dan Renstra:"
  },
  {
    "kode_gabfas": "PR.311.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "311.a",
    "keterangan_fas": "a. Rencana Kerja;",
    "kode_ket_lengkap": "PR.311.a - a. Rencana Kerja;"
  },
  {
    "kode_gabfas": "PR.311.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "311.b",
    "keterangan_fas": "b. Rencana Kerja Pemerintah.",
    "kode_ket_lengkap": "PR.311.b - b. Rencana Kerja Pemerintah."
  },
  {
    "kode_gabfas": "PR.312",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "312",
    "keterangan_fas": "Rencana Kerja dan Anggaran Kementrian/ Lembaga (RKAKL).",
    "kode_ket_lengkap": "PR.312 - Rencana Kerja dan Anggaran Kementrian/ Lembaga (RKAKL)."
  },
  {
    "kode_gabfas": "PR.313",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "313",
    "keterangan_fas": "Rencana Satuan Anggaran Per Satuan Kerja (SAPSK), Satuan Rincian Alokasi Anggaran",
    "kode_ket_lengkap": "PR.313 - Rencana Satuan Anggaran Per Satuan Kerja (SAPSK), Satuan Rincian Alokasi Anggaran"
  },
  {
    "kode_gabfas": "PR.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "320",
    "keterangan_fas": "Penyampaian APBN kepada DPR RI",
    "kode_ket_lengkap": "PR.320 - Penyampaian APBN kepada DPR RI"
  },
  {
    "kode_gabfas": "PR.321",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "321",
    "keterangan_fas": "Nota Keuangan pemerintah dan Rancangan Undang-Undang RAPBN:",
    "kode_ket_lengkap": "PR.321 - Nota Keuangan pemerintah dan Rancangan Undang-Undang RAPBN:"
  },
  {
    "kode_gabfas": "PR.321.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "321.a",
    "keterangan_fas": "a. Nota Keuangan Pemerintah;",
    "kode_ket_lengkap": "PR.321.a - a. Nota Keuangan Pemerintah;"
  },
  {
    "kode_gabfas": "PR.321.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "321.b",
    "keterangan_fas": "b. Materi RAPBN dari Lembaga Negara dan Badan Pemerintah (RASKIP).",
    "kode_ket_lengkap": "PR.321.b - b. Materi RAPBN dari Lembaga Negara dan Badan Pemerintah (RASKIP)."
  },
  {
    "kode_gabfas": "PR.322",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "322",
    "keterangan_fas": "Pembahasan RAPBN oleh Komisi DPR RI.",
    "kode_ket_lengkap": "PR.322 - Pembahasan RAPBN oleh Komisi DPR RI."
  },
  {
    "kode_gabfas": "PR.323",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "323",
    "keterangan_fas": "Risalah Rapat Dengar Pendapat dengan DPR RI.",
    "kode_ket_lengkap": "PR.323 - Risalah Rapat Dengar Pendapat dengan DPR RI."
  },
  {
    "kode_gabfas": "PR.324",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "324",
    "keterangan_fas": "Nota Jawaban DPR RI.",
    "kode_ket_lengkap": "PR.324 - Nota Jawaban DPR RI."
  },
  {
    "kode_gabfas": "PR.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "330",
    "keterangan_fas": "Undang-Undang Anggaran pendapatan dan Belanja Negara (APBN) dan Rencana Pembangunan Tahunan (REPETA).",
    "kode_ket_lengkap": "PR.330 - Undang-Undang Anggaran pendapatan dan Belanja Negara (APBN) dan Rencana Pembangunan Tahunan (REPETA)."
  },
  {
    "kode_gabfas": "PR.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "400",
    "keterangan_fas": "PENYUSUNAN ANGGARAN PENDAPATAN NEGARA (APBN)",
    "kode_ket_lengkap": "PR.400 - PENYUSUNAN ANGGARAN PENDAPATAN NEGARA (APBN)"
  },
  {
    "kode_gabfas": "PR.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "410",
    "keterangan_fas": "Ketetapan Pagu Indikatif/ Pagu Sementara.",
    "kode_ket_lengkap": "PR.410 - Ketetapan Pagu Indikatif/ Pagu Sementara."
  },
  {
    "kode_gabfas": "PR.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "420",
    "keterangan_fas": "Ketetapan Pagu Definitif.",
    "kode_ket_lengkap": "PR.420 - Ketetapan Pagu Definitif."
  },
  {
    "kode_gabfas": "PR.430",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "430",
    "keterangan_fas": "Rencana Kerja Anggaran (RKA) Lembaga Negara dan Badan Pernerintah (LNBP).",
    "kode_ket_lengkap": "PR.430 - Rencana Kerja Anggaran (RKA) Lembaga Negara dan Badan Pernerintah (LNBP)."
  },
  {
    "kode_gabfas": "PR.440",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "440",
    "keterangan_fas": "Daftar Isian Pelaksanaan Anggaran (DIPA) dan Revisinya.",
    "kode_ket_lengkap": "PR.440 - Daftar Isian Pelaksanaan Anggaran (DIPA) dan Revisinya."
  },
  {
    "kode_gabfas": "PR.450",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "450",
    "keterangan_fas": "Petunjuk Operasional Kegiatan (POK) dan Revisinya.",
    "kode_ket_lengkap": "PR.450 - Petunjuk Operasional Kegiatan (POK) dan Revisinya."
  },
  {
    "kode_gabfas": "PR.460",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "460",
    "keterangan_fas": "Petunjuk Teknis Tata Laksana Keterpaduan Kegiatan dan Pengelolaan Anggaran.",
    "kode_ket_lengkap": "PR.460 - Petunjuk Teknis Tata Laksana Keterpaduan Kegiatan dan Pengelolaan Anggaran."
  },
  {
    "kode_gabfas": "PR.470",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "470",
    "keterangan_fas": "Target Penerimaan Negara Bukan Pajak.",
    "kode_ket_lengkap": "PR.470 - Target Penerimaan Negara Bukan Pajak."
  },
  {
    "kode_gabfas": "PR.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "500",
    "keterangan_fas": "PENYUSUNAN STANDAR HARGA MONITORING PROGRAM",
    "kode_ket_lengkap": "PR.500 - PENYUSUNAN STANDAR HARGA MONITORING PROGRAM"
  },
  {
    "kode_gabfas": "PR.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "510",
    "keterangan_fas": "Pedoman Pengumpulan dan Pengolahan Data Standar Harga.",
    "kode_ket_lengkap": "PR.510 - Pedoman Pengumpulan dan Pengolahan Data Standar Harga."
  },
  {
    "kode_gabfas": "PR.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "520",
    "keterangan_fas": "Pedoman Teknis Monitoring Program dan Kegiatan.",
    "kode_ket_lengkap": "PR.520 - Pedoman Teknis Monitoring Program dan Kegiatan."
  },
  {
    "kode_gabfas": "PR.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "530",
    "keterangan_fas": "Pedoman Teknis Evaluasi dan Pelaporan Program.",
    "kode_ket_lengkap": "PR.530 - Pedoman Teknis Evaluasi dan Pelaporan Program."
  },
  {
    "kode_gabfas": "PR.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "600",
    "keterangan_fas": "LAPORAN",
    "kode_ket_lengkap": "PR.600 - LAPORAN"
  },
  {
    "kode_gabfas": "PR.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "610",
    "keterangan_fas": "Laporan Khusus.",
    "kode_ket_lengkap": "PR.610 - Laporan Khusus."
  },
  {
    "kode_gabfas": "PR.611",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "611",
    "keterangan_fas": "Pemantauan Prioritas.",
    "kode_ket_lengkap": "PR.611 - Pemantauan Prioritas."
  },
  {
    "kode_gabfas": "PR.612",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "612",
    "keterangan_fas": "Laporan Pelaksanaan Kegiatan Atas Permintaan Eksternal.",
    "kode_ket_lengkap": "PR.612 - Laporan Pelaksanaan Kegiatan Atas Permintaan Eksternal."
  },
  {
    "kode_gabfas": "PR.613",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "613",
    "keterangan_fas": "Laporan Atas Pelaksanaan Kegiatan/ Program Tertentu .",
    "kode_ket_lengkap": "PR.613 - Laporan Atas Pelaksanaan Kegiatan/ Program Tertentu ."
  },
  {
    "kode_gabfas": "PR.614",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "614",
    "keterangan_fas": "Rapat Dengar Pendapat dengan DPR RI.",
    "kode_ket_lengkap": "PR.614 - Rapat Dengar Pendapat dengan DPR RI."
  },
  {
    "kode_gabfas": "PR.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "620",
    "keterangan_fas": "Laporan Progress Report.",
    "kode_ket_lengkap": "PR.620 - Laporan Progress Report."
  },
  {
    "kode_gabfas": "PR.630",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "630",
    "keterangan_fas": "Laporan Akuntabilitas Kinerja Instansi Pemerintah (LAKIP).",
    "kode_ket_lengkap": "PR.630 - Laporan Akuntabilitas Kinerja Instansi Pemerintah (LAKIP)."
  },
  {
    "kode_gabfas": "PR.640",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "640",
    "keterangan_fas": "Laporan Berkala (harian, mingguan, bulanan, triwulanan, semesteran, tahunan).",
    "kode_ket_lengkap": "PR.640 - Laporan Berkala (harian, mingguan, bulanan, triwulanan, semesteran, tahunan)."
  },
  {
    "kode_gabfas": "PR.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "700",
    "keterangan_fas": "EVALUASI PROGRAM",
    "kode_ket_lengkap": "PR.700 - EVALUASI PROGRAM"
  },
  {
    "kode_gabfas": "PR.710",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "710",
    "keterangan_fas": "Evaluasi Program Unit Kerja.",
    "kode_ket_lengkap": "PR.710 - Evaluasi Program Unit Kerja."
  },
  {
    "kode_gabfas": "PR.720",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PR - PERENCANAAN",
    "kode_depan": "PR",
    "kode_belakang": "720",
    "keterangan_fas": "Evaluasi Program Lembaga/lnstansi.",
    "kode_ket_lengkap": "PR.720 - Evaluasi Program Lembaga/lnstansi."
  },
  {
    "kode_gabfas": "HK.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "0",
    "keterangan_fas": "PROGRAM LEGISLASI",
    "kode_ket_lengkap": "HK.000 - PROGRAM LEGISLASI"
  },
  {
    "kode_gabfas": "HK.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "10",
    "keterangan_fas": "Bahan/Materi Program Legislasi Nasional dan Instansi.",
    "kode_ket_lengkap": "HK.010 - Bahan/Materi Program Legislasi Nasional dan Instansi."
  },
  {
    "kode_gabfas": "HK.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "20",
    "keterangan_fas": "Program Legislasi Lembaga/lnstansi.",
    "kode_ket_lengkap": "HK.020 - Program Legislasi Lembaga/lnstansi."
  },
  {
    "kode_gabfas": "HK.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "100",
    "keterangan_fas": "PERATURAN PIMPINAN LEMBAGA/INSTANSI",
    "kode_ket_lengkap": "HK.100 - PERATURAN PIMPINAN LEMBAGA/INSTANSI"
  },
  {
    "kode_gabfas": "HK.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "110",
    "keterangan_fas": "Peraturan Kepala BPS.",
    "kode_ket_lengkap": "HK.110 - Peraturan Kepala BPS."
  },
  {
    "kode_gabfas": "HK.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "200",
    "keterangan_fas": "KEPUTUSAN /KETETAPAN PIMPINAN LEMBAGA/INSTANSI Termasuk rancangan awal sampai dengan rancangan akhir dan telaah hukum.",
    "kode_ket_lengkap": "HK.200 - KEPUTUSAN /KETETAPAN PIMPINAN LEMBAGA/INSTANSI Termasuk rancangan awal sampai dengan rancangan akhir dan telaah hukum."
  },
  {
    "kode_gabfas": "HK.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "300",
    "keterangan_fas": "INSTRUKSI SURAT EDARAN",
    "kode_ket_lengkap": "HK.300 - INSTRUKSI SURAT EDARAN"
  },
  {
    "kode_gabfas": "HK.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "310",
    "keterangan_fas": "Instruksi/ Surat Edaran Kepala BPS.",
    "kode_ket_lengkap": "HK.310 - Instruksi/ Surat Edaran Kepala BPS."
  },
  {
    "kode_gabfas": "HK.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "320",
    "keterangan_fas": "Instruksi/ Surat Edaran Pejabat Tinggi Madya dan Pejabat Tinggi Pratama.",
    "kode_ket_lengkap": "HK.320 - Instruksi/ Surat Edaran Pejabat Tinggi Madya dan Pejabat Tinggi Pratama."
  },
  {
    "kode_gabfas": "HK.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "400",
    "keterangan_fas": "SURAT PERINTAH",
    "kode_ket_lengkap": "HK.400 - SURAT PERINTAH"
  },
  {
    "kode_gabfas": "HK.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "410",
    "keterangan_fas": "Surat Perintah Kepala BPS.",
    "kode_ket_lengkap": "HK.410 - Surat Perintah Kepala BPS."
  },
  {
    "kode_gabfas": "HK.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "420",
    "keterangan_fas": "Surat Perintah Pejabat Madya.",
    "kode_ket_lengkap": "HK.420 - Surat Perintah Pejabat Madya."
  },
  {
    "kode_gabfas": "HK.430",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "430",
    "keterangan_fas": "Surat Perintah Pejabat Pratama.",
    "kode_ket_lengkap": "HK.430 - Surat Perintah Pejabat Pratama."
  },
  {
    "kode_gabfas": "HK.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "500",
    "keterangan_fas": "PEDOMAN",
    "kode_ket_lengkap": "HK.500 - PEDOMAN"
  },
  {
    "kode_gabfas": "HK.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "600",
    "keterangan_fas": "NOTA KESEPAHAMAN",
    "kode_ket_lengkap": "HK.600 - NOTA KESEPAHAMAN"
  },
  {
    "kode_gabfas": "HK.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "610",
    "keterangan_fas": "Dalam Negeri.",
    "kode_ket_lengkap": "HK.610 - Dalam Negeri."
  },
  {
    "kode_gabfas": "HK.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "620",
    "keterangan_fas": "Luar Negeri.",
    "kode_ket_lengkap": "HK.620 - Luar Negeri."
  },
  {
    "kode_gabfas": "HK.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "700",
    "keterangan_fas": "DOKUMENTASI HUKUM",
    "kode_ket_lengkap": "HK.700 - DOKUMENTASI HUKUM"
  },
  {
    "kode_gabfas": "HK.800",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "800",
    "keterangan_fas": "SOSIALISASI/ PENYULUHAN / PEMBINAAN HIJKUM",
    "kode_ket_lengkap": "HK.800 - SOSIALISASI/ PENYULUHAN / PEMBINAAN HIJKUM"
  },
  {
    "kode_gabfas": "HK.810",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "810",
    "keterangan_fas": "Berkas yang berhubungan dengan kegiatan sosialisasi atau penyuluhan hukum",
    "kode_ket_lengkap": "HK.810 - Berkas yang berhubungan dengan kegiatan sosialisasi atau penyuluhan hukum"
  },
  {
    "kode_gabfas": "HK.820",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "820",
    "keterangan_fas": "Laporan hasil pelaksanaan sosialisasi penyuluhan hukum",
    "kode_ket_lengkap": "HK.820 - Laporan hasil pelaksanaan sosialisasi penyuluhan hukum"
  },
  {
    "kode_gabfas": "HK.900",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "900",
    "keterangan_fas": "BANTUAN KONSULTASI HUKUM/ADVOKASI",
    "kode_ket_lengkap": "HK.900 - BANTUAN KONSULTASI HUKUM/ADVOKASI"
  },
  {
    "kode_gabfas": "HK.1000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1000",
    "keterangan_fas": "KASUS/SENGKETA HUKUM",
    "kode_ket_lengkap": "HK.1000 - KASUS/SENGKETA HUKUM"
  },
  {
    "kode_gabfas": "HK.1010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1010",
    "keterangan_fas": "Pidana",
    "kode_ket_lengkap": "HK.1010 - Pidana"
  },
  {
    "kode_gabfas": "HK.1011",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1011",
    "keterangan_fas": "Proses verbal mulai dari penyelidikan, en idikan sam ai den an vonis.",
    "kode_ket_lengkap": "HK.1011 - Proses verbal mulai dari penyelidikan, en idikan sam ai den an vonis."
  },
  {
    "kode_gabfas": "HK.1012",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1012",
    "keterangan_fas": "Berkas pembelaan dan bantuan hukum",
    "kode_ket_lengkap": "HK.1012 - Berkas pembelaan dan bantuan hukum"
  },
  {
    "kode_gabfas": "HK.1013",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1013",
    "keterangan_fas": "Telaah hukum dan opini hukum.",
    "kode_ket_lengkap": "HK.1013 - Telaah hukum dan opini hukum."
  },
  {
    "kode_gabfas": "HK.1020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1020",
    "keterangan_fas": "Perdata",
    "kode_ket_lengkap": "HK.1020 - Perdata"
  },
  {
    "kode_gabfas": "HK.1021",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1021",
    "keterangan_fas": "Proses gugatan sampai dengan putusan.",
    "kode_ket_lengkap": "HK.1021 - Proses gugatan sampai dengan putusan."
  },
  {
    "kode_gabfas": "HK.1022",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1022",
    "keterangan_fas": "Berkas pembelaan dan bantuan hukum.",
    "kode_ket_lengkap": "HK.1022 - Berkas pembelaan dan bantuan hukum."
  },
  {
    "kode_gabfas": "HK.1023",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1023",
    "keterangan_fas": "Telaah hukum dan opini hukum",
    "kode_ket_lengkap": "HK.1023 - Telaah hukum dan opini hukum"
  },
  {
    "kode_gabfas": "HK.1030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1030",
    "keterangan_fas": "Tata Usaha Negara",
    "kode_ket_lengkap": "HK.1030 - Tata Usaha Negara"
  },
  {
    "kode_gabfas": "HK.1031",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1031",
    "keterangan_fas": "Proses gugatan sampai dengan putusan.",
    "kode_ket_lengkap": "HK.1031 - Proses gugatan sampai dengan putusan."
  },
  {
    "kode_gabfas": "HK.1032",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1032",
    "keterangan_fas": "Berkas pembelaan dan bantuan hukum.",
    "kode_ket_lengkap": "HK.1032 - Berkas pembelaan dan bantuan hukum."
  },
  {
    "kode_gabfas": "HK.1033",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1033",
    "keterangan_fas": "Telaah hukum dan opini hukum.",
    "kode_ket_lengkap": "HK.1033 - Telaah hukum dan opini hukum."
  },
  {
    "kode_gabfas": "HK.1040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1040",
    "keterangan_fas": "Arbitrase",
    "kode_ket_lengkap": "HK.1040 - Arbitrase"
  },
  {
    "kode_gabfas": "HK.1041",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1041",
    "keterangan_fas": "Proses gugatan sampai dengan putusan.",
    "kode_ket_lengkap": "HK.1041 - Proses gugatan sampai dengan putusan."
  },
  {
    "kode_gabfas": "HK.1042",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1042",
    "keterangan_fas": "Berkas pembelaan dan bantuan hukum",
    "kode_ket_lengkap": "HK.1042 - Berkas pembelaan dan bantuan hukum"
  },
  {
    "kode_gabfas": "HK.1043",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HR - HUKUM",
    "kode_depan": "HK",
    "kode_belakang": "1043",
    "keterangan_fas": "Telaah hukum dan opini hukum.",
    "kode_ket_lengkap": "HK.1043 - Telaah hukum dan opini hukum."
  },
  {
    "kode_gabfas": "OT.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "0",
    "keterangan_fas": "ORGANISASI",
    "kode_ket_lengkap": "OT.000 - ORGANISASI"
  },
  {
    "kode_gabfas": "OT.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "10",
    "keterangan_fas": "Pembentukan Organisasi.",
    "kode_ket_lengkap": "OT.010 - Pembentukan Organisasi."
  },
  {
    "kode_gabfas": "OT.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "20",
    "keterangan_fas": "Pengubahan Organisasi,",
    "kode_ket_lengkap": "OT.020 - Pengubahan Organisasi,"
  },
  {
    "kode_gabfas": "OT.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "30",
    "keterangan_fas": "Pembubaran Organisasi.",
    "kode_ket_lengkap": "OT.030 - Pembubaran Organisasi."
  },
  {
    "kode_gabfas": "OT.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "40",
    "keterangan_fas": "Evaluasi Kelembagaan:",
    "kode_ket_lengkap": "OT.040 - Evaluasi Kelembagaan:"
  },
  {
    "kode_gabfas": "OT.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "50",
    "keterangan_fas": "Uraian Jabatan:",
    "kode_ket_lengkap": "OT.050 - Uraian Jabatan:"
  },
  {
    "kode_gabfas": "OT.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "100",
    "keterangan_fas": "TATA LAKSANA",
    "kode_ket_lengkap": "OT.100 - TATA LAKSANA"
  },
  {
    "kode_gabfas": "OT.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "110",
    "keterangan_fas": "Standar Kompetensi Jabatan Struktural dan Fungsional.",
    "kode_ket_lengkap": "OT.110 - Standar Kompetensi Jabatan Struktural dan Fungsional."
  },
  {
    "kode_gabfas": "OT.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "120",
    "keterangan_fas": "Tata Hubungan Kerja:",
    "kode_ket_lengkap": "OT.120 - Tata Hubungan Kerja:"
  },
  {
    "kode_gabfas": "OT.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "OT - ORGANISASI TATA LAKSANA",
    "kode_depan": "OT",
    "kode_belakang": "130",
    "keterangan_fas": "Sistem dan Prosedur:",
    "kode_ket_lengkap": "OT.130 - Sistem dan Prosedur:"
  },
  {
    "kode_gabfas": "HM.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "0",
    "keterangan_fas": "KEPROTOKOLAN",
    "kode_ket_lengkap": "HM.0 - KEPROTOKOLAN"
  },
  {
    "kode_gabfas": "HM.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "10",
    "keterangan_fas": "Penyelenggaraan acara kedinasan (upacara, pelantikan, peresmian dan jamuan termasuk acara peringatan harihari besar).",
    "kode_ket_lengkap": "HM.010 - Penyelenggaraan acara kedinasan (upacara, pelantikan, peresmian dan jamuan termasuk acara peringatan harihari besar)."
  },
  {
    "kode_gabfas": "HM.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "20",
    "keterangan_fas": "Agenda kegiatan pimpinan .",
    "kode_ket_lengkap": "HM.020 - Agenda kegiatan pimpinan ."
  },
  {
    "kode_gabfas": "HM.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "30",
    "keterangan_fas": "Kunjungan dinas:",
    "kode_ket_lengkap": "HM.030 - Kunjungan dinas:"
  },
  {
    "kode_gabfas": "HM.031",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "31",
    "keterangan_fas": "Kunjungan dinas dalam dan luar negeri.",
    "kode_ket_lengkap": "HM.031 - Kunjungan dinas dalam dan luar negeri."
  },
  {
    "kode_gabfas": "HM.032",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "32",
    "keterangan_fas": "Kunjungan dinas pimpinan lembaga/instansi.",
    "kode_ket_lengkap": "HM.032 - Kunjungan dinas pimpinan lembaga/instansi."
  },
  {
    "kode_gabfas": "HM.033",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "33",
    "keterangan_fas": "Kunjungan dinas pejabat lain/ pegawai.",
    "kode_ket_lengkap": "HM.033 - Kunjungan dinas pejabat lain/ pegawai."
  },
  {
    "kode_gabfas": "HM.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "40",
    "keterangan_fas": "Buku tamu.",
    "kode_ket_lengkap": "HM.040 - Buku tamu."
  },
  {
    "kode_gabfas": "HM.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "50",
    "keterangan_fas": "Daftar nama/ alamat kantor/pejabat.",
    "kode_ket_lengkap": "HM.050 - Daftar nama/ alamat kantor/pejabat."
  },
  {
    "kode_gabfas": "HM.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "100",
    "keterangan_fas": "LIPUTAN MEDIA MASSA",
    "kode_ket_lengkap": "HM.100 - LIPUTAN MEDIA MASSA"
  },
  {
    "kode_gabfas": "HM.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "200",
    "keterangan_fas": "PENYAJIAN INFORMASI KELEMBAGAAN",
    "kode_ket_lengkap": "HM.200 - PENYAJIAN INFORMASI KELEMBAGAAN"
  },
  {
    "kode_gabfas": "HM.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "210",
    "keterangan_fas": "Kliping Koran.",
    "kode_ket_lengkap": "HM.210 - Kliping Koran."
  },
  {
    "kode_gabfas": "HM.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "220",
    "keterangan_fas": "Penerbitan majalah, buletin, koran dan jurnal.",
    "kode_ket_lengkap": "HM.220 - Penerbitan majalah, buletin, koran dan jurnal."
  },
  {
    "kode_gabfas": "HM.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "230",
    "keterangan_fas": "Brosur/leaflet/ poster/plakat.",
    "kode_ket_lengkap": "HM.230 - Brosur/leaflet/ poster/plakat."
  },
  {
    "kode_gabfas": "HM.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "240",
    "keterangan_fas": "Pengumuman/pemberitaan.",
    "kode_ket_lengkap": "HM.240 - Pengumuman/pemberitaan."
  },
  {
    "kode_gabfas": "HM.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "300",
    "keterangan_fas": "HUBUNGAN ANTAR LEMBAGA",
    "kode_ket_lengkap": "HM.300 - HUBUNGAN ANTAR LEMBAGA"
  },
  {
    "kode_gabfas": "HM.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "310",
    "keterangan_fas": "Hubungan antar lembaga pemerintah.",
    "kode_ket_lengkap": "HM.310 - Hubungan antar lembaga pemerintah."
  },
  {
    "kode_gabfas": "HM.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "320",
    "keterangan_fas": "Hubungan dengan organisasi sosial/LSM.",
    "kode_ket_lengkap": "HM.320 - Hubungan dengan organisasi sosial/LSM."
  },
  {
    "kode_gabfas": "HM.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "330",
    "keterangan_fas": "Hubungan dengan perusahaan.",
    "kode_ket_lengkap": "HM.330 - Hubungan dengan perusahaan."
  },
  {
    "kode_gabfas": "HM.340",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "340",
    "keterangan_fas": "Hubungan dengan perguruan tinggi/ sekolah: magang, Pendidikan Sistem Ganda, Praktek Kerja Lapangan (PKL).",
    "kode_ket_lengkap": "HM.340 - Hubungan dengan perguruan tinggi/ sekolah: magang, Pendidikan Sistem Ganda, Praktek Kerja Lapangan (PKL)."
  },
  {
    "kode_gabfas": "HM.350",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "350",
    "keterangan_fas": "Forum Kehumasan (Bakohumas/ Perhumas).",
    "kode_ket_lengkap": "HM.350 - Forum Kehumasan (Bakohumas/ Perhumas)."
  },
  {
    "kode_gabfas": "HM.360",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "360",
    "keterangan_fas": "Hubungan dengan media massa:",
    "kode_ket_lengkap": "HM.360 - Hubungan dengan media massa:"
  },
  {
    "kode_gabfas": "HM.360.a",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "360.a",
    "keterangan_fas": "a. Siaran pers/konferensi pers/pers release;",
    "kode_ket_lengkap": "HM.360.a - a. Siaran pers/konferensi pers/pers release;"
  },
  {
    "kode_gabfas": "HM.360.b",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "360.b",
    "keterangan_fas": "b. Kunjungan wartawan/ peliputan;",
    "kode_ket_lengkap": "HM.360.b - b. Kunjungan wartawan/ peliputan;"
  },
  {
    "kode_gabfas": "HM.360.c",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "360.c",
    "keterangan_fas": "c. Wawancara.",
    "kode_ket_lengkap": "HM.360.c - c. Wawancara."
  },
  {
    "kode_gabfas": "HM.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "400",
    "keterangan_fas": "DENGAR PENDAPAT/HEARING DPR",
    "kode_ket_lengkap": "HM.400 - DENGAR PENDAPAT/HEARING DPR"
  },
  {
    "kode_gabfas": "HM.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "500",
    "keterangan_fas": "PENYIAPAN BAHAN MATERI PIMPINAN",
    "kode_ket_lengkap": "HM.500 - PENYIAPAN BAHAN MATERI PIMPINAN"
  },
  {
    "kode_gabfas": "HM.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "600",
    "keterangan_fas": "PUBLIKASI MELALUI MEDIA CETAK MAUPUN ELEKTRONIK",
    "kode_ket_lengkap": "HM.600 - PUBLIKASI MELALUI MEDIA CETAK MAUPUN ELEKTRONIK"
  },
  {
    "kode_gabfas": "HM.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "700",
    "keterangan_fas": "PAMERAN / SAYEMBARA/ LOMBA/ FESTIVAL, PEMBUATAN SPANDUK DAN IKLAN",
    "kode_ket_lengkap": "HM.700 - PAMERAN / SAYEMBARA/ LOMBA/ FESTIVAL, PEMBUATAN SPANDUK DAN IKLAN"
  },
  {
    "kode_gabfas": "HM.800",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "800",
    "keterangan_fas": "PENGHARGAAN / KENANG-KENANGAN / CINDERA MATA",
    "kode_ket_lengkap": "HM.800 - PENGHARGAAN / KENANG-KENANGAN / CINDERA MATA"
  },
  {
    "kode_gabfas": "HM.900",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "HM - HUBUNGAN MASYARAKAT",
    "kode_depan": "HM",
    "kode_belakang": "900",
    "keterangan_fas": "UCAPAN TERIMA KASIH, UCAPAN SELAMAT, BELA SUNGKAWA, PERMOHONAN MAAF",
    "kode_ket_lengkap": "HM.900 - UCAPAN TERIMA KASIH, UCAPAN SELAMAT, BELA SUNGKAWA, PERMOHONAN MAAF"
  },
  {
    "kode_gabfas": "KA.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "0",
    "keterangan_fas": "PENCETAKAN",
    "kode_ket_lengkap": "KA.0 - PENCETAKAN"
  },
  {
    "kode_gabfas": "KA.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "10",
    "keterangan_fas": "Penyiapan pembuatan buku kerja dan kalender BPS.",
    "kode_ket_lengkap": "KA.010 - Penyiapan pembuatan buku kerja dan kalender BPS."
  },
  {
    "kode_gabfas": "KA.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "20",
    "keterangan_fas": "Penerimaan permintaan mencetak dan naskah yang akan dicetak.",
    "kode_ket_lengkap": "KA.020 - Penerimaan permintaan mencetak dan naskah yang akan dicetak."
  },
  {
    "kode_gabfas": "KA.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "30",
    "keterangan_fas": "Menyusun perencanaan cetak.",
    "kode_ket_lengkap": "KA.030 - Menyusun perencanaan cetak."
  },
  {
    "kode_gabfas": "KA.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "40",
    "keterangan_fas": "pencetakan naskah, surat, dokumen secara digital dan risograph.",
    "kode_ket_lengkap": "KA.040 - pencetakan naskah, surat, dokumen secara digital dan risograph."
  },
  {
    "kode_gabfas": "KA.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "100",
    "keterangan_fas": "PENGURUSAN SURAT",
    "kode_ket_lengkap": "KA.100 - PENGURUSAN SURAT"
  },
  {
    "kode_gabfas": "KA.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "110",
    "keterangan_fas": "Surat Masuk/ Surat Keluar.",
    "kode_ket_lengkap": "KA.110 - Surat Masuk/ Surat Keluar."
  },
  {
    "kode_gabfas": "KA.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "120",
    "keterangan_fas": "Penggunaan Aplikasi Surat Menyurat.",
    "kode_ket_lengkap": "KA.120 - Penggunaan Aplikasi Surat Menyurat."
  },
  {
    "kode_gabfas": "KA.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "200",
    "keterangan_fas": "PENGELOLAAN ARSIP DINAMIS",
    "kode_ket_lengkap": "KA.200 - PENGELOLAAN ARSIP DINAMIS"
  },
  {
    "kode_gabfas": "KA.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "210",
    "keterangan_fas": "Penyusunan Sistem Arsip.",
    "kode_ket_lengkap": "KA.210 - Penyusunan Sistem Arsip."
  },
  {
    "kode_gabfas": "KA.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "220",
    "keterangan_fas": "Penciptaan dan Pemberkasan Arsip.",
    "kode_ket_lengkap": "KA.220 - Penciptaan dan Pemberkasan Arsip."
  },
  {
    "kode_gabfas": "KA.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "230",
    "keterangan_fas": "Pengolahan Data Base menjadi Informasi.",
    "kode_ket_lengkap": "KA.230 - Pengolahan Data Base menjadi Informasi."
  },
  {
    "kode_gabfas": "KA.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "240",
    "keterangan_fas": "Alih Media.",
    "kode_ket_lengkap": "KA.240 - Alih Media."
  },
  {
    "kode_gabfas": "KA.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "300",
    "keterangan_fas": "PENYIMPANAN DAN PEMELIHARAAN ARSIP",
    "kode_ket_lengkap": "KA.300 - PENYIMPANAN DAN PEMELIHARAAN ARSIP"
  },
  {
    "kode_gabfas": "KA.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "310",
    "keterangan_fas": "Daftar Arsip.",
    "kode_ket_lengkap": "KA.310 - Daftar Arsip."
  },
  {
    "kode_gabfas": "KA.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "320",
    "keterangan_fas": "Pemeliharaan Arsip dan Ruang Penyimpanan (seperti kegiatan fumigasi).",
    "kode_ket_lengkap": "KA.320 - Pemeliharaan Arsip dan Ruang Penyimpanan (seperti kegiatan fumigasi)."
  },
  {
    "kode_gabfas": "KA.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "330",
    "keterangan_fas": "Daftar Pencarian Arsip.",
    "kode_ket_lengkap": "KA.330 - Daftar Pencarian Arsip."
  },
  {
    "kode_gabfas": "KA.340",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "340",
    "keterangan_fas": "Daftar Arsip Informasi Publik.",
    "kode_ket_lengkap": "KA.340 - Daftar Arsip Informasi Publik."
  },
  {
    "kode_gabfas": "KA.350",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "350",
    "keterangan_fas": "Daftar Arsip Vital/ Aset.",
    "kode_ket_lengkap": "KA.350 - Daftar Arsip Vital/ Aset."
  },
  {
    "kode_gabfas": "KA.360",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "360",
    "keterangan_fas": "Layanan Arsip (peminjam, pengguna arsip).",
    "kode_ket_lengkap": "KA.360 - Layanan Arsip (peminjam, pengguna arsip)."
  },
  {
    "kode_gabfas": "KA.370",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "370",
    "keterangan_fas": "Persetujuan Jadwal Retensi Arsip.",
    "kode_ket_lengkap": "KA.370 - Persetujuan Jadwal Retensi Arsip."
  },
  {
    "kode_gabfas": "KA.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "400",
    "keterangan_fas": "PEMINDAHAN ARSIP",
    "kode_ket_lengkap": "KA.400 - PEMINDAHAN ARSIP"
  },
  {
    "kode_gabfas": "KA.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "410",
    "keterangan_fas": "Pemindahan Arsip Inaktif.",
    "kode_ket_lengkap": "KA.410 - Pemindahan Arsip Inaktif."
  },
  {
    "kode_gabfas": "KA.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "420",
    "keterangan_fas": "Daftar Arsip yang Dipindahkan.",
    "kode_ket_lengkap": "KA.420 - Daftar Arsip yang Dipindahkan."
  },
  {
    "kode_gabfas": "KA.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "500",
    "keterangan_fas": "PEMUSNAHAN ARSIP YANG TIDAK BERNILAI GUNA",
    "kode_ket_lengkap": "KA.500 - PEMUSNAHAN ARSIP YANG TIDAK BERNILAI GUNA"
  },
  {
    "kode_gabfas": "KA.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "510",
    "keterangan_fas": "Berita Acara Pemusnahan.",
    "kode_ket_lengkap": "KA.510 - Berita Acara Pemusnahan."
  },
  {
    "kode_gabfas": "KA.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "520",
    "keterangan_fas": "Daftar Arsip yang Dimusnahkan.",
    "kode_ket_lengkap": "KA.520 - Daftar Arsip yang Dimusnahkan."
  },
  {
    "kode_gabfas": "KA.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "530",
    "keterangan_fas": "Rekomendasi/ Pertimbangan/ Pemusnahan Arsip dari ANRI.",
    "kode_ket_lengkap": "KA.530 - Rekomendasi/ Pertimbangan/ Pemusnahan Arsip dari ANRI."
  },
  {
    "kode_gabfas": "KA.540",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "540",
    "keterangan_fas": "Surat Keputusan Pemusnahan.",
    "kode_ket_lengkap": "KA.540 - Surat Keputusan Pemusnahan."
  },
  {
    "kode_gabfas": "KA.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "600",
    "keterangan_fas": "PENYERAHAN ARSIP STATIS",
    "kode_ket_lengkap": "KA.600 - PENYERAHAN ARSIP STATIS"
  },
  {
    "kode_gabfas": "KA.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "610",
    "keterangan_fas": "Berita Acara Serah Terima Arsip.",
    "kode_ket_lengkap": "KA.610 - Berita Acara Serah Terima Arsip."
  },
  {
    "kode_gabfas": "KA.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "620",
    "keterangan_fas": "Daftar Arsip yang Diserahkan.",
    "kode_ket_lengkap": "KA.620 - Daftar Arsip yang Diserahkan."
  },
  {
    "kode_gabfas": "KA.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "700",
    "keterangan_fas": "PEMBINAAN KEARSIPAN",
    "kode_ket_lengkap": "KA.700 - PEMBINAAN KEARSIPAN"
  },
  {
    "kode_gabfas": "KA.710",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "710",
    "keterangan_fas": "Pembinaan Arsiparis.",
    "kode_ket_lengkap": "KA.710 - Pembinaan Arsiparis."
  },
  {
    "kode_gabfas": "KA.720",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "720",
    "keterangan_fas": "Apresiasi/ Sosialisasi/Penyuluhan Kearsipan, Diklat Profesi.",
    "kode_ket_lengkap": "KA.720 - Apresiasi/ Sosialisasi/Penyuluhan Kearsipan, Diklat Profesi."
  },
  {
    "kode_gabfas": "KA.730",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "730",
    "keterangan_fas": "Bimbingan Teknis",
    "kode_ket_lengkap": "KA.730 - Bimbingan Teknis"
  },
  {
    "kode_gabfas": "KA.740",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "740",
    "keterangan_fas": "Penilaian dan sertifikasi SDM kearsipan",
    "kode_ket_lengkap": "KA.740 - Penilaian dan sertifikasi SDM kearsipan"
  },
  {
    "kode_gabfas": "KA.750",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "750",
    "keterangan_fas": "Supervisi dan Monitoring",
    "kode_ket_lengkap": "KA.750 - Supervisi dan Monitoring"
  },
  {
    "kode_gabfas": "KA.760",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "760",
    "keterangan_fas": "Penilaian dan Akreditasi Unit Kerja Kearsipan",
    "kode_ket_lengkap": "KA.760 - Penilaian dan Akreditasi Unit Kerja Kearsipan"
  },
  {
    "kode_gabfas": "KA.770",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "770",
    "keterangan_fas": "Implementasi Pengelolaan Arsip Elektronik",
    "kode_ket_lengkap": "KA.770 - Implementasi Pengelolaan Arsip Elektronik"
  },
  {
    "kode_gabfas": "KA.780",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "780",
    "keterangan_fas": "Penghargaan Kearsipan",
    "kode_ket_lengkap": "KA.780 - Penghargaan Kearsipan"
  },
  {
    "kode_gabfas": "KA.790",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "KA - KEARSIPAN",
    "kode_depan": "KA",
    "kode_belakang": "790",
    "keterangan_fas": "Pengawasan Kearsipan",
    "kode_ket_lengkap": "KA.790 - Pengawasan Kearsipan"
  },
  {
    "kode_gabfas": "RT.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "0",
    "keterangan_fas": "TELEKOMUNIKASI",
    "kode_ket_lengkap": "RT.000 - TELEKOMUNIKASI"
  },
  {
    "kode_gabfas": "RT.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "100",
    "keterangan_fas": "ADMINITRASI PENGGUNAAN FASILITAS KANTOR",
    "kode_ket_lengkap": "RT.100 - ADMINITRASI PENGGUNAAN FASILITAS KANTOR"
  },
  {
    "kode_gabfas": "RT.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "200",
    "keterangan_fas": "PENGURUSAN KENDARAAN DINAS",
    "kode_ket_lengkap": "RT.200 - PENGURUSAN KENDARAAN DINAS"
  },
  {
    "kode_gabfas": "RT.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "210",
    "keterangan_fas": "Pengurusan Surat Kendaraan Dinas.",
    "kode_ket_lengkap": "RT.210 - Pengurusan Surat Kendaraan Dinas."
  },
  {
    "kode_gabfas": "RT.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "220",
    "keterangan_fas": "Pemeliharaan dan Perbaikan.",
    "kode_ket_lengkap": "RT.220 - Pemeliharaan dan Perbaikan."
  },
  {
    "kode_gabfas": "RT.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "230",
    "keterangan_fas": "Pengurusan Kehilangan dan Masalah Kendaraan.",
    "kode_ket_lengkap": "RT.230 - Pengurusan Kehilangan dan Masalah Kendaraan."
  },
  {
    "kode_gabfas": "RT.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "300",
    "keterangan_fas": "PEMELIHARAAN GEDUNG DAN TAMAN",
    "kode_ket_lengkap": "RT.300 - PEMELIHARAAN GEDUNG DAN TAMAN"
  },
  {
    "kode_gabfas": "RT.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "310",
    "keterangan_fas": "Pertamanan/ Lanscaping.",
    "kode_ket_lengkap": "RT.310 - Pertamanan/ Lanscaping."
  },
  {
    "kode_gabfas": "RT.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "320",
    "keterangan_fas": "Penghijauan.",
    "kode_ket_lengkap": "RT.320 - Penghijauan."
  },
  {
    "kode_gabfas": "RT.330",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "330",
    "keterangan_fas": "Perbaikan Gedung.",
    "kode_ket_lengkap": "RT.330 - Perbaikan Gedung."
  },
  {
    "kode_gabfas": "RT.340",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "340",
    "keterangan_fas": "Perbaikan Rumah Dinas/Wisma.",
    "kode_ket_lengkap": "RT.340 - Perbaikan Rumah Dinas/Wisma."
  },
  {
    "kode_gabfas": "RT.350",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "350",
    "keterangan_fas": "Kebersihan Gedung dan Taman.",
    "kode_ket_lengkap": "RT.350 - Kebersihan Gedung dan Taman."
  },
  {
    "kode_gabfas": "RT.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "400",
    "keterangan_fas": "PENGELOLAAN JARINGAN LISTRIK, AIR, TELEPON DAN KOMPUTER",
    "kode_ket_lengkap": "RT.400 - PENGELOLAAN JARINGAN LISTRIK, AIR, TELEPON DAN KOMPUTER"
  },
  {
    "kode_gabfas": "RT.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "410",
    "keterangan_fas": "Perbaikan/ Pemeliharaan.",
    "kode_ket_lengkap": "RT.410 - Perbaikan/ Pemeliharaan."
  },
  {
    "kode_gabfas": "RT.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "420",
    "keterangan_fas": "Pemasangan.",
    "kode_ket_lengkap": "RT.420 - Pemasangan."
  },
  {
    "kode_gabfas": "RT.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "500",
    "keterangan_fas": "KETERTIBAN DAN KEAMANAN",
    "kode_ket_lengkap": "RT.500 - KETERTIBAN DAN KEAMANAN"
  },
  {
    "kode_gabfas": "RT.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "510",
    "keterangan_fas": "Pengamanan, penjagaan dan pengawasan terhadap pejabat, kantor, dan rumah dinas:",
    "kode_ket_lengkap": "RT.510 - Pengamanan, penjagaan dan pengawasan terhadap pejabat, kantor, dan rumah dinas:"
  },
  {
    "kode_gabfas": "RT.511",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "511",
    "keterangan_fas": "Daftar Nama Satuan Pengamanan.",
    "kode_ket_lengkap": "RT.511 - Daftar Nama Satuan Pengamanan."
  },
  {
    "kode_gabfas": "RT.512",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "512",
    "keterangan_fas": "Daftar Jaga/ Daftar Piket.",
    "kode_ket_lengkap": "RT.512 - Daftar Jaga/ Daftar Piket."
  },
  {
    "kode_gabfas": "RT.513",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "513",
    "keterangan_fas": "Surat Ijin Keluar Masuk Orang atau Barang.",
    "kode_ket_lengkap": "RT.513 - Surat Ijin Keluar Masuk Orang atau Barang."
  },
  {
    "kode_gabfas": "RT.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "520",
    "keterangan_fas": "Laporan Ketertiban dan Keamanan:",
    "kode_ket_lengkap": "RT.520 - Laporan Ketertiban dan Keamanan:"
  },
  {
    "kode_gabfas": "RT.521",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "521",
    "keterangan_fas": "Kehilangan, kerusakan, kecelakaaan, gangguan.",
    "kode_ket_lengkap": "RT.521 - Kehilangan, kerusakan, kecelakaaan, gangguan."
  },
  {
    "kode_gabfas": "RT.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "RT - KERUMAHTANGGAAN",
    "kode_depan": "RT",
    "kode_belakang": "600",
    "keterangan_fas": "ADMINISTRASI PENGELOLAAN PARKIR",
    "kode_ket_lengkap": "RT.600 - ADMINISTRASI PENGELOLAAN PARKIR"
  },
  {
    "kode_gabfas": "PL.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "0",
    "keterangan_fas": "Rencana Kebutuhan Barang dan Jasa",
    "kode_ket_lengkap": "PL.0 - Rencana Kebutuhan Barang dan Jasa"
  },
  {
    "kode_gabfas": "PL.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "10",
    "keterangan_fas": "Usulan Unit Kerja",
    "kode_ket_lengkap": "PL.010 - Usulan Unit Kerja"
  },
  {
    "kode_gabfas": "PL.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "20",
    "keterangan_fas": "Rencana Kebutuhan lembaga Pusat/Daerah",
    "kode_ket_lengkap": "PL.020 - Rencana Kebutuhan lembaga Pusat/Daerah"
  },
  {
    "kode_gabfas": "PL.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "100",
    "keterangan_fas": "Berkas Perkenalan",
    "kode_ket_lengkap": "PL.100 - Berkas Perkenalan"
  },
  {
    "kode_gabfas": "PL.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "200",
    "keterangan_fas": "Pengadaan Barang",
    "kode_ket_lengkap": "PL.200 - Pengadaan Barang"
  },
  {
    "kode_gabfas": "PL.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "210",
    "keterangan_fas": "Pengadaan/pembelian barang tidak melalui lelang",
    "kode_ket_lengkap": "PL.210 - Pengadaan/pembelian barang tidak melalui lelang"
  },
  {
    "kode_gabfas": "PL.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "220",
    "keterangan_fas": "Pengadaan/pembelian barang melalui lelang",
    "kode_ket_lengkap": "PL.220 - Pengadaan/pembelian barang melalui lelang"
  },
  {
    "kode_gabfas": "PL.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "230",
    "keterangan_fas": "Perolehan barang melalui bantuan/hibah",
    "kode_ket_lengkap": "PL.230 - Perolehan barang melalui bantuan/hibah"
  },
  {
    "kode_gabfas": "PL.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "240",
    "keterangan_fas": "Pengadaan barang melalui tukar menukar",
    "kode_ket_lengkap": "PL.240 - Pengadaan barang melalui tukar menukar"
  },
  {
    "kode_gabfas": "PL.250",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "250",
    "keterangan_fas": "Pemanfaatan barang melalui pinjam pakai",
    "kode_ket_lengkap": "PL.250 - Pemanfaatan barang melalui pinjam pakai"
  },
  {
    "kode_gabfas": "PL.260",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "260",
    "keterangan_fas": "Pemanfaatan barang melalui sewa",
    "kode_ket_lengkap": "PL.260 - Pemanfaatan barang melalui sewa"
  },
  {
    "kode_gabfas": "PL.270",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "270",
    "keterangan_fas": "Pemanfaatan barang melalui kerjasama pemanfaatan",
    "kode_ket_lengkap": "PL.270 - Pemanfaatan barang melalui kerjasama pemanfaatan"
  },
  {
    "kode_gabfas": "PL.280",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "280",
    "keterangan_fas": "Pemanfaatan barang melalui bangun serah guna/bangun serah guna",
    "kode_ket_lengkap": "PL.280 - Pemanfaatan barang melalui bangun serah guna/bangun serah guna"
  },
  {
    "kode_gabfas": "PL.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "300",
    "keterangan_fas": "Pengadaan Jasa",
    "kode_ket_lengkap": "PL.300 - Pengadaan Jasa"
  },
  {
    "kode_gabfas": "PL.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "400",
    "keterangan_fas": "Laporan kemajuan pelaksanaan belanja modal",
    "kode_ket_lengkap": "PL.400 - Laporan kemajuan pelaksanaan belanja modal"
  },
  {
    "kode_gabfas": "PL.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "500",
    "keterangan_fas": "INVENTARISASI",
    "kode_ket_lengkap": "PL.500 - INVENTARISASI"
  },
  {
    "kode_gabfas": "PL.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "510",
    "keterangan_fas": "Inventarisasi Ruangan/Gedung/Bangunan.",
    "kode_ket_lengkap": "PL.510 - Inventarisasi Ruangan/Gedung/Bangunan."
  },
  {
    "kode_gabfas": "PL.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "520",
    "keterangan_fas": "Inventarisasi Barang.",
    "kode_ket_lengkap": "PL.520 - Inventarisasi Barang."
  },
  {
    "kode_gabfas": "PL.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "530",
    "keterangan_fas": "Penyusunan Laporan Tahunan Inventaris BMN",
    "kode_ket_lengkap": "PL.530 - Penyusunan Laporan Tahunan Inventaris BMN"
  },
  {
    "kode_gabfas": "PL.540",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "540",
    "keterangan_fas": "Sensus BMN",
    "kode_ket_lengkap": "PL.540 - Sensus BMN"
  },
  {
    "kode_gabfas": "PL.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "600",
    "keterangan_fas": "PENYIMPANAN",
    "kode_ket_lengkap": "PL.600 - PENYIMPANAN"
  },
  {
    "kode_gabfas": "PL.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "610",
    "keterangan_fas": "Penatausahaan Penyimpanan Barang/Publikasi :",
    "kode_ket_lengkap": "PL.610 - Penatausahaan Penyimpanan Barang/Publikasi :"
  },
  {
    "kode_gabfas": "PL.611",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "611",
    "keterangan_fas": "Tanda terima/ surat pengantar/ surat pengiriman barang",
    "kode_ket_lengkap": "PL.611 - Tanda terima/ surat pengantar/ surat pengiriman barang"
  },
  {
    "kode_gabfas": "PL.612",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "612",
    "keterangan_fas": "Surat Pernyataan harga dan mutu barang",
    "kode_ket_lengkap": "PL.612 - Surat Pernyataan harga dan mutu barang"
  },
  {
    "kode_gabfas": "PL.613",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "613",
    "keterangan_fas": "Berita Acara serah terima barang hasil pengadaan",
    "kode_ket_lengkap": "PL.613 - Berita Acara serah terima barang hasil pengadaan"
  },
  {
    "kode_gabfas": "PL.614",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "614",
    "keterangan_fas": "Buku Penerimaan",
    "kode_ket_lengkap": "PL.614 - Buku Penerimaan"
  },
  {
    "kode_gabfas": "PL.615",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "615",
    "keterangan_fas": "Buku Persediaan barang/kartu stock barang",
    "kode_ket_lengkap": "PL.615 - Buku Persediaan barang/kartu stock barang"
  },
  {
    "kode_gabfas": "PL.616",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "616",
    "keterangan_fas": "Kartu barang/kartu gudang",
    "kode_ket_lengkap": "PL.616 - Kartu barang/kartu gudang"
  },
  {
    "kode_gabfas": "PL.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "620",
    "keterangan_fas": "Penyusunan Laporan persedian barang",
    "kode_ket_lengkap": "PL.620 - Penyusunan Laporan persedian barang"
  },
  {
    "kode_gabfas": "PL.700",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "700",
    "keterangan_fas": "PENYALURAN",
    "kode_ket_lengkap": "PL.700 - PENYALURAN"
  },
  {
    "kode_gabfas": "PL.710",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "710",
    "keterangan_fas": "Penatausahaan penyaluran barang/publikasi",
    "kode_ket_lengkap": "PL.710 - Penatausahaan penyaluran barang/publikasi"
  },
  {
    "kode_gabfas": "PL.711",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "711",
    "keterangan_fas": "Surat Permintaan dari unit kerja/ formulir permintaan",
    "kode_ket_lengkap": "PL.711 - Surat Permintaan dari unit kerja/ formulir permintaan"
  },
  {
    "kode_gabfas": "PL.712",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "712",
    "keterangan_fas": "Surat Perintah Mengeluarkan Barang (SPMB)",
    "kode_ket_lengkap": "PL.712 - Surat Perintah Mengeluarkan Barang (SPMB)"
  },
  {
    "kode_gabfas": "PL.713",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "713",
    "keterangan_fas": "Surat Perintah Mengeluarkan barang Inventaris",
    "kode_ket_lengkap": "PL.713 - Surat Perintah Mengeluarkan barang Inventaris"
  },
  {
    "kode_gabfas": "PL.714",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "714",
    "keterangan_fas": "Berita Acara Serah terima Distribusi Barang",
    "kode_ket_lengkap": "PL.714 - Berita Acara Serah terima Distribusi Barang"
  },
  {
    "kode_gabfas": "PL.800",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "800",
    "keterangan_fas": "PENGHAPUSAN BMN",
    "kode_ket_lengkap": "PL.800 - PENGHAPUSAN BMN"
  },
  {
    "kode_gabfas": "PL.810",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "810",
    "keterangan_fas": "Penghapusan Barang Bergerak/Barang Inventaris Kantor",
    "kode_ket_lengkap": "PL.810 - Penghapusan Barang Bergerak/Barang Inventaris Kantor"
  },
  {
    "kode_gabfas": "PL.900",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PL - PERLENGKAPAN",
    "kode_depan": "PL",
    "kode_belakang": "900",
    "keterangan_fas": "BUKTI-BUKTI KEPEMILIKAN DAN KELENGKAPAN BMN",
    "kode_ket_lengkap": "PL.900 - BUKTI-BUKTI KEPEMILIKAN DAN KELENGKAPAN BMN"
  },
  {
    "kode_gabfas": "DL.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "0",
    "keterangan_fas": "PERENCANAAN DIKLAT",
    "kode_ket_lengkap": "DL.0 - PERENCANAAN DIKLAT"
  },
  {
    "kode_gabfas": "DL.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "10",
    "keterangan_fas": "Analisa Kebutuhan Penyelenggaraan Diklat.",
    "kode_ket_lengkap": "DL.010 - Analisa Kebutuhan Penyelenggaraan Diklat."
  },
  {
    "kode_gabfas": "DL.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "20",
    "keterangan_fas": "Sistem dan Metode.",
    "kode_ket_lengkap": "DL.020 - Sistem dan Metode."
  },
  {
    "kode_gabfas": "DL.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "30",
    "keterangan_fas": "Kurikulum.",
    "kode_ket_lengkap": "DL.030 - Kurikulum."
  },
  {
    "kode_gabfas": "DL.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "40",
    "keterangan_fas": "Bahan Ajar/ Modul.",
    "kode_ket_lengkap": "DL.040 - Bahan Ajar/ Modul."
  },
  {
    "kode_gabfas": "DL.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "50",
    "keterangan_fas": "Konsultasi Penyelenggaraan Diklat.",
    "kode_ket_lengkap": "DL.050 - Konsultasi Penyelenggaraan Diklat."
  },
  {
    "kode_gabfas": "DL.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "100",
    "keterangan_fas": "AKREDITASI LEMBAGA DIKLAT",
    "kode_ket_lengkap": "DL.100 - AKREDITASI LEMBAGA DIKLAT"
  },
  {
    "kode_gabfas": "DL.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "110",
    "keterangan_fas": "Surat Permohonan Akreditasi",
    "kode_ket_lengkap": "DL.110 - Surat Permohonan Akreditasi"
  },
  {
    "kode_gabfas": "DL.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "120",
    "keterangan_fas": "Laporan Hasil Verifikasi Lapangan",
    "kode_ket_lengkap": "DL.120 - Laporan Hasil Verifikasi Lapangan"
  },
  {
    "kode_gabfas": "DL.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "130",
    "keterangan_fas": "Berita Acara Rapat Verifikasi",
    "kode_ket_lengkap": "DL.130 - Berita Acara Rapat Verifikasi"
  },
  {
    "kode_gabfas": "DL.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "140",
    "keterangan_fas": "Berita Acara Rapat Tim Penilai",
    "kode_ket_lengkap": "DL.140 - Berita Acara Rapat Tim Penilai"
  },
  {
    "kode_gabfas": "DL.150",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "150",
    "keterangan_fas": "Surat Keputusan Penetapan Akreditasi",
    "kode_ket_lengkap": "DL.150 - Surat Keputusan Penetapan Akreditasi"
  },
  {
    "kode_gabfas": "DL.160",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "160",
    "keterangan_fas": "Sertifikat Akreditasi",
    "kode_ket_lengkap": "DL.160 - Sertifikat Akreditasi"
  },
  {
    "kode_gabfas": "DL.170",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "170",
    "keterangan_fas": "Laporan Akreditasi Lembaga Diklat",
    "kode_ket_lengkap": "DL.170 - Laporan Akreditasi Lembaga Diklat"
  },
  {
    "kode_gabfas": "DL.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "200",
    "keterangan_fas": "PENYELENGGARAAN DIKLAT",
    "kode_ket_lengkap": "DL.200 - PENYELENGGARAAN DIKLAT"
  },
  {
    "kode_gabfas": "DL.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "210",
    "keterangan_fas": "Prajabatan.",
    "kode_ket_lengkap": "DL.210 - Prajabatan."
  },
  {
    "kode_gabfas": "DL.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "220",
    "keterangan_fas": "Kepemimpinan.",
    "kode_ket_lengkap": "DL.220 - Kepemimpinan."
  },
  {
    "kode_gabfas": "DL.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "230",
    "keterangan_fas": "",
    "kode_ket_lengkap": "DL.230 - "
  },
  {
    "kode_gabfas": "DL.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "240",
    "keterangan_fas": "Fungsional. Teknis.",
    "kode_ket_lengkap": "DL.240 - Fungsional. Teknis."
  },
  {
    "kode_gabfas": "DL.250",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "250",
    "keterangan_fas": "Evaluasi Pasca Diklat.",
    "kode_ket_lengkap": "DL.250 - Evaluasi Pasca Diklat."
  },
  {
    "kode_gabfas": "DL.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "300",
    "keterangan_fas": "SERTIFIKASI SUMBERDAYA MANUSIA KEDIKLATAN",
    "kode_ket_lengkap": "DL.300 - SERTIFIKASI SUMBERDAYA MANUSIA KEDIKLATAN"
  },
  {
    "kode_gabfas": "DL.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "400",
    "keterangan_fas": "SISTEM INFORMASI DIKLAT",
    "kode_ket_lengkap": "DL.400 - SISTEM INFORMASI DIKLAT"
  },
  {
    "kode_gabfas": "DL.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "410",
    "keterangan_fas": "Data Lembaga Diklat.",
    "kode_ket_lengkap": "DL.410 - Data Lembaga Diklat."
  },
  {
    "kode_gabfas": "DL.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "420",
    "keterangan_fas": "Data Prasarana Diklat.",
    "kode_ket_lengkap": "DL.420 - Data Prasarana Diklat."
  },
  {
    "kode_gabfas": "DL.430",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "430",
    "keterangan_fas": "Data Sarana Diklat.",
    "kode_ket_lengkap": "DL.430 - Data Sarana Diklat."
  },
  {
    "kode_gabfas": "DL.440",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "440",
    "keterangan_fas": "Data Pengelola Diklat.",
    "kode_ket_lengkap": "DL.440 - Data Pengelola Diklat."
  },
  {
    "kode_gabfas": "DL.450",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "450",
    "keterangan_fas": "Data Penyelenggara Diklat.",
    "kode_ket_lengkap": "DL.450 - Data Penyelenggara Diklat."
  },
  {
    "kode_gabfas": "DL.460",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "460",
    "keterangan_fas": "Data Widyaiswara.",
    "kode_ket_lengkap": "DL.460 - Data Widyaiswara."
  },
  {
    "kode_gabfas": "DL.470",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "470",
    "keterangan_fas": "Data Program Diklat.",
    "kode_ket_lengkap": "DL.470 - Data Program Diklat."
  },
  {
    "kode_gabfas": "DL.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "500",
    "keterangan_fas": "REGISTRASI SERTIFIKASI/STTPL Peserta Diklat",
    "kode_ket_lengkap": "DL.500 - REGISTRASI SERTIFIKASI/STTPL Peserta Diklat"
  },
  {
    "kode_gabfas": "DL.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "510",
    "keterangan_fas": "Surat Permohonan Kode Registrasi.",
    "kode_ket_lengkap": "DL.510 - Surat Permohonan Kode Registrasi."
  },
  {
    "kode_gabfas": "DL.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "520",
    "keterangan_fas": "Buku Registrasi.",
    "kode_ket_lengkap": "DL.520 - Buku Registrasi."
  },
  {
    "kode_gabfas": "DL.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "530",
    "keterangan_fas": "Surat Penyampaian Kode Registrasi.",
    "kode_ket_lengkap": "DL.530 - Surat Penyampaian Kode Registrasi."
  },
  {
    "kode_gabfas": "DL.600",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "600",
    "keterangan_fas": "EVALUASI PENYELENGGARAAN DIKLAT",
    "kode_ket_lengkap": "DL.600 - EVALUASI PENYELENGGARAAN DIKLAT"
  },
  {
    "kode_gabfas": "DL.610",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "610",
    "keterangan_fas": "Evaluasi Materi Penyelenggaraan.",
    "kode_ket_lengkap": "DL.610 - Evaluasi Materi Penyelenggaraan."
  },
  {
    "kode_gabfas": "DL.620",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "620",
    "keterangan_fas": "Evaluasi Pengajar/Instruktur/Fasilitator.",
    "kode_ket_lengkap": "DL.620 - Evaluasi Pengajar/Instruktur/Fasilitator."
  },
  {
    "kode_gabfas": "DL.630",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "630",
    "keterangan_fas": "Evaluasi Peserta.",
    "kode_ket_lengkap": "DL.630 - Evaluasi Peserta."
  },
  {
    "kode_gabfas": "DL.640",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "640",
    "keterangan_fas": "Evaluasi Sarana dan Prasarana.",
    "kode_ket_lengkap": "DL.640 - Evaluasi Sarana dan Prasarana."
  },
  {
    "kode_gabfas": "DL.650",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "650",
    "keterangan_fas": "Evaluasi Alumni Peserta.",
    "kode_ket_lengkap": "DL.650 - Evaluasi Alumni Peserta."
  },
  {
    "kode_gabfas": "DL.660",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "660",
    "keterangan_fas": "Laporan Penyelenggaran.",
    "kode_ket_lengkap": "DL.660 - Laporan Penyelenggaran."
  },
  {
    "kode_gabfas": "DL.670",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "DL - PENDIDIKAN DAN PELATIHAN",
    "kode_depan": "DL",
    "kode_belakang": "670",
    "keterangan_fas": "Evaluasi Alumni Diklat",
    "kode_ket_lengkap": "DL.670 - Evaluasi Alumni Diklat"
  },
  {
    "kode_gabfas": "PK.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "0",
    "keterangan_fas": "PENYIMPANAN DEPOSIT BAHAN PUSTAKA",
    "kode_ket_lengkap": "PK.0 - PENYIMPANAN DEPOSIT BAHAN PUSTAKA"
  },
  {
    "kode_gabfas": "PK.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "10",
    "keterangan_fas": "Bukti Penerimaan Koleksi Bahan Pustaka Deposit.",
    "kode_ket_lengkap": "PK.010 - Bukti Penerimaan Koleksi Bahan Pustaka Deposit."
  },
  {
    "kode_gabfas": "PK.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "20",
    "keterangan_fas": "Administrasi Pengolahan Deposit Bahan Pustaka.",
    "kode_ket_lengkap": "PK.020 - Administrasi Pengolahan Deposit Bahan Pustaka."
  },
  {
    "kode_gabfas": "PK.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "100",
    "keterangan_fas": "PENGADAAN BAHAN PUSTAKA",
    "kode_ket_lengkap": "PK.100 - PENGADAAN BAHAN PUSTAKA"
  },
  {
    "kode_gabfas": "PK.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "110",
    "keterangan_fas": "Buku Induk Koleksi.",
    "kode_ket_lengkap": "PK.110 - Buku Induk Koleksi."
  },
  {
    "kode_gabfas": "PK.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "120",
    "keterangan_fas": "Daftar Buku Terseleksi.",
    "kode_ket_lengkap": "PK.120 - Daftar Buku Terseleksi."
  },
  {
    "kode_gabfas": "PK.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "130",
    "keterangan_fas": "Daftar Buku Dalam Pemesanan.",
    "kode_ket_lengkap": "PK.130 - Daftar Buku Dalam Pemesanan."
  },
  {
    "kode_gabfas": "PK.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "140",
    "keterangan_fas": "Daftar Buku Dalam Permintaan.",
    "kode_ket_lengkap": "PK.140 - Daftar Buku Dalam Permintaan."
  },
  {
    "kode_gabfas": "PK.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "200",
    "keterangan_fas": "PENGOLAHAN BAHAN PUSTAKA",
    "kode_ket_lengkap": "PK.200 - PENGOLAHAN BAHAN PUSTAKA"
  },
  {
    "kode_gabfas": "PK.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "210",
    "keterangan_fas": "Lembar Kerja Pengolahan Bahan Pustaka (buram, pengkatalogan).",
    "kode_ket_lengkap": "PK.210 - Lembar Kerja Pengolahan Bahan Pustaka (buram, pengkatalogan)."
  },
  {
    "kode_gabfas": "PK.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "220",
    "keterangan_fas": "Shell List/Jajaran Kartu Utama (master list).",
    "kode_ket_lengkap": "PK.220 - Shell List/Jajaran Kartu Utama (master list)."
  },
  {
    "kode_gabfas": "PK.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "230",
    "keterangan_fas": "Daftar Tambahan Buku (assesion list).",
    "kode_ket_lengkap": "PK.230 - Daftar Tambahan Buku (assesion list)."
  },
  {
    "kode_gabfas": "PK.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "240",
    "keterangan_fas": "Daftar/Jajaran Kendali (subjek dan pengarang).",
    "kode_ket_lengkap": "PK.240 - Daftar/Jajaran Kendali (subjek dan pengarang)."
  },
  {
    "kode_gabfas": "PK.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "300",
    "keterangan_fas": "LAYANAN JASA PERPUSTAKAAN DAN INFORMASI",
    "kode_ket_lengkap": "PK.300 - LAYANAN JASA PERPUSTAKAAN DAN INFORMASI"
  },
  {
    "kode_gabfas": "PK.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "310",
    "keterangan_fas": "Data dan - 28 -tatistic anggota, pengunjung dan peminjaman bahan pustaka.",
    "kode_ket_lengkap": "PK.310 - Data dan - 28 -tatistic anggota, pengunjung dan peminjaman bahan pustaka."
  },
  {
    "kode_gabfas": "PK.320",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "320",
    "keterangan_fas": "Pertanyaan, Rujukan dan Jawaban.",
    "kode_ket_lengkap": "PK.320 - Pertanyaan, Rujukan dan Jawaban."
  },
  {
    "kode_gabfas": "PK.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "400",
    "keterangan_fas": "PRESERVASI BAHAN PUSTAKA",
    "kode_ket_lengkap": "PK.400 - PRESERVASI BAHAN PUSTAKA"
  },
  {
    "kode_gabfas": "PK.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "410",
    "keterangan_fas": "Survei Kondisi Bahan Pustaka.",
    "kode_ket_lengkap": "PK.410 - Survei Kondisi Bahan Pustaka."
  },
  {
    "kode_gabfas": "PK.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "420",
    "keterangan_fas": "Reprografi Bahan Pustaka.",
    "kode_ket_lengkap": "PK.420 - Reprografi Bahan Pustaka."
  },
  {
    "kode_gabfas": "PK.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "500",
    "keterangan_fas": "PEMBINAAN PERPUSTAKAAN",
    "kode_ket_lengkap": "PK.500 - PEMBINAAN PERPUSTAKAAN"
  },
  {
    "kode_gabfas": "PK.510",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "510",
    "keterangan_fas": "Bimbingan Teknis.",
    "kode_ket_lengkap": "PK.510 - Bimbingan Teknis."
  },
  {
    "kode_gabfas": "PK.520",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "520",
    "keterangan_fas": "Penyuluhan.",
    "kode_ket_lengkap": "PK.520 - Penyuluhan."
  },
  {
    "kode_gabfas": "PK.530",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PK - KEPUSTAKAAN",
    "kode_depan": "PK",
    "kode_belakang": "530",
    "keterangan_fas": "Sosialisasi.",
    "kode_ket_lengkap": "PK.530 - Sosialisasi."
  },
  {
    "kode_gabfas": "IF.000",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "0",
    "keterangan_fas": "RENCANA STRATEGIS MASTERPLAN PEMBANGUNAN SISTEM INFORMASI",
    "kode_ket_lengkap": "IF.000 - RENCANA STRATEGIS MASTERPLAN PEMBANGUNAN SISTEM INFORMASI"
  },
  {
    "kode_gabfas": "IF.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "100",
    "keterangan_fas": "DOKUMENTASI ARSITEKTUR",
    "kode_ket_lengkap": "IF.100 - DOKUMENTASI ARSITEKTUR"
  },
  {
    "kode_gabfas": "IF.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "110",
    "keterangan_fas": "Sistem Informasi.",
    "kode_ket_lengkap": "IF.110 - Sistem Informasi."
  },
  {
    "kode_gabfas": "IF.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "120",
    "keterangan_fas": "Sistem Aplikasi.",
    "kode_ket_lengkap": "IF.120 - Sistem Aplikasi."
  },
  {
    "kode_gabfas": "IF.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "130",
    "keterangan_fas": "Infrastruktur.",
    "kode_ket_lengkap": "IF.130 - Infrastruktur."
  },
  {
    "kode_gabfas": "IF.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "200",
    "keterangan_fas": "PEREKAMAN DAN PEMUTAKHIRAN DATA",
    "kode_ket_lengkap": "IF.200 - PEREKAMAN DAN PEMUTAKHIRAN DATA"
  },
  {
    "kode_gabfas": "IF.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "210",
    "keterangan_fas": "Formulir Isian.",
    "kode_ket_lengkap": "IF.210 - Formulir Isian."
  },
  {
    "kode_gabfas": "IF.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "220",
    "keterangan_fas": "Daftar Petugas Perekaman.",
    "kode_ket_lengkap": "IF.220 - Daftar Petugas Perekaman."
  },
  {
    "kode_gabfas": "IF.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "230",
    "keterangan_fas": "Jadwal Pelaksanaan.",
    "kode_ket_lengkap": "IF.230 - Jadwal Pelaksanaan."
  },
  {
    "kode_gabfas": "IF.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "240",
    "keterangan_fas": "Laporan Hasil Perekaman dan Pemutakhiran Data.",
    "kode_ket_lengkap": "IF.240 - Laporan Hasil Perekaman dan Pemutakhiran Data."
  },
  {
    "kode_gabfas": "IF.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "300",
    "keterangan_fas": "MIGRASI SISTEM APLIKASI DATA",
    "kode_ket_lengkap": "IF.300 - MIGRASI SISTEM APLIKASI DATA"
  },
  {
    "kode_gabfas": "IF.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "400",
    "keterangan_fas": "DOKUMEN HOSTING",
    "kode_ket_lengkap": "IF.400 - DOKUMEN HOSTING"
  },
  {
    "kode_gabfas": "IF.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "410",
    "keterangan_fas": "Formulir Permintaan Hosting.",
    "kode_ket_lengkap": "IF.410 - Formulir Permintaan Hosting."
  },
  {
    "kode_gabfas": "IF.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "420",
    "keterangan_fas": "Layanan Hasil Uji Kelayakan.",
    "kode_ket_lengkap": "IF.420 - Layanan Hasil Uji Kelayakan."
  },
  {
    "kode_gabfas": "IF.430",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "430",
    "keterangan_fas": "Laporan Pelaksanaan Hosting.",
    "kode_ket_lengkap": "IF.430 - Laporan Pelaksanaan Hosting."
  },
  {
    "kode_gabfas": "IF.500",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "IF - INFORMATIKA",
    "kode_depan": "IF",
    "kode_belakang": "500",
    "keterangan_fas": "LAYANAN BACK-UP DATA DIGITAL",
    "kode_ket_lengkap": "IF.500 - LAYANAN BACK-UP DATA DIGITAL"
  },
  {
    "kode_gabfas": "PW.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "0",
    "keterangan_fas": "RENCANA PENGAWASAN",
    "kode_ket_lengkap": "PW.0 - RENCANA PENGAWASAN"
  },
  {
    "kode_gabfas": "PW.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "10",
    "keterangan_fas": "Rencana Strategis Pengawasan.",
    "kode_ket_lengkap": "PW.010 - Rencana Strategis Pengawasan."
  },
  {
    "kode_gabfas": "PW.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "20",
    "keterangan_fas": "Rencana Kerja Tahunan.",
    "kode_ket_lengkap": "PW.020 - Rencana Kerja Tahunan."
  },
  {
    "kode_gabfas": "PW.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "30",
    "keterangan_fas": "Rencana Kinerja Tahunan.",
    "kode_ket_lengkap": "PW.030 - Rencana Kinerja Tahunan."
  },
  {
    "kode_gabfas": "PW.040",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "40",
    "keterangan_fas": "Penetapan Kinerja Tahunan.",
    "kode_ket_lengkap": "PW.040 - Penetapan Kinerja Tahunan."
  },
  {
    "kode_gabfas": "PW.050",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "50",
    "keterangan_fas": "Rakor Pengawasan Tingkat Nasional.",
    "kode_ket_lengkap": "PW.050 - Rakor Pengawasan Tingkat Nasional."
  },
  {
    "kode_gabfas": "PW.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "100",
    "keterangan_fas": "PELAKSANAAN PENGAWASAN",
    "kode_ket_lengkap": "PW.100 - PELAKSANAAN PENGAWASAN"
  },
  {
    "kode_gabfas": "PW.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "110",
    "keterangan_fas": "Naskah-naskah yang berkaitan dengan audit mulai dari surat penugasan sampai dengan surat menyurat.",
    "kode_ket_lengkap": "PW.110 - Naskah-naskah yang berkaitan dengan audit mulai dari surat penugasan sampai dengan surat menyurat."
  },
  {
    "kode_gabfas": "PW.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "120",
    "keterangan_fas": "Laporan Hasil Audit (LHA), Laporan Hasil Pemeriksaaan Operasional (LHPO), Laporan Hasil Evaluasi (LHE), Laporan Akuntan (LA), Laporan Auditor Independent (LAI) yang memerlukan Tindak Lanjut (TL).",
    "kode_ket_lengkap": "PW.120 - Laporan Hasil Audit (LHA), Laporan Hasil Pemeriksaaan Operasional (LHPO), Laporan Hasil Evaluasi (LHE), Laporan Akuntan (LA), Laporan Auditor Independent (LAI) yang memerlukan Tindak Lanjut (TL)."
  },
  {
    "kode_gabfas": "PW.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "130",
    "keterangan_fas": "Laporan Hasil Audit Investigasi (LHAI) yang mengandung unsur Tindak Pidana Korupsi (TPK) dan memerlukan tindak lanjut.",
    "kode_ket_lengkap": "PW.130 - Laporan Hasil Audit Investigasi (LHAI) yang mengandung unsur Tindak Pidana Korupsi (TPK) dan memerlukan tindak lanjut."
  },
  {
    "kode_gabfas": "PW.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "140",
    "keterangan_fas": "Laporan Perkembangan Penanganan Surat Pengaduan Masyarakat.",
    "kode_ket_lengkap": "PW.140 - Laporan Perkembangan Penanganan Surat Pengaduan Masyarakat."
  },
  {
    "kode_gabfas": "PW.150",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "150",
    "keterangan_fas": "Laporan Pemutakhiran Data.",
    "kode_ket_lengkap": "PW.150 - Laporan Pemutakhiran Data."
  },
  {
    "kode_gabfas": "PW.160",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "160",
    "keterangan_fas": "Laporan Perkembangan BMN.",
    "kode_ket_lengkap": "PW.160 - Laporan Perkembangan BMN."
  },
  {
    "kode_gabfas": "PW.170",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "170",
    "keterangan_fas": "Laporan kegiatan pendampingan penyusunan laporan keuangan dan Reviu Departmen/ LPND.",
    "kode_ket_lengkap": "PW.170 - Laporan kegiatan pendampingan penyusunan laporan keuangan dan Reviu Departmen/ LPND."
  },
  {
    "kode_gabfas": "PW.180",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "PW - PENGAWASAN",
    "kode_depan": "PW",
    "kode_belakang": "180",
    "keterangan_fas": "Good Corporate Governance (GCG).",
    "kode_ket_lengkap": "PW.180 - Good Corporate Governance (GCG)."
  },
  {
    "kode_gabfas": "Ts.0",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "0",
    "keterangan_fas": "PENYUSUNAN RENCANA KEGIATAN BIDANG TRANSFORMASI STATISTIK (TOR)",
    "kode_ket_lengkap": "Ts.0 - PENYUSUNAN RENCANA KEGIATAN BIDANG TRANSFORMASI STATISTIK (TOR)"
  },
  {
    "kode_gabfas": "Ts.010",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "10",
    "keterangan_fas": "Transformasi Proses Bisnis Statistik.",
    "kode_ket_lengkap": "Ts.010 - Transformasi Proses Bisnis Statistik."
  },
  {
    "kode_gabfas": "Ts.020",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "20",
    "keterangan_fas": "Transformasi TIK dan Komunikasi.",
    "kode_ket_lengkap": "Ts.020 - Transformasi TIK dan Komunikasi."
  },
  {
    "kode_gabfas": "Ts.030",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "30",
    "keterangan_fas": "Transformasi Manajemen Sumberdaya Manusia dan Kelembagaan.",
    "kode_ket_lengkap": "Ts.030 - Transformasi Manajemen Sumberdaya Manusia dan Kelembagaan."
  },
  {
    "kode_gabfas": "Ts.100",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "100",
    "keterangan_fas": "PENYUSUNAN BAHAN TERKAIT TRANSFORMASI STATISTIK",
    "kode_ket_lengkap": "Ts.100 - PENYUSUNAN BAHAN TERKAIT TRANSFORMASI STATISTIK"
  },
  {
    "kode_gabfas": "Ts.110",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "110",
    "keterangan_fas": "Rencana Sarana dan Prasarana Transformasi Statistik.",
    "kode_ket_lengkap": "Ts.110 - Rencana Sarana dan Prasarana Transformasi Statistik."
  },
  {
    "kode_gabfas": "Ts.120",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "120",
    "keterangan_fas": "Statistical Busines Frame Work and Architecture (SBFA).",
    "kode_ket_lengkap": "Ts.120 - Statistical Busines Frame Work and Architecture (SBFA)."
  },
  {
    "kode_gabfas": "Ts.130",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "130",
    "keterangan_fas": "Analysis Document.",
    "kode_ket_lengkap": "Ts.130 - Analysis Document."
  },
  {
    "kode_gabfas": "Ts.140",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "140",
    "keterangan_fas": "CSI.",
    "kode_ket_lengkap": "Ts.140 - CSI."
  },
  {
    "kode_gabfas": "Ts.150",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "150",
    "keterangan_fas": "BPR.",
    "kode_ket_lengkap": "Ts.150 - BPR."
  },
  {
    "kode_gabfas": "Ts.160",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "160",
    "keterangan_fas": "Sosialisasi, internalisasi, workshop terkait kegiatan transformasi.",
    "kode_ket_lengkap": "Ts.160 - Sosialisasi, internalisasi, workshop terkait kegiatan transformasi."
  },
  {
    "kode_gabfas": "Ts.170",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "170",
    "keterangan_fas": "Deliverables.",
    "kode_ket_lengkap": "Ts.170 - Deliverables."
  },
  {
    "kode_gabfas": "Ts.200",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "200",
    "keterangan_fas": "MANAJEMEN PERUBAHAN",
    "kode_ket_lengkap": "Ts.200 - MANAJEMEN PERUBAHAN"
  },
  {
    "kode_gabfas": "Ts.210",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "210",
    "keterangan_fas": "Steering Committee (Dewan Pengarah).",
    "kode_ket_lengkap": "Ts.210 - Steering Committee (Dewan Pengarah)."
  },
  {
    "kode_gabfas": "Ts.220",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "220",
    "keterangan_fas": "Change Agent.",
    "kode_ket_lengkap": "Ts.220 - Change Agent."
  },
  {
    "kode_gabfas": "Ts.230",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "230",
    "keterangan_fas": "Change Leader.",
    "kode_ket_lengkap": "Ts.230 - Change Leader."
  },
  {
    "kode_gabfas": "Ts.240",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "240",
    "keterangan_fas": "Change Champion.",
    "kode_ket_lengkap": "Ts.240 - Change Champion."
  },
  {
    "kode_gabfas": "Ts.250",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "250",
    "keterangan_fas": "Working Group.",
    "kode_ket_lengkap": "Ts.250 - Working Group."
  },
  {
    "kode_gabfas": "Ts.260",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "260",
    "keterangan_fas": "Evaluasi dan Monitoring Perkembangan Program STATCAP CERDAS•, Sensus Daring/CPOC.",
    "kode_ket_lengkap": "Ts.260 - Evaluasi dan Monitoring Perkembangan Program STATCAP CERDAS•, Sensus Daring/CPOC."
  },
  {
    "kode_gabfas": "Ts.270",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "270",
    "keterangan_fas": "Sosialisasi, Internalisasi, Workshop terkait kegiatan Manajemen Perubahan, Kick of Meeting.",
    "kode_ket_lengkap": "Ts.270 - Sosialisasi, Internalisasi, Workshop terkait kegiatan Manajemen Perubahan, Kick of Meeting."
  },
  {
    "kode_gabfas": "Ts.300",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "300",
    "keterangan_fas": "KETERPADUAN TRANSFORMASI",
    "kode_ket_lengkap": "Ts.300 - KETERPADUAN TRANSFORMASI"
  },
  {
    "kode_gabfas": "Ts.310",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "310",
    "keterangan_fas": "Mendukung Implementasi Transformasi: CAPI SAKERNAS, Continous Survey.",
    "kode_ket_lengkap": "Ts.310 - Mendukung Implementasi Transformasi: CAPI SAKERNAS, Continous Survey."
  },
  {
    "kode_gabfas": "Ts.400",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "400",
    "keterangan_fas": "LAPORAN TRANSFORMASI STATISTIK",
    "kode_ket_lengkap": "Ts.400 - LAPORAN TRANSFORMASI STATISTIK"
  },
  {
    "kode_gabfas": "Ts.410",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "410",
    "keterangan_fas": "Laporan Kemajuan.",
    "kode_ket_lengkap": "Ts.410 - Laporan Kemajuan."
  },
  {
    "kode_gabfas": "Ts.420",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "420",
    "keterangan_fas": "Laporan Bulanan.",
    "kode_ket_lengkap": "Ts.420 - Laporan Bulanan."
  },
  {
    "kode_gabfas": "Ts.430",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "430",
    "keterangan_fas": "Laporan Triwulanan.",
    "kode_ket_lengkap": "Ts.430 - Laporan Triwulanan."
  },
  {
    "kode_gabfas": "Ts.440",
    "kategori_utama": "Fasilitatif",
    "rumpun_kode": "Ts - Transformasi Statistik",
    "kode_depan": "Ts",
    "kode_belakang": "440",
    "keterangan_fas": "Laporan Tahunan.",
    "kode_ket_lengkap": "Ts.440 - Laporan Tahunan."
  },
  {
    "kode_gabfas": "PS.000",
    "kategori_utama": "Substantif",
    "rumpun_kode": "PS - PERUMUSAN KEBIJAKAN DI BIDANG STATISTIK",
    "kode_depan": "PS",
    "kode_belakang": "0",
    "keterangan_fas": "Pengkajian dan Pengusulan Kebijakan",
    "kode_ket_lengkap": "PS.000 - Pengkajian dan Pengusulan Kebijakan"
  },
  {
    "kode_gabfas": "PS.100",
    "kategori_utama": "Substantif",
    "rumpun_kode": "PS - PERUMUSAN KEBIJAKAN DI BIDANG STATISTIK",
    "kode_depan": "PS",
    "kode_belakang": "100",
    "keterangan_fas": "Penyiapan Kebijakan",
    "kode_ket_lengkap": "PS.100 - Penyiapan Kebijakan"
  },
  {
    "kode_gabfas": "PS.200",
    "kategori_utama": "Substantif",
    "rumpun_kode": "PS - PERUMUSAN KEBIJAKAN DI BIDANG STATISTIK",
    "kode_depan": "PS",
    "kode_belakang": "200",
    "keterangan_fas": "Masukan dan Dukungan dalam Penyusunan Kebijakan.",
    "kode_ket_lengkap": "PS.200 - Masukan dan Dukungan dalam Penyusunan Kebijakan."
  },
  {
    "kode_gabfas": "PS.300",
    "kategori_utama": "Substantif",
    "rumpun_kode": "PS - PERUMUSAN KEBIJAKAN DI BIDANG STATISTIK",
    "kode_depan": "PS",
    "kode_belakang": "300",
    "keterangan_fas": "Pengembangan desain dan standardisasi",
    "kode_ket_lengkap": "PS.300 - Pengembangan desain dan standardisasi"
  },
  {
    "kode_gabfas": "PS.400",
    "kategori_utama": "Substantif",
    "rumpun_kode": "PS - PERUMUSAN KEBIJAKAN DI BIDANG STATISTIK",
    "kode_depan": "PS",
    "kode_belakang": "400",
    "keterangan_fas": "Penetapan Norma, Standar, Prosedur dan Kriteria (NSPK)",
    "kode_ket_lengkap": "PS.400 - Penetapan Norma, Standar, Prosedur dan Kriteria (NSPK)"
  },
  {
    "kode_gabfas": "SS.000",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "0",
    "keterangan_fas": "PERENCANAAN",
    "kode_ket_lengkap": "SS.000 - PERENCANAAN"
  },
  {
    "kode_gabfas": "SS.010",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "10",
    "keterangan_fas": "Master Plan dan Network planing",
    "kode_ket_lengkap": "SS.010 - Master Plan dan Network planing"
  },
  {
    "kode_gabfas": "SS.020",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "20",
    "keterangan_fas": "Perumusan dan Penyusunan Bahan",
    "kode_ket_lengkap": "SS.020 - Perumusan dan Penyusunan Bahan"
  },
  {
    "kode_gabfas": "SS.021",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "21",
    "keterangan_fas": "Penyiapan bahan penyusunan rancangan sensus",
    "kode_ket_lengkap": "SS.021 - Penyiapan bahan penyusunan rancangan sensus"
  },
  {
    "kode_gabfas": "SS.022",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "22",
    "keterangan_fas": "Penyusunan metode pencacahan sensus",
    "kode_ket_lengkap": "SS.022 - Penyusunan metode pencacahan sensus"
  },
  {
    "kode_gabfas": "SS.023",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "23",
    "keterangan_fas": "Penentuan volume sensus",
    "kode_ket_lengkap": "SS.023 - Penentuan volume sensus"
  },
  {
    "kode_gabfas": "SS.024",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "24",
    "keterangan_fas": "Penyusunan desain penarikan sampel",
    "kode_ket_lengkap": "SS.024 - Penyusunan desain penarikan sampel"
  },
  {
    "kode_gabfas": "SS.025",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "25",
    "keterangan_fas": "Penyusunan Kerangka Sampel",
    "kode_ket_lengkap": "SS.025 - Penyusunan Kerangka Sampel"
  },
  {
    "kode_gabfas": "SS.030",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "30",
    "keterangan_fas": "Studi pendahuluan (desk study)",
    "kode_ket_lengkap": "SS.030 - Studi pendahuluan (desk study)"
  },
  {
    "kode_gabfas": "SS.100",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "100",
    "keterangan_fas": "PERSIAPAN KEGIATAN SENSUS",
    "kode_ket_lengkap": "SS.100 - PERSIAPAN KEGIATAN SENSUS"
  },
  {
    "kode_gabfas": "SS.110",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "110",
    "keterangan_fas": "Penyusunan Rancangan Organisasi.",
    "kode_ket_lengkap": "SS.110 - Penyusunan Rancangan Organisasi."
  },
  {
    "kode_gabfas": "SS.120",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "120",
    "keterangan_fas": "Penyusunan Kuesioner.",
    "kode_ket_lengkap": "SS.120 - Penyusunan Kuesioner."
  },
  {
    "kode_gabfas": "SS.130",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "130",
    "keterangan_fas": "Penyusunan Konsep dan Definisi.",
    "kode_ket_lengkap": "SS.130 - Penyusunan Konsep dan Definisi."
  },
  {
    "kode_gabfas": "SS.140",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "140",
    "keterangan_fas": "Penyusunan Metodologi (organisasi, lapangan, ukuran statistik .",
    "kode_ket_lengkap": "SS.140 - Penyusunan Metodologi (organisasi, lapangan, ukuran statistik ."
  },
  {
    "kode_gabfas": "SS.150",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "150",
    "keterangan_fas": "Penyusunan Buku Pedoman (pencacahan, pengawasan dan pengolahan .",
    "kode_ket_lengkap": "SS.150 - Penyusunan Buku Pedoman (pencacahan, pengawasan dan pengolahan ."
  },
  {
    "kode_gabfas": "SS.160",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "160",
    "keterangan_fas": "Penyusunan Peta Wilayah Kerja dan Muatan Peta Wilayah.",
    "kode_ket_lengkap": "SS.160 - Penyusunan Peta Wilayah Kerja dan Muatan Peta Wilayah."
  },
  {
    "kode_gabfas": "SS.170",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "170",
    "keterangan_fas": "Penyusunan Pedoman Sosialisasi.",
    "kode_ket_lengkap": "SS.170 - Penyusunan Pedoman Sosialisasi."
  },
  {
    "kode_gabfas": "SS.180",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "180",
    "keterangan_fas": "Penyusunan Program Pengolahan (rule validasi pemeriksaan entri tabulasi).",
    "kode_ket_lengkap": "SS.180 - Penyusunan Program Pengolahan (rule validasi pemeriksaan entri tabulasi)."
  },
  {
    "kode_gabfas": "SS.190",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "190",
    "keterangan_fas": "Koordinasi Intern/ Ektern.",
    "kode_ket_lengkap": "SS.190 - Koordinasi Intern/ Ektern."
  },
  {
    "kode_gabfas": "SS.200",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "200",
    "keterangan_fas": "PELATIHAN /UJICOBA SENSUS",
    "kode_ket_lengkap": "SS.200 - PELATIHAN /UJICOBA SENSUS"
  },
  {
    "kode_gabfas": "SS.210",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "210",
    "keterangan_fas": "Pelatihan Instruktur.",
    "kode_ket_lengkap": "SS.210 - Pelatihan Instruktur."
  },
  {
    "kode_gabfas": "SS.220",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "220",
    "keterangan_fas": "Pelatihan Petugas.",
    "kode_ket_lengkap": "SS.220 - Pelatihan Petugas."
  },
  {
    "kode_gabfas": "SS.230",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "230",
    "keterangan_fas": "Pelatihan Petugas Pengolahan.",
    "kode_ket_lengkap": "SS.230 - Pelatihan Petugas Pengolahan."
  },
  {
    "kode_gabfas": "SS.240",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "240",
    "keterangan_fas": "Perancangan Tabel.",
    "kode_ket_lengkap": "SS.240 - Perancangan Tabel."
  },
  {
    "kode_gabfas": "SS.250",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "250",
    "keterangan_fas": "Pelaksanaan Ujicoba Kuesioner Sensus (meliputi reliabilitas kuesioner dan sistem en olahan .",
    "kode_ket_lengkap": "SS.250 - Pelaksanaan Ujicoba Kuesioner Sensus (meliputi reliabilitas kuesioner dan sistem en olahan ."
  },
  {
    "kode_gabfas": "SS.260",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "260",
    "keterangan_fas": "Pelaksanaan Ujicoba Kuesioner Metodologi Sensus (meliputi ujicoba pelaksanaan pencacahan, organisasi dan jumlah sampel .",
    "kode_ket_lengkap": "SS.260 - Pelaksanaan Ujicoba Kuesioner Metodologi Sensus (meliputi ujicoba pelaksanaan pencacahan, organisasi dan jumlah sampel ."
  },
  {
    "kode_gabfas": "SS.300",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "300",
    "keterangan_fas": "PELAKSANAAN LAPANGAN SENSUS",
    "kode_ket_lengkap": "SS.300 - PELAKSANAAN LAPANGAN SENSUS"
  },
  {
    "kode_gabfas": "SS.310",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "310",
    "keterangan_fas": "Listing.",
    "kode_ket_lengkap": "SS.310 - Listing."
  },
  {
    "kode_gabfas": "SS.320",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "320",
    "keterangan_fas": "Pemilihan Sampel.",
    "kode_ket_lengkap": "SS.320 - Pemilihan Sampel."
  },
  {
    "kode_gabfas": "SS.330",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "330",
    "keterangan_fas": "Pengumpulan Data.",
    "kode_ket_lengkap": "SS.330 - Pengumpulan Data."
  },
  {
    "kode_gabfas": "SS.340",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "340",
    "keterangan_fas": "Pemeriksaan Data.",
    "kode_ket_lengkap": "SS.340 - Pemeriksaan Data."
  },
  {
    "kode_gabfas": "SS.350",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "350",
    "keterangan_fas": "Pengawasan Lapangan.",
    "kode_ket_lengkap": "SS.350 - Pengawasan Lapangan."
  },
  {
    "kode_gabfas": "SS.360",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "360",
    "keterangan_fas": "Monitoring Kualitas.",
    "kode_ket_lengkap": "SS.360 - Monitoring Kualitas."
  },
  {
    "kode_gabfas": "SS.400",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "400",
    "keterangan_fas": "PENGOLAHAN SENSUS",
    "kode_ket_lengkap": "SS.400 - PENGOLAHAN SENSUS"
  },
  {
    "kode_gabfas": "SS.410",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "410",
    "keterangan_fas": "Pengelolaan Dokumen (penerimaan/ pengiriman, en elom okkan batchin",
    "kode_ket_lengkap": "SS.410 - Pengelolaan Dokumen (penerimaan/ pengiriman, en elom okkan batchin"
  },
  {
    "kode_gabfas": "SS.420",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "420",
    "keterangan_fas": "Pemeriksaan Dokumen dan Pengkodean editin codin",
    "kode_ket_lengkap": "SS.420 - Pemeriksaan Dokumen dan Pengkodean editin codin"
  },
  {
    "kode_gabfas": "SS.430",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "430",
    "keterangan_fas": "Perekaman Data (entri/ scanner).",
    "kode_ket_lengkap": "SS.430 - Perekaman Data (entri/ scanner)."
  },
  {
    "kode_gabfas": "SS.440",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "440",
    "keterangan_fas": "Tabulasi Data.",
    "kode_ket_lengkap": "SS.440 - Tabulasi Data."
  },
  {
    "kode_gabfas": "SS.450",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "450",
    "keterangan_fas": "Pemeriksaan Tabulasi.",
    "kode_ket_lengkap": "SS.450 - Pemeriksaan Tabulasi."
  },
  {
    "kode_gabfas": "SS.460",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "460",
    "keterangan_fas": "Laporan Konsistensi Tabulasi.",
    "kode_ket_lengkap": "SS.460 - Laporan Konsistensi Tabulasi."
  },
  {
    "kode_gabfas": "SS.500",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "500",
    "keterangan_fas": "ANALISIS DAN PENYAJIAN HASIL SENSUS",
    "kode_ket_lengkap": "SS.500 - ANALISIS DAN PENYAJIAN HASIL SENSUS"
  },
  {
    "kode_gabfas": "SS.510",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "510",
    "keterangan_fas": "Pembahasan Angka Hasil Pengolahan.",
    "kode_ket_lengkap": "SS.510 - Pembahasan Angka Hasil Pengolahan."
  },
  {
    "kode_gabfas": "SS.520",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "520",
    "keterangan_fas": "Penyusunan Angka Sementara.",
    "kode_ket_lengkap": "SS.520 - Penyusunan Angka Sementara."
  },
  {
    "kode_gabfas": "SS.530",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "530",
    "keterangan_fas": "Penyusunan Angka Tetap.",
    "kode_ket_lengkap": "SS.530 - Penyusunan Angka Tetap."
  },
  {
    "kode_gabfas": "SS.540",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "540",
    "keterangan_fas": "Penyusunan/ Pembahasan Draft Publikasi.",
    "kode_ket_lengkap": "SS.540 - Penyusunan/ Pembahasan Draft Publikasi."
  },
  {
    "kode_gabfas": "SS.550",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "550",
    "keterangan_fas": "Analisis Data Sensus.",
    "kode_ket_lengkap": "SS.550 - Analisis Data Sensus."
  },
  {
    "kode_gabfas": "SS.560",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "560",
    "keterangan_fas": "Penyusunan Diseminasi Hasil Sensus",
    "kode_ket_lengkap": "SS.560 - Penyusunan Diseminasi Hasil Sensus"
  },
  {
    "kode_gabfas": "SS.600",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "600",
    "keterangan_fas": "DISEMINASI HASIL SENSUS",
    "kode_ket_lengkap": "SS.600 - DISEMINASI HASIL SENSUS"
  },
  {
    "kode_gabfas": "SS.610",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "610",
    "keterangan_fas": "Penyusun bahan Diseminasi",
    "kode_ket_lengkap": "SS.610 - Penyusun bahan Diseminasi"
  },
  {
    "kode_gabfas": "SS.620",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "620",
    "keterangan_fas": "sosialisasi hasil Sensus melalui berbagai Media",
    "kode_ket_lengkap": "SS.620 - sosialisasi hasil Sensus melalui berbagai Media"
  },
  {
    "kode_gabfas": "SS.630",
    "kategori_utama": "Substantif",
    "rumpun_kode": "SS - SENSUS PENDUDUK, PERTANIAN DAN EKONOMI",
    "kode_depan": "SS",
    "kode_belakang": "630",
    "keterangan_fas": "Layanan Promosi Statistik",
    "kode_ket_lengkap": "SS.630 - Layanan Promosi Statistik"
  },
  {
    "kode_gabfas": "VS.000",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "0",
    "keterangan_fas": "PERENCANAAN",
    "kode_ket_lengkap": "VS.000 - PERENCANAAN"
  },
  {
    "kode_gabfas": "VS.010",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "10",
    "keterangan_fas": "Master Plan dan Network planing",
    "kode_ket_lengkap": "VS.010 - Master Plan dan Network planing"
  },
  {
    "kode_gabfas": "VS.020",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "20",
    "keterangan_fas": "Perumusan dan Penyusunan Bahan",
    "kode_ket_lengkap": "VS.020 - Perumusan dan Penyusunan Bahan"
  },
  {
    "kode_gabfas": "VS.021",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "21",
    "keterangan_fas": "Penyiapan bahan penyusunan rancangan survei",
    "kode_ket_lengkap": "VS.021 - Penyiapan bahan penyusunan rancangan survei"
  },
  {
    "kode_gabfas": "VS.022",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "22",
    "keterangan_fas": "Penyusunan metode pencacahan survei",
    "kode_ket_lengkap": "VS.022 - Penyusunan metode pencacahan survei"
  },
  {
    "kode_gabfas": "VS.023",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "23",
    "keterangan_fas": "Penentuan volume survei",
    "kode_ket_lengkap": "VS.023 - Penentuan volume survei"
  },
  {
    "kode_gabfas": "VS.024",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "24",
    "keterangan_fas": "Penyusunan desain penarikan sampel",
    "kode_ket_lengkap": "VS.024 - Penyusunan desain penarikan sampel"
  },
  {
    "kode_gabfas": "VS.025",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "25",
    "keterangan_fas": "Penyusunan Kerangka Sampel",
    "kode_ket_lengkap": "VS.025 - Penyusunan Kerangka Sampel"
  },
  {
    "kode_gabfas": "VS.030",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "30",
    "keterangan_fas": "Studi pendahuluan (desk study)",
    "kode_ket_lengkap": "VS.030 - Studi pendahuluan (desk study)"
  },
  {
    "kode_gabfas": "VS.100",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "100",
    "keterangan_fas": "PERSIAPAN SURVEI",
    "kode_ket_lengkap": "VS.100 - PERSIAPAN SURVEI"
  },
  {
    "kode_gabfas": "VS.110",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "110",
    "keterangan_fas": "Rancangan Organisasi.",
    "kode_ket_lengkap": "VS.110 - Rancangan Organisasi."
  },
  {
    "kode_gabfas": "VS.120",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "120",
    "keterangan_fas": "Penyusunan Kuesioner.",
    "kode_ket_lengkap": "VS.120 - Penyusunan Kuesioner."
  },
  {
    "kode_gabfas": "VS.130",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "130",
    "keterangan_fas": "Penyusunan Konsep dan Definisi.",
    "kode_ket_lengkap": "VS.130 - Penyusunan Konsep dan Definisi."
  },
  {
    "kode_gabfas": "VS.140",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "140",
    "keterangan_fas": "Penyusunan Metodologi (organisasi, lapangan, ukuran statistik .",
    "kode_ket_lengkap": "VS.140 - Penyusunan Metodologi (organisasi, lapangan, ukuran statistik ."
  },
  {
    "kode_gabfas": "VS.150",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "150",
    "keterangan_fas": "Penyusunan Buku Pedoman (pencacahan, pengawasan pengolahan .",
    "kode_ket_lengkap": "VS.150 - Penyusunan Buku Pedoman (pencacahan, pengawasan pengolahan ."
  },
  {
    "kode_gabfas": "VS.160",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "160",
    "keterangan_fas": "Penyusunan Peta Wilayah Kerja dan Muatan Peta Wilayah.",
    "kode_ket_lengkap": "VS.160 - Penyusunan Peta Wilayah Kerja dan Muatan Peta Wilayah."
  },
  {
    "kode_gabfas": "VS.170",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "170",
    "keterangan_fas": "Penyusunan Pedoman Sosialisasi.",
    "kode_ket_lengkap": "VS.170 - Penyusunan Pedoman Sosialisasi."
  },
  {
    "kode_gabfas": "VS.180",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "180",
    "keterangan_fas": "Penyusunan Program Pengolahan (rule validasi emeriksaan entri tabulasi .",
    "kode_ket_lengkap": "VS.180 - Penyusunan Program Pengolahan (rule validasi emeriksaan entri tabulasi ."
  },
  {
    "kode_gabfas": "VS.190",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "190",
    "keterangan_fas": "Koordinasi Intern/ Ektern.",
    "kode_ket_lengkap": "VS.190 - Koordinasi Intern/ Ektern."
  },
  {
    "kode_gabfas": "VS.200",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "200",
    "keterangan_fas": "PELATIHAN /UJICOBA",
    "kode_ket_lengkap": "VS.200 - PELATIHAN /UJICOBA"
  },
  {
    "kode_gabfas": "VS.210",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "210",
    "keterangan_fas": "Pelatihan Instruktur.",
    "kode_ket_lengkap": "VS.210 - Pelatihan Instruktur."
  },
  {
    "kode_gabfas": "VS.220",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "220",
    "keterangan_fas": "Pelatihan Petugas.",
    "kode_ket_lengkap": "VS.220 - Pelatihan Petugas."
  },
  {
    "kode_gabfas": "VS.230",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "230",
    "keterangan_fas": "Pelatihan Petugas Pengolahan.",
    "kode_ket_lengkap": "VS.230 - Pelatihan Petugas Pengolahan."
  },
  {
    "kode_gabfas": "VS.240",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "240",
    "keterangan_fas": "Perancangan Tabel.",
    "kode_ket_lengkap": "VS.240 - Perancangan Tabel."
  },
  {
    "kode_gabfas": "VS.250",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "250",
    "keterangan_fas": "Pelaksanaan Ujicoba Kuesioner survei (meliputi reliabilitas kuesioner dan sistem en olahan .",
    "kode_ket_lengkap": "VS.250 - Pelaksanaan Ujicoba Kuesioner survei (meliputi reliabilitas kuesioner dan sistem en olahan ."
  },
  {
    "kode_gabfas": "VS.260",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "260",
    "keterangan_fas": "Pelaksanaan Ujicoba Kuesioner Metodologi survei (meliputi ujicoba pelaksanaan pencacahan, or anisasi dan jumlah sampel .",
    "kode_ket_lengkap": "VS.260 - Pelaksanaan Ujicoba Kuesioner Metodologi survei (meliputi ujicoba pelaksanaan pencacahan, or anisasi dan jumlah sampel ."
  },
  {
    "kode_gabfas": "VS.300",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "300",
    "keterangan_fas": "PELAKSANAAN LAPANGAN",
    "kode_ket_lengkap": "VS.300 - PELAKSANAAN LAPANGAN"
  },
  {
    "kode_gabfas": "VS.310",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "310",
    "keterangan_fas": "Listing.",
    "kode_ket_lengkap": "VS.310 - Listing."
  },
  {
    "kode_gabfas": "VS.320",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "320",
    "keterangan_fas": "Pemilihan Sampel.",
    "kode_ket_lengkap": "VS.320 - Pemilihan Sampel."
  },
  {
    "kode_gabfas": "VS.330",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "330",
    "keterangan_fas": "Pengumpulan Data.",
    "kode_ket_lengkap": "VS.330 - Pengumpulan Data."
  },
  {
    "kode_gabfas": "VS.340",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "340",
    "keterangan_fas": "Pemeriksaan Data.",
    "kode_ket_lengkap": "VS.340 - Pemeriksaan Data."
  },
  {
    "kode_gabfas": "VS.350",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "350",
    "keterangan_fas": "Pengawasan Lapangan.",
    "kode_ket_lengkap": "VS.350 - Pengawasan Lapangan."
  },
  {
    "kode_gabfas": "VS.360",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "360",
    "keterangan_fas": "Monitoring Kualitas.",
    "kode_ket_lengkap": "VS.360 - Monitoring Kualitas."
  },
  {
    "kode_gabfas": "VS.400",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "400",
    "keterangan_fas": "PENGOLAHAN",
    "kode_ket_lengkap": "VS.400 - PENGOLAHAN"
  },
  {
    "kode_gabfas": "VS.410",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "410",
    "keterangan_fas": "Pengelolaan Dokumen (penerimaan/ pengiriman, en elom okkan batchin",
    "kode_ket_lengkap": "VS.410 - Pengelolaan Dokumen (penerimaan/ pengiriman, en elom okkan batchin"
  },
  {
    "kode_gabfas": "VS.420",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "420",
    "keterangan_fas": "Pemeriksaan Dokumen dan Pengkodean editin codin",
    "kode_ket_lengkap": "VS.420 - Pemeriksaan Dokumen dan Pengkodean editin codin"
  },
  {
    "kode_gabfas": "VS.430",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "430",
    "keterangan_fas": "Perekaman Data (entri/ scanner).",
    "kode_ket_lengkap": "VS.430 - Perekaman Data (entri/ scanner)."
  },
  {
    "kode_gabfas": "VS.440",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "440",
    "keterangan_fas": "Tabulasi Data.",
    "kode_ket_lengkap": "VS.440 - Tabulasi Data."
  },
  {
    "kode_gabfas": "VS.450",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "450",
    "keterangan_fas": "Pemeriksaan Tabulasi.",
    "kode_ket_lengkap": "VS.450 - Pemeriksaan Tabulasi."
  },
  {
    "kode_gabfas": "VS.460",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "460",
    "keterangan_fas": "Laporan Konsistensi Tabulasi.",
    "kode_ket_lengkap": "VS.460 - Laporan Konsistensi Tabulasi."
  },
  {
    "kode_gabfas": "VS.500",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "500",
    "keterangan_fas": "ANALISIS DAN PENYAJIAN HASIL SURVEI",
    "kode_ket_lengkap": "VS.500 - ANALISIS DAN PENYAJIAN HASIL SURVEI"
  },
  {
    "kode_gabfas": "VS.510",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "510",
    "keterangan_fas": "Pembahasan Angka Hasil Pengolahan.",
    "kode_ket_lengkap": "VS.510 - Pembahasan Angka Hasil Pengolahan."
  },
  {
    "kode_gabfas": "VS.520",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "520",
    "keterangan_fas": "Penyusunan Angka Sementara.",
    "kode_ket_lengkap": "VS.520 - Penyusunan Angka Sementara."
  },
  {
    "kode_gabfas": "VS.530",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "530",
    "keterangan_fas": "Penyusunan Angka Proyeksi/ Rarnalan",
    "kode_ket_lengkap": "VS.530 - Penyusunan Angka Proyeksi/ Rarnalan"
  },
  {
    "kode_gabfas": "VS.540",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "540",
    "keterangan_fas": "Penyusunan Angka Tetap.",
    "kode_ket_lengkap": "VS.540 - Penyusunan Angka Tetap."
  },
  {
    "kode_gabfas": "VS.550",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "550",
    "keterangan_fas": "Penyusunan/Pembahasan Draft Publikasi.",
    "kode_ket_lengkap": "VS.550 - Penyusunan/Pembahasan Draft Publikasi."
  },
  {
    "kode_gabfas": "VS.560",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "560",
    "keterangan_fas": "Analisis Data Survei.",
    "kode_ket_lengkap": "VS.560 - Analisis Data Survei."
  },
  {
    "kode_gabfas": "VS.570",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "570",
    "keterangan_fas": "Penyusunan Diseminasi Hasil Survei.",
    "kode_ket_lengkap": "VS.570 - Penyusunan Diseminasi Hasil Survei."
  },
  {
    "kode_gabfas": "VS.600",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "600",
    "keterangan_fas": "DISEMINASI HASIL SURVEI",
    "kode_ket_lengkap": "VS.600 - DISEMINASI HASIL SURVEI"
  },
  {
    "kode_gabfas": "VS.610",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "610",
    "keterangan_fas": "Penyusun bahan Diseminasi",
    "kode_ket_lengkap": "VS.610 - Penyusun bahan Diseminasi"
  },
  {
    "kode_gabfas": "VS.620",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "620",
    "keterangan_fas": "Sosialisasi hasil Survei melalui berbagai Media",
    "kode_ket_lengkap": "VS.620 - Sosialisasi hasil Survei melalui berbagai Media"
  },
  {
    "kode_gabfas": "VS.630",
    "kategori_utama": "Substantif",
    "rumpun_kode": "VS - SURVEI",
    "kode_depan": "VS",
    "kode_belakang": "630",
    "keterangan_fas": "Layanan Promosi Statistik",
    "kode_ket_lengkap": "VS.630 - Layanan Promosi Statistik"
  },
  {
    "kode_gabfas": "KS.000",
    "kategori_utama": "Substantif",
    "rumpun_kode": "KS - KONSOLIDASI STATISTIK",
    "kode_depan": "KS",
    "kode_belakang": "0",
    "keterangan_fas": "KOMPILASI DATA",
    "kode_ket_lengkap": "KS.000 - KOMPILASI DATA"
  },
  {
    "kode_gabfas": "KS.100",
    "kategori_utama": "Substantif",
    "rumpun_kode": "KS - KONSOLIDASI STATISTIK",
    "kode_depan": "KS",
    "kode_belakang": "100",
    "keterangan_fas": "ANALISIS DATA",
    "kode_ket_lengkap": "KS.100 - ANALISIS DATA"
  },
  {
    "kode_gabfas": "KS.200",
    "kategori_utama": "Substantif",
    "rumpun_kode": "KS - KONSOLIDASI STATISTIK",
    "kode_depan": "KS",
    "kode_belakang": "200",
    "keterangan_fas": "PENYUSUNAN PUBLIKASI EVALUASI DAN PELAPORAN SENSUS, SURVEI DAN KONSOLIDASI DATA",
    "kode_ket_lengkap": "KS.200 - PENYUSUNAN PUBLIKASI EVALUASI DAN PELAPORAN SENSUS, SURVEI DAN KONSOLIDASI DATA"
  }
];
