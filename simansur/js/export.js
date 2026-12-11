/**
 * ============================================================================
 * SIMANSUR 3316 - MODUL EKSPOR BUKU AGENDA KE EXCEL (.XLSX) & PDF
 * ============================================================================
 */

const SimansurExporter = {
  /**
   * Ekspor daftar surat ke file Excel (.xlsx) menggunakan SheetJS
   */
  exportToExcel: function (logs, meta = {}) {
    if (!Array.isArray(logs) || logs.length === 0) {
      Swal.fire('Data Kosong', 'Tidak ada data buku agenda pada filter saat ini untuk diekspor.', 'info');
      return;
    }

    const tahunLabel = meta.tahun || 'Semua_Tahun';
    const stamp = this.getFileTimestamp();

    // Sheet 1: Buku Agenda Detail
    const agendaRows = logs.map((item, idx) => ({
      'No': idx + 1,
      'Nomor Surat': item.nomor_surat_lengkap || '',
      'Tahun': item.tahun || '',
      'Kelompok Naskah': item.kelompok || '',
      'Sub-Jenis Kategori': item.sub_jenis || '',
      'Tanggal Surat': item.tanggal_surat || '',
      'Keterangan Sisipan': item.is_backdate ? `Backdate (${item.kode_sisipan || 'Urut Mundur'})` : 'Normal',
      'Kode Tim': item.kode_tim || '',
      'Nama Tim': item.nama_tim || '',
      'Kode Unit': item.kode_unit || '',
      'Kode Klasifikasi': item.kode_gabfas || '-',
      'Perihal': item.perihal || '',
      'Penerima / Mitra': item.penerima_mitra || '-',
      'Catatan Tambahan': item.keterangan || '',
      'Status Arsip': item.status_arsip || 'BELUM_ARSIP',
      'Tautan Arsip Digital': item.file_arsip_url || '-',
      'Dibuat Oleh': item.created_by || '',
      'Waktu Input': item.created_at || ''
    }));

    const wsAgenda = XLSX.utils.json_to_sheet(agendaRows);
    wsAgenda['!cols'] = [
      { wch: 5 },  // No
      { wch: 34 }, // Nomor Surat
      { wch: 8 },  // Tahun
      { wch: 15 }, // Kelompok
      { wch: 22 }, // Sub-Jenis
      { wch: 14 }, // Tanggal
      { wch: 18 }, // Sisipan
      { wch: 10 }, // Kode Tim
      { wch: 22 }, // Nama Tim
      { wch: 10 }, // Kode Unit
      { wch: 14 }, // Klasifikasi
      { wch: 42 }, // Perihal
      { wch: 28 }, // Penerima
      { wch: 25 }, // Catatan
      { wch: 15 }, // Status Arsip
      { wch: 38 }, // Link Arsip
      { wch: 26 }, // Dibuat Oleh
      { wch: 20 }  // Waktu Input
    ];

    // Sheet 2: Rekapitulasi per Tim
    const recapMap = {};
    logs.forEach((item) => {
      const key = `${item.kode_tim} - ${item.nama_tim}`;
      if (!recapMap[key]) {
        recapMap[key] = {
          'Tim Kerja': key,
          'Total Nomor Aktif': 0,
          'Sudah Terarsip': 0,
          'Belum Arsip': 0,
          'Dibatalkan (Void)': 0
        };
      }
      if (item.status_arsip === 'BATAL_VOID') {
        recapMap[key]['Dibatalkan (Void)'] += 1;
      } else {
        recapMap[key]['Total Nomor Aktif'] += 1;
        if (item.status_arsip === 'TERARSIP') {
          recapMap[key]['Sudah Terarsip'] += 1;
        } else {
          recapMap[key]['Belum Arsip'] += 1;
        }
      }
    });

    const recapRows = Object.values(recapMap);
    const wsRecap = XLSX.utils.json_to_sheet(recapRows);
    wsRecap['!cols'] = [
      { wch: 30 },
      { wch: 18 },
      { wch: 18 },
      { wch: 16 },
      { wch: 18 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, wsAgenda, 'Buku_Agenda_Surat');
    XLSX.utils.book_append_sheet(wb, wsRecap, 'Rekap_Per_Tim');

    XLSX.writeFile(wb, `SIMANSUR_3316_Buku_Agenda_${tahunLabel}_${stamp}.xlsx`);
  },

  /**
   * Ekspor daftar surat ke dokumen PDF resmi (Landscape A4) menggunakan jsPDF AutoTable
   */
  exportToPdf: function (logs, meta = {}) {
    if (!Array.isArray(logs) || logs.length === 0) {
      Swal.fire('Data Kosong', 'Tidak ada data buku agenda pada filter saat ini untuk diekspor.', 'info');
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const tahunLabel = meta.tahun || 'Semua Tahun';
    const filterInfo = meta.filterSummary || 'Semua Tim & Kategori';
    const printDate = new Date().toLocaleString('id-ID');

    // Kop Header Dokumen
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 44, 89);
    doc.text('BADAN PUSAT STATISTIK KABUPATEN BLORA', 14, 15);

    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text(`BUKU AGENDA NOMOR SURAT KELUAR & KEARSIPAN (TAHUN ${tahunLabel})`, 14, 21);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Filter Aktif: ${filterInfo}  |  Total Rekaman: ${logs.length} nomor  |  Dicetak: ${printDate}`, 14, 26.5);

    doc.setDrawColor(15, 44, 89);
    doc.setLineWidth(0.6);
    doc.line(14, 29, 283, 29);

    const tableBody = logs.map((item, index) => [
      index + 1,
      item.nomor_surat_lengkap || '-',
      item.tanggal_surat || '-',
      `${item.sub_jenis || '-'}\n(${item.kode_gabfas || '-'})`,
      `${item.kode_tim || '-'}\n${item.nama_tim || ''}`,
      item.penerima_mitra
        ? `${item.perihal || '-'}\n[Penerima: ${item.penerima_mitra}]`
        : (item.perihal || '-'),
      item.status_arsip === 'TERARSIP'
        ? 'TERARSIP'
        : (item.status_arsip === 'BATAL_VOID' ? 'BATAL (VOID)' : 'BELUM ARSIP')
    ]);

    doc.autoTable({
      startY: 32,
      head: [['No', 'Nomor Surat', 'Tanggal', 'Kategori / Klasifikasi', 'Tim Kerja', 'Perihal & Penerima', 'Status Arsip']],
      body: tableBody,
      theme: 'grid',
      styles: {
        font: 'helvetica',
        fontSize: 7.8,
        cellPadding: 2.3,
        textColor: [30, 41, 59],
        valign: 'middle'
      },
      headStyles: {
        fillColor: [15, 44, 89],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        1: { cellWidth: 54, fontStyle: 'bold' },
        2: { cellWidth: 22, halign: 'center' },
        3: { cellWidth: 34 },
        4: { cellWidth: 32 },
        5: { cellWidth: 93 },
        6: { cellWidth: 24, halign: 'center' }
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      didDrawPage: function (data) {
        const pageCount = doc.internal.getNumberOfPages();
        doc.setFontSize(7.5);
        doc.setTextColor(148, 163, 184);
        doc.text(
          `SIMANSUR 3316 - BPS Kabupaten Blora  |  Halaman ${data.pageNumber} dari ${pageCount}`,
          14,
          doc.internal.pageSize.height - 8
        );
      }
    });

    const stamp = this.getFileTimestamp();
    doc.save(`SIMANSUR_3316_Buku_Agenda_${tahunLabel}_${stamp}.pdf`);
  },

  getFileTimestamp: function () {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${y}${m}${d}_${hh}${mm}`;
  }
};