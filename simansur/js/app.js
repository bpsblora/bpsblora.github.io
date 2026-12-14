/**
 * ============================================================================
 * SIMANSUR 3316 - LOGIKA UTAMA APLIKASI FRONTEND
 * Instansi : BPS Kabupaten Blora (3316)
 * Fitur    : Autentikasi Ketua Tim, Dashboard KPI & Grafik, Navigasi Tab
 *            Horizontal (PPK / Naskah Dinas / Surat Tim), Generator Single &
 *            Batch/Bulk, Backdate Sisipan, Buku Agenda & Arsip Drive
 * ============================================================================
 */

(function () {
  'use strict';

  const AppState = {
    sessionTim: null,
    timList: [],
    kategoriList: Array.isArray(SIMANSUR_CONFIG.DEFAULT_KATEGORI) ? [...SIMANSUR_CONFIG.DEFAULT_KATEGORI] : [],
    kamusList: typeof DEFAULT_KAMUS_GABFAS !== 'undefined' ? [...DEFAULT_KAMUS_GABFAS] : [],
    activeKelompokTab: 'PPK',
    selectedKategoriByKelompok: {
      'PPK': 'KAT-01',
      'Naskah Dinas': 'KAT-07',
      'Surat Tim': 'KAT-09'
    },
    logs: [],
    stats: null,
    charts: {
      perTim: null,
      perKategori: null,
      perBulan: null
    },
    pagination: {
      currentPage: 1,
      perPage: SIMANSUR_CONFIG.ITEMS_PER_PAGE
    },
    lastGeneratedList: [],
    activeView: 'dashboard'
  };

  const kamusTree = new KamusTreeManager();
  let filterDebounceTimer = null;

  /**
   * ==========================================================================
   * INISIALISASI SAAT HALAMAN DIMUAT
   * ==========================================================================
   */
  document.addEventListener('DOMContentLoaded', async () => {
    bindGlobalEvents();
    prefillInlineApiInput();
    restoreSession();

    const todayStr = new Date().toISOString().split('T')[0];
    const tglInput = document.getElementById('genTanggalInput');
    if (tglInput) tglInput.value = todayStr;

    // Render awal dari master lokal agar langsung responsif
    populateKategoriDropdowns();
    renderAllSubjenisPillGrids();
    setupKamusDataAndTree();

    await loadMasterData();

    if (AppState.sessionTim) {
      enterAuthenticatedApp();
    }
  });

  function prefillInlineApiInput() {
    const input = document.getElementById('inlineApiUrlInput');
    if (input) {
      const currentUrl = SIMANSUR_CONFIG.getGasUrl();
      if (!currentUrl.includes('GANTI_DENGAN_DEPLOYMENT_ID_ANDA')) {
        input.value = currentUrl;
      }
    }
  }

  function restoreSession() {
    try {
      const raw = localStorage.getItem(SIMANSUR_CONFIG.STORAGE_KEYS.SESSION_TIM);
      if (raw) {
        AppState.sessionTim = JSON.parse(raw);
      }
    } catch (e) {
      AppState.sessionTim = null;
    }
  }

  /**
   * ==========================================================================
   * KOMUNIKASI REST API GOOGLE APPS SCRIPT
   * ==========================================================================
   */
  async function apiGet(action, params = {}) {
    if (!SIMANSUR_CONFIG.isGasConfigured()) {
      throw new Error('URL Web App Google Apps Script belum dikonfigurasi. Buka menu "Konfigurasi Endpoint Backend (GAS)" di halaman login.');
    }

    const url = new URL(SIMANSUR_CONFIG.getGasUrl());
    url.searchParams.set('action', action);
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.set(key, params[key]);
      }
    });

    const response = await fetch(url.toString(), {
      method: 'GET',
      redirect: 'follow'
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}: Gagal menghubungi server GAS.`);
    }

    const json = await response.json();
    if (json.status !== 'success') {
      throw new Error(json.message || 'Permintaan GET gagal diproses oleh server.');
    }
    return json;
  }

  async function apiPost(payload) {
    if (!SIMANSUR_CONFIG.isGasConfigured()) {
      throw new Error('URL Web App Google Apps Script belum dikonfigurasi.');
    }

    const response = await fetch(SIMANSUR_CONFIG.getGasUrl(), {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}: Gagal mengirim data ke server GAS.`);
    }

    const json = await response.json();
    if (json.status !== 'success') {
      throw new Error(json.message || 'Transaksi gagal diproses oleh server.');
    }
    return json;
  }

  /**
   * ==========================================================================
   * PEMUATAN MASTER DATA (TIM, KATEGORI, KAMUS)
   * ==========================================================================
   */
  async function loadMasterData(forceRefresh = false) {
    const loginSelect = document.getElementById('loginTimSelect');

    if (!SIMANSUR_CONFIG.isGasConfigured()) {
      if (loginSelect) {
        loginSelect.innerHTML = '<option value="">-- Konfigurasi URL GAS Terlebih Dahulu --</option>';
      }
      return;
    }

    try {
      const res = await apiGet('initData');
      const data = res.data || {};

      if (Array.isArray(data.tim) && data.tim.length > 0) {
        AppState.timList = data.tim;
      }
      if (Array.isArray(data.kategori) && data.kategori.length > 0) {
        AppState.kategoriList = data.kategori;
      }
      // Gunakan kamus dari server jika lengkap (>= 50 item), jika belum dimigrasi tetap pakai built-in 701 kode
      if (Array.isArray(data.kamus) && data.kamus.length >= 50) {
        AppState.kamusList = data.kamus;
      }

      localStorage.setItem(SIMANSUR_CONFIG.STORAGE_KEYS.CACHE_MASTER, JSON.stringify(data));
      updateServerBadge(true);
    } catch (err) {
      updateServerBadge(false);
      const cached = localStorage.getItem(SIMANSUR_CONFIG.STORAGE_KEYS.CACHE_MASTER);
      if (cached && !forceRefresh) {
        const parsed = JSON.parse(cached);
        AppState.timList = parsed.tim || [];
        if (Array.isArray(parsed.kategori) && parsed.kategori.length > 0) {
          AppState.kategoriList = parsed.kategori;
        }
        if (Array.isArray(parsed.kamus) && parsed.kamus.length >= 50) {
          AppState.kamusList = parsed.kamus;
        }
      } else {
        if (loginSelect) {
          loginSelect.innerHTML = '<option value="">Gagal memuat daftar tim (cek URL GAS)</option>';
        }
        console.error(err);
        return;
      }
    }

    populateTimDropdowns();
    populateKategoriDropdowns();
    renderAllSubjenisPillGrids();
    setupKamusDataAndTree();
  }

  function updateServerBadge(isOnline) {
    const badge = document.getElementById('serverStatusBadge');
    if (!badge) return;
    if (isOnline) {
      badge.className = 'badge bg-success-subtle text-success-emphasis extra-small';
      badge.innerHTML = '<i class="bi bi-circle-fill me-1" style="font-size: 0.5rem;"></i>Terhubung';
    } else {
      badge.className = 'badge bg-danger-subtle text-danger-emphasis extra-small';
      badge.innerHTML = '<i class="bi bi-circle-fill me-1" style="font-size: 0.5rem;"></i>Offline / Cek URL';
    }
  }

  function populateTimDropdowns() {
    const loginSelect = document.getElementById('loginTimSelect');
    const filterTimSelect = document.getElementById('filterTimSelect');

    if (loginSelect) {
      let opts = '<option value="">-- Pilih Tim Kerja Anda --</option>';
      AppState.timList.forEach((t) => {
        opts += `<option value="${escapeHtml(t.kode_tim)}">${escapeHtml(t.kode_tim)} — ${escapeHtml(t.nama_tim)} (${escapeHtml(t.kode_unit)})</option>`;
      });
      loginSelect.innerHTML = opts;
    }

    if (filterTimSelect) {
      let fOpts = '<option value="ALL">Semua Tim Kerja</option>';
      AppState.timList.forEach((t) => {
        fOpts += `<option value="${escapeHtml(t.kode_tim)}">${escapeHtml(t.kode_tim)} - ${escapeHtml(t.nama_tim)}</option>`;
      });
      filterTimSelect.innerHTML = fOpts;
    }
  }

  function populateKategoriDropdowns() {
    const filterKatSelect = document.getElementById('filterKategoriSelect');
    if (filterKatSelect) {
      let opts = '<option value="ALL">Semua Kategori Surat</option>';
      AppState.kategoriList.forEach((k) => {
        opts += `<option value="${escapeHtml(k.id_kategori)}">[${escapeHtml(k.kelompok)}] ${escapeHtml(k.sub_jenis)}</option>`;
      });
      filterKatSelect.innerHTML = opts;
    }
  }

  /**
   * ==========================================================================
   * HORIZONTAL IN-PAGE TABS (SEGMENTED CONTROL) & SUB-JENIS PILL CARDS
   * ==========================================================================
   */
  function switchKelompokTab(kelompokName) {
    AppState.activeKelompokTab = kelompokName;

    // 1. Update state active pada 3 tombol tab horizontal
    document.querySelectorAll('.segmented-tab-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-kelompok-tab') === kelompokName;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    // 2. Tampilkan panel konten spesifik untuk tab terpilih & sembunyikan 2 panel lainnya
    const panelMap = {
      'PPK': 'subpanel-PPK',
      'Naskah Dinas': 'subpanel-NaskahDinas',
      'Surat Tim': 'subpanel-SuratTim'
    };

    Object.keys(panelMap).forEach((key) => {
      const el = document.getElementById(panelMap[key]);
      if (el) {
        el.classList.toggle('d-none', key !== kelompokName);
      }
    });

    // 3. Sinkronkan kategori aktif untuk kelompok tab ini
    const activeKatId = AppState.selectedKategoriByKelompok[kelompokName];
    if (activeKatId) {
      selectSubKategori(activeKatId);
    }

    document.getElementById('activeGeneratorFormTitle').textContent = `Detail Permintaan Nomor — ${kelompokName}`;
  }

  function renderAllSubjenisPillGrids() {
    const groups = [
      { kelompok: 'PPK', containerId: 'subjenisGrid-PPK' },
      { kelompok: 'Naskah Dinas', containerId: 'subjenisGrid-NaskahDinas' },
      { kelompok: 'Surat Tim', containerId: 'subjenisGrid-SuratTim' }
    ];

    groups.forEach(({ kelompok, containerId }) => {
      const container = document.getElementById(containerId);
      if (!container) return;

      const items = AppState.kategoriList.filter((k) => k.kelompok === kelompok);
      const selectedId = AppState.selectedKategoriByKelompok[kelompok] || (items[0] ? items[0].id_kategori : '');

      container.innerHTML = items.map((k) => {
        const isActive = k.id_kategori === selectedId;
        return `
          <button
            type="button"
            class="subjenis-pill-card ${isActive ? 'active' : ''}"
            data-select-kat="${escapeAttr(k.id_kategori)}"
            data-kelompok="${escapeAttr(kelompok)}"
          >
            <span class="small text-truncate">${escapeHtml(k.sub_jenis)}</span>
            <span class="subjenis-code">${escapeHtml(k.kode_subjenis)}</span>
          </button>
        `;
      }).join('');

      container.querySelectorAll('.subjenis-pill-card').forEach((cardBtn) => {
        cardBtn.addEventListener('click', () => {
          const katId = cardBtn.getAttribute('data-select-kat');
          const kel = cardBtn.getAttribute('data-kelompok');
          AppState.selectedKategoriByKelompok[kel] = katId;

          container.querySelectorAll('.subjenis-pill-card').forEach((c) => {
            c.classList.toggle('active', c.getAttribute('data-select-kat') === katId);
          });

          selectSubKategori(katId);
        });
      });
    });

    // Set state awal tab default (PPK)
    switchKelompokTab(AppState.activeKelompokTab);
  }

  function formatPolaDisplay(rawPola) {
    return String(rawPola || '')
      .replace(/\{NO4\}/g, '{4DigitNomor}')
      .replace(/\{NO3\}/g, '{3DigitNomor}')
      .replace(/\{SISIPAN\}/g, '{KodeTim}')
      .replace(/\{GABFAS\}/g, '{KodeKlasifikasiArsip}')
      .replace(/\{BLN2\}/g, '{2DigitBulan}')
      .replace(/\{TAHUN\}/g, '{4DigitTahun}');
  }

  function selectSubKategori(idKat) {
    const kat = AppState.kategoriList.find((k) => k.id_kategori === idKat);
    if (!kat) return;

    document.getElementById('genSelectedKategoriId').value = kat.id_kategori;
    document.getElementById('genSelectedSubjenisLabel').textContent = kat.sub_jenis;
    document.getElementById('genPolaBadge').textContent = formatPolaDisplay(kat.pola_format);

    const gabfasWrapper = document.getElementById('gabfasFieldWrapper');
    const gabfasInput = document.getElementById('genGabfasInput');
    if (kat.butuh_gabfas) {
      gabfasWrapper.classList.remove('d-none');
      gabfasInput.setAttribute('required', 'required');
    } else {
      gabfasWrapper.classList.add('d-none');
      gabfasInput.removeAttribute('required');
    }

    updateLocalLivePreview();
  }

  function setupKamusDataAndTree() {
    kamusTree.setData(AppState.kamusList);

    const badge = document.getElementById('kamusTotalBadge');
    if (badge) {
      badge.textContent = `${AppState.kamusList.length} Kode`;
    }

    const datalist = document.getElementById('gabfasDatalist');
    if (datalist) {
      datalist.innerHTML = AppState.kamusList
        .map((km) => `<option value="${escapeHtml(km.kode_gabfas)}">${escapeHtml(km.kode_ket_lengkap)}</option>`)
        .join('');
    }

    kamusTree.setSelectCallback((kode, ket, source) => {
      const gabfasInput = document.getElementById('genGabfasInput');
      const gabfasLabel = document.getElementById('genGabfasLabel');
      if (gabfasInput) gabfasInput.value = kode;
      if (gabfasLabel) {
        gabfasLabel.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i><strong>${escapeHtml(kode)}</strong> — ${escapeHtml(ket)}`;
      }
      updateLocalLivePreview();

      if (source === 'MODAL') {
        const modalEl = document.getElementById('modalKamusPicker');
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) modalInstance.hide();
      } else if (source === 'PAGE') {
        switchView('generator');
        // Pastikan tab aktif membutuhkan gabfas (misal Surat Tim atau PPK)
        const currentKatId = document.getElementById('genSelectedKategoriId').value;
        const currentKat = AppState.kategoriList.find((k) => k.id_kategori === currentKatId);
        if (currentKat && !currentKat.butuh_gabfas) {
          switchKelompokTab('Surat Tim');
        }
        Swal.fire({
          toast: true,
          position: 'top-end',
          icon: 'success',
          title: `Kode ${kode} dipilih ke form`,
          showConfirmButton: false,
          timer: 1800
        });
      }
    });

    const pageTreeEl = document.getElementById('kamusTreeContainer');
    const modalTreeEl = document.getElementById('modalKamusTreeContainer');
    kamusTree.render(pageTreeEl, { mode: 'PAGE' });
    kamusTree.render(modalTreeEl, { mode: 'MODAL' });
  }

  /**
   * ==========================================================================
   * AUTENTIKASI & SESI KETUA TIM
   * ==========================================================================
   */
  async function handleLoginSubmit(e) {
    e.preventDefault();
    const kodeTim = document.getElementById('loginTimSelect').value;
    const pin = document.getElementById('loginPinInput').value.trim();
    const btn = document.getElementById('loginSubmitBtn');

    if (!kodeTim || !pin) {
      Swal.fire('Perhatian', 'Silakan pilih Tim Kerja dan masukkan PIN akses.', 'warning');
      return;
    }

    setButtonLoading(btn, true, 'Memverifikasi PIN...');
    try {
      const res = await apiPost({
        action: 'login',
        kode_tim: kodeTim,
        pin: pin
      });

      AppState.sessionTim = res.data;
      localStorage.setItem(SIMANSUR_CONFIG.STORAGE_KEYS.SESSION_TIM, JSON.stringify(res.data));
      document.getElementById('loginPinInput').value = '';

      enterAuthenticatedApp();

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: `Selamat datang, ${res.data.nama_tim}`,
        showConfirmButton: false,
        timer: 2000
      });
    } catch (err) {
      Swal.fire('Login Gagal', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-box-arrow-in-right me-2"></i>Masuk ke Aplikasi');
    }
  }

  function enterAuthenticatedApp() {
    const tim = AppState.sessionTim;
    if (!tim) return;

    document.getElementById('loginOverlay').classList.add('d-none');
    document.getElementById('appShell').classList.remove('d-none');

    document.getElementById('sidebarTimCode').textContent = tim.kode_tim.replace('TIM-', 'T');
    document.getElementById('sidebarTimName').textContent = `${tim.kode_tim} • ${tim.nama_tim}`;
    document.getElementById('sidebarKetuaName').textContent = tim.nama_ketua || 'Ketua Tim';
    document.getElementById('sidebarKodeUnit').textContent = tim.kode_unit;
    document.getElementById('genTimIndicator').textContent = `${tim.kode_tim} (${tim.kode_unit})`;

    const subpanelTimUnit = document.getElementById('subpanelTimUnit');
    if (subpanelTimUnit) subpanelTimUnit.textContent = tim.kode_unit;

    updateLocalLivePreview();
    fetchLogsAndDashboard();
  }

  function handleLogout() {
    AppState.sessionTim = null;
    localStorage.removeItem(SIMANSUR_CONFIG.STORAGE_KEYS.SESSION_TIM);
    document.getElementById('appShell').classList.add('d-none');
    document.getElementById('loginOverlay').classList.remove('d-none');
  }

  /**
   * ==========================================================================
   * NAVIGASI VIEW & MOBILE SIDEBAR
   * ==========================================================================
   */
  function switchView(viewName) {
    if (!SIMANSUR_CONFIG.VIEW_META[viewName]) return;
    AppState.activeView = viewName;

    document.querySelectorAll('.nav-item-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-view') === viewName);
    });

    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('d-none', sec.id !== `view-${viewName}`);
    });

    const meta = SIMANSUR_CONFIG.VIEW_META[viewName];
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.subtitle;

    closeMobileSidebar();

    if (viewName === 'generator') {
      updateLocalLivePreview();
    }
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('show');
    document.getElementById('sidebarBackdrop').classList.add('show');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('show');
    document.getElementById('sidebarBackdrop').classList.remove('show');
  }

  /**
   * ==========================================================================
   * DATA BUKU AGENDA & DASHBOARD STATISTIK
   * ==========================================================================
   */
  async function fetchLogsAndDashboard() {
    const tahun = document.getElementById('globalYearSelect').value;
    const kodeTim = document.getElementById('filterTimSelect').value;
    const idKategori = document.getElementById('filterKategoriSelect').value;
    const bulan = document.getElementById('filterBulanSelect').value;
    const statusArsip = document.getElementById('filterStatusSelect').value;
    const search = document.getElementById('filterSearchInput').value.trim();

    const tbody = document.getElementById('agendaTableBody');
    if (tbody) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-5 text-muted">
            <div class="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
            Memuat data buku agenda dari Google Sheets...
          </td>
        </tr>
      `;
    }

    try {
      const res = await apiGet('getLogs', {
        tahun: tahun,
        kode_tim: kodeTim,
        id_kategori: idKategori,
        bulan: bulan,
        status_arsip: statusArsip,
        search: search
      });

      AppState.logs = res.data.logs || [];
      AppState.stats = res.data.stats || null;
      AppState.pagination.currentPage = 1;

      renderDashboardKPIsAndCharts();
      renderRecentSuratTable();
      renderAgendaTable();
      updateServerBadge(true);
    } catch (err) {
      updateServerBadge(false);
      if (tbody) {
        tbody.innerHTML = `
          <tr>
            <td colspan="8" class="text-center py-4 text-danger">
              <i class="bi bi-exclamation-triangle-fill me-1"></i> ${escapeHtml(err.message)}
            </td>
          </tr>
        `;
      }
    }
  }

  function renderDashboardKPIsAndCharts() {
    const st = AppState.stats;
    if (!st) return;

    document.getElementById('kpiTotalSurat').textContent = st.total.toLocaleString('id-ID');
    document.getElementById('kpiTerarsip').textContent = st.terarsip.toLocaleString('id-ID');
    document.getElementById('kpiBelumArsip').textContent = st.belum_arsip.toLocaleString('id-ID');
    document.getElementById('kpiBackdate').textContent = st.backdate_count.toLocaleString('id-ID');
    document.getElementById('kpiVoidCount').textContent = st.batal_void.toLocaleString('id-ID');

    const persen = st.total > 0 ? Math.round((st.terarsip / st.total) * 100) : 0;
    document.getElementById('kpiPersenArsip').textContent = `${persen}% kelengkapan arsip`;

    const timLabels = AppState.timList.length > 0
      ? AppState.timList.map((t) => `${t.kode_tim} (${t.nama_tim})`)
      : Object.keys(st.per_tim);
    const timValues = AppState.timList.length > 0
      ? AppState.timList.map((t) => st.per_tim[t.kode_tim] || 0)
      : Object.values(st.per_tim);

    const ctxTim = document.getElementById('chartPerTim');
    if (ctxTim) {
      if (AppState.charts.perTim) AppState.charts.perTim.destroy();
      AppState.charts.perTim = new Chart(ctxTim, {
        type: 'bar',
        data: {
          labels: timLabels,
          datasets: [{
            label: 'Jumlah Nomor Terbit',
            data: timValues,
            backgroundColor: '#1d5d9b',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { precision: 0 } },
            x: { ticks: { font: { size: 10 } } }
          }
        }
      });
    }

    const katLabels = Object.keys(st.per_kategori);
    const katValues = Object.values(st.per_kategori);
    const palette = [
      '#0f2c59', '#1d5d9b', '#0284c7', '#0d9488', '#198754',
      '#65a30d', '#d97706', '#ea580c', '#dc2626', '#7c3aed'
    ];

    const ctxKat = document.getElementById('chartPerKategori');
    if (ctxKat) {
      if (AppState.charts.perKategori) AppState.charts.perKategori.destroy();
      AppState.charts.perKategori = new Chart(ctxKat, {
        type: 'doughnut',
        data: {
          labels: katLabels.length ? katLabels : ['Belum Ada Data'],
          datasets: [{
            data: katValues.length ? katValues : [1],
            backgroundColor: katValues.length ? palette : ['#e2e8f0'],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { boxWidth: 11, font: { size: 10.5 } }
            }
          }
        }
      });
    }

    const bulanKeys = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
    const bulanShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
    const bulanVals = bulanKeys.map((b) => (st.per_bulan ? (st.per_bulan[b] || 0) : 0));

    const ctxBulan = document.getElementById('chartPerBulan');
    if (ctxBulan) {
      if (AppState.charts.perBulan) AppState.charts.perBulan.destroy();
      AppState.charts.perBulan = new Chart(ctxBulan, {
        type: 'line',
        data: {
          labels: bulanShort,
          datasets: [{
            label: 'Surat Terbit',
            data: bulanVals,
            borderColor: '#0f2c59',
            backgroundColor: 'rgba(29, 93, 155, 0.14)',
            fill: true,
            tension: 0.35,
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { precision: 0 } }
          }
        }
      });
    }
  }

  function renderRecentSuratTable() {
    const tbody = document.getElementById('recentSuratTableBody');
    if (!tbody) return;

    const recent = AppState.logs.slice(0, 7);
    if (recent.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Belum ada nomor surat tercatat pada tahun ini.</td></tr>';
      return;
    }

    tbody.innerHTML = recent.map((item) => {
      const arsipBadge = item.status_arsip === 'TERARSIP'
        ? '<span class="badge bg-success-subtle text-success">Terarsip</span>'
        : (item.status_arsip === 'BATAL_VOID'
          ? '<span class="badge bg-danger-subtle text-danger">Void</span>'
          : '<span class="badge bg-warning-subtle text-warning-emphasis">Belum</span>');

      return `
        <tr>
          <td>
            <div class="font-monospace fw-semibold text-primary extra-small">${escapeHtml(item.nomor_surat_lengkap)}</div>
          </td>
          <td class="extra-small text-nowrap">${escapeHtml(item.tanggal_surat)}</td>
          <td><span class="badge bg-light text-dark border">${escapeHtml(item.kode_tim)}</span></td>
          <td class="text-truncate" style="max-width: 190px;" title="${escapeAttr(item.perihal)}">
            ${escapeHtml(item.perihal)}
          </td>
          <td>${arsipBadge}</td>
        </tr>
      `;
    }).join('');
  }

  /**
   * ==========================================================================
   * LIVE PREVIEW & SUBMIT GENERATOR NOMOR SURAT
   * ==========================================================================
   */
  function updateLocalLivePreview() {
    const idKat = document.getElementById('genSelectedKategoriId').value;
    const kat = AppState.kategoriList.find((k) => k.id_kategori === idKat);
    if (!kat) return;

    const tglVal = document.getElementById('genTanggalInput').value || new Date().toISOString().split('T')[0];
    const tahun = tglVal.substring(0, 4) || '2027';
    const bln2 = tglVal.substring(5, 7) || '01';
    const gabfasRaw = (document.getElementById('genGabfasInput').value || 'VS.300').trim().toUpperCase();
    const modeBackdate = document.getElementById('genModeBackdateSelect').value;
    const nomorInduk = Number(document.getElementById('genNomorIndukInput').value || 1);
    const unitKode = AppState.sessionTim ? AppState.sessionTim.kode_unit : '33160';

    const urutAngka = modeBackdate === 'SISIPAN' ? (nomorInduk > 0 ? nomorInduk : 1) : 1;
    const no4 = String(urutAngka).padStart(4, '0');
    const no3 = String(urutAngka).padStart(3, '0');
    const sisipanStr = modeBackdate === 'SISIPAN' ? '.A' : '';

    let formatted = kat.pola_format;
    formatted = formatted.replace(/\{4DigitNomor\}|\{NO4\}/g, no4);
    formatted = formatted.replace(/\{3DigitNomor\}|\{NO3\}/g, no3);
    formatted = formatted.replace(/\{KodeTim\}|\{SISIPAN\}/g, sisipanStr);
    formatted = formatted.replace(/\{UNIT\}/g, unitKode);
    formatted = formatted.replace(/\{KodeKlasifikasiArsip\}|\{GABFAS\}/g, gabfasRaw || 'KODE');
    formatted = formatted.replace(/\{2DigitBulan\}|\{BLN2\}/g, bln2);
    formatted = formatted.replace(/\{4DigitTahun\}|\{TAHUN\}/g, tahun);

    document.getElementById('livePreviewNomor').textContent = formatted;
    document.getElementById('livePreviewYearBadge').textContent = `Tahun ${tahun}`;

    const metaEl = document.getElementById('livePreviewMeta');
    if (modeBackdate === 'SISIPAN') {
      metaEl.textContent = `Mode Sisipan Backdate pada nomor induk ${urutAngka}. Klik "Cek Indeks Terkini Server" untuk melihat huruf sisipan berikutnya (.A/.B/dst).`;
    } else {
      metaEl.textContent = `Format pola ${kat.sub_jenis}. Klik "Cek Indeks Terkini Server" untuk melihat nomor urut tepat sebelum generate.`;
    }
  }

  async function handleCheckServerPreview() {
    const btn = document.getElementById('btnPreviewServer');
    const idKat = document.getElementById('genSelectedKategoriId').value;
    const tglVal = document.getElementById('genTanggalInput').value;
    const gabfasVal = document.getElementById('genGabfasInput').value.trim().toUpperCase() || 'VS.300';
    const modeBackdate = document.getElementById('genModeBackdateSelect').value;
    const nomorInduk = document.getElementById('genNomorIndukInput').value || 0;
    const kodeTim = AppState.sessionTim ? AppState.sessionTim.kode_tim : 'TIM-00';

    setButtonLoading(btn, true, 'Mengecek...');
    try {
      const res = await apiGet('previewNomor', {
        id_kategori: idKat,
        kode_tim: kodeTim,
        tanggal_surat: tglVal,
        kode_gabfas: gabfasVal,
        mode_backdate: modeBackdate,
        nomor_induk_sisipan: nomorInduk
      });

      document.getElementById('livePreviewNomor').textContent = res.data.preview_nomor;
      document.getElementById('livePreviewMeta').innerHTML =
        `<span class="text-warning fw-semibold"><i class="bi bi-check2-circle me-1"></i>Indeks aktual dari server: urutan ke-${res.data.nomor_urut_angka}${res.data.kode_sisipan ? ' (sisipan .' + res.data.kode_sisipan + ')' : ''} tahun ${res.data.tahun}.</span>`;
    } catch (err) {
      Swal.fire('Gagal Cek Preview', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-eye me-1"></i> Cek Indeks Terkini Server');
    }
  }

  async function handleGenerateNomorSubmit(e) {
    e.preventDefault();
    if (!AppState.sessionTim) return;

    const idKategori = document.getElementById('genSelectedKategoriId').value;
    const kat = AppState.kategoriList.find((k) => k.id_kategori === idKategori);
    const tanggalSurat = document.getElementById('genTanggalInput').value;
    const modeBackdate = document.getElementById('genModeBackdateSelect').value;
    const nomorIndukSisipan = Number(document.getElementById('genNomorIndukInput').value || 0);
    const kodeGabfas = document.getElementById('genGabfasInput').value.trim().toUpperCase();
    const perihal = document.getElementById('genPerihalInput').value.trim();
    const keterangan = document.getElementById('genKeteranganInput').value.trim();

    const modeCount = document.querySelector('input[name="modeGenerateCount"]:checked').value;
    let daftarPenerima = [];

    if (modeCount === 'BATCH') {
      const rawLines = document.getElementById('genPenerimaBatchTextarea').value.split('\n');
      daftarPenerima = rawLines.map((line) => line.trim()).filter((line) => line.length > 0);
      if (daftarPenerima.length === 0) {
        Swal.fire('Daftar Kosong', 'Masukkan minimal 1 nama mitra/penerima pada mode Bulk/Batch.', 'warning');
        return;
      }
    } else {
      const singleVal = document.getElementById('genPenerimaSingleInput').value.trim();
      daftarPenerima = singleVal ? [singleVal] : [''];
    }

    if (kat && kat.butuh_gabfas && !kodeGabfas) {
      Swal.fire('Kode Klasifikasi Wajib', `Sub-jenis ${kat.sub_jenis} wajib memilih Kode Klasifikasi Arsip.`, 'warning');
      return;
    }

    if (modeBackdate === 'SISIPAN' && nomorIndukSisipan <= 0) {
      Swal.fire('Nomor Induk Wajib', 'Masukkan nomor urut induk yang akan disisipi pada mode Backdate Sisipan.', 'warning');
      return;
    }

    const confirmRes = await Swal.fire({
      title: `Terbitkan ${daftarPenerima.length} Nomor Surat?`,
      html: `
        <div class="text-start small">
          <div><strong>Tim Pengambil:</strong> ${escapeHtml(AppState.sessionTim.kode_tim)} - ${escapeHtml(AppState.sessionTim.nama_tim)}</div>
          <div><strong>Kategori:</strong> [${escapeHtml(kat ? kat.kelompok : '')}] ${escapeHtml(kat ? kat.sub_jenis : idKategori)}</div>
          <div><strong>Tanggal Surat:</strong> ${escapeHtml(tanggalSurat)}</div>
          <div><strong>Mode:</strong> ${modeBackdate === 'SISIPAN' ? 'Sisipan Backdate (.' + nomorIndukSisipan + ')' : 'Normal'}</div>
          <div><strong>Perihal:</strong> ${escapeHtml(perihal)}</div>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#1d5d9b',
      confirmButtonText: 'Ya, Kunci Nomor Sekarang',
      cancelButtonText: 'Batal'
    });

    if (!confirmRes.isConfirmed) return;

    const btn = document.getElementById('btnSubmitGenerate');
    setButtonLoading(btn, true, 'Mengunci Nomor di Server...');

    try {
      const res = await apiPost({
        action: 'generateNomor',
        kode_tim: AppState.sessionTim.kode_tim,
        id_kategori: idKategori,
        tanggal_surat: tanggalSurat,
        mode_backdate: modeBackdate,
        nomor_induk_sisipan: nomorIndukSisipan,
        kode_gabfas: kodeGabfas,
        perihal: perihal,
        keterangan: keterangan,
        daftar_penerima: daftarPenerima
      });

      AppState.lastGeneratedList = res.data || [];
      renderGeneratedResults(AppState.lastGeneratedList);

      document.getElementById('genPenerimaSingleInput').value = '';
      document.getElementById('genPenerimaBatchTextarea').value = '';
      document.getElementById('batchCountBadge').textContent = '0 baris';

      await fetchLogsAndDashboard();

      Swal.fire({
        icon: 'success',
        title: 'Nomor Surat Terbit!',
        text: res.message,
        timer: 2200,
        showConfirmButton: false
      });
    } catch (err) {
      Swal.fire('Gagal Menerbitkan Nomor', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-lock-fill me-1"></i> Generate &amp; Kunci Nomor Surat');
    }
  }

  function renderGeneratedResults(items) {
    const card = document.getElementById('generatedResultCard');
    const listEl = document.getElementById('generatedResultList');
    const countEl = document.getElementById('generatedResultCount');

    if (!items || items.length === 0) {
      card.classList.add('d-none');
      return;
    }

    card.classList.remove('d-none');
    countEl.textContent = items.length;

    listEl.innerHTML = items.map((item) => `
      <div class="list-group-item d-flex justify-content-between align-items-center gap-2 py-2 px-3">
        <div class="overflow-hidden">
          <div class="font-monospace fw-bold text-success small text-truncate">${escapeHtml(item.nomor_surat_lengkap)}</div>
          <div class="extra-small text-muted text-truncate">
            ${item.penerima_mitra ? escapeHtml(item.penerima_mitra) + ' • ' : ''}${escapeHtml(item.tanggal_surat)}
          </div>
        </div>
        <button type="button" class="btn btn-outline-success btn-sm flex-shrink-0 btn-copy-single-nomor"
          data-nomor="${escapeAttr(item.nomor_surat_lengkap)}" title="Salin Nomor">
          <i class="bi bi-clipboard"></i>
        </button>
      </div>
    `).join('');

    listEl.querySelectorAll('.btn-copy-single-nomor').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nomor = btn.getAttribute('data-nomor');
        copyTextToClipboard(nomor, `Nomor ${nomor} disalin!`);
      });
    });
  }

  /**
   * ==========================================================================
   * TABEL BUKU AGENDA, PAGINATION, UPLOAD ARSIP, EDIT & VOID
   * ==========================================================================
   */
  function renderAgendaTable() {
    const tbody = document.getElementById('agendaTableBody');
    const infoEl = document.getElementById('agendaShowingInfo');
    const pagEl = document.getElementById('agendaPagination');

    const total = AppState.logs.length;
    if (total === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="text-center py-5 text-muted">
            <i class="bi bi-inbox fs-2 d-block mb-2 opacity-50"></i>
            Tidak ada rekaman surat yang sesuai dengan filter saat ini.
          </td>
        </tr>
      `;
      infoEl.textContent = 'Menampilkan 0 dari 0 data';
      pagEl.innerHTML = '';
      return;
    }

    const perPage = AppState.pagination.perPage;
    const totalPages = Math.ceil(total / perPage);
    if (AppState.pagination.currentPage > totalPages) {
      AppState.pagination.currentPage = totalPages;
    }

    const startIdx = (AppState.pagination.currentPage - 1) * perPage;
    const endIdx = Math.min(startIdx + perPage, total);
    const slice = AppState.logs.slice(startIdx, endIdx);

    const currentTimKode = AppState.sessionTim ? AppState.sessionTim.kode_tim : '';

    tbody.innerHTML = slice.map((item, idx) => {
      const rowNum = startIdx + idx + 1;
      const isVoid = item.status_arsip === 'BATAL_VOID';
      const isOwner = item.kode_tim === currentTimKode;

      const backdateBadge = item.is_backdate
        ? `<span class="badge bg-info-subtle text-info-emphasis border border-info-subtle ms-1">Backdate${item.kode_sisipan ? ' .' + escapeHtml(item.kode_sisipan) : ''}</span>`
        : '';

      let statusHtml = '';
      if (isVoid) {
        statusHtml = '<span class="badge bg-danger"><i class="bi bi-slash-circle me-1"></i>BATAL (VOID)</span>';
      } else if (item.status_arsip === 'TERARSIP') {
        statusHtml = `
          <a href="${escapeAttr(item.file_arsip_url)}" target="_blank" rel="noopener"
             class="badge bg-success text-decoration-none">
            <i class="bi bi-file-earmark-check-fill me-1"></i>Terarsip (Buka)
          </a>
        `;
      } else {
        statusHtml = '<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">Belum Arsip</span>';
      }

      const uploadBtnHtml = !isVoid
        ? `<button type="button" class="btn btn-outline-success btn-sm py-0 px-2 btn-open-upload"
             data-id="${escapeAttr(item.id_transaksi)}"
             data-nomor="${escapeAttr(item.nomor_surat_lengkap)}"
             title="${item.status_arsip === 'TERARSIP' ? 'Ganti File Arsip' : 'Upload Arsip Digital'}">
             <i class="bi bi-cloud-upload"></i>
           </button>`
        : '';

      const editVoidBtnHtml = (!isVoid && isOwner)
        ? `<button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2 btn-open-edit"
             data-id="${escapeAttr(item.id_transaksi)}"
             title="Edit Metadata / Batalkan Nomor">
             <i class="bi bi-pencil-square"></i>
           </button>`
        : '';

      return `
        <tr class="${isVoid ? 'row-void' : ''}">
          <td class="text-muted">${rowNum}</td>
          <td>
            <div class="d-flex align-items-center gap-1">
              <span class="font-monospace fw-bold text-primary nomor-surat-text">${escapeHtml(item.nomor_surat_lengkap)}</span>
              <button type="button" class="btn btn-link btn-sm p-0 text-secondary btn-copy-row-nomor"
                data-nomor="${escapeAttr(item.nomor_surat_lengkap)}" title="Salin Nomor">
                <i class="bi bi-clipboard"></i>
              </button>
            </div>
            <div>${backdateBadge}</div>
          </td>
          <td class="text-nowrap">${escapeHtml(item.tanggal_surat)}</td>
          <td>
            <div class="fw-semibold text-dark">${escapeHtml(item.sub_jenis)}</div>
            <div class="extra-small text-muted font-monospace">${escapeHtml(item.kode_gabfas || '-')}</div>
          </td>
          <td>
            <span class="badge bg-light text-dark border">${escapeHtml(item.kode_tim)}</span>
            <div class="extra-small text-muted mt-1">${escapeHtml(item.nama_tim)}</div>
          </td>
          <td>
            <div class="fw-medium text-dark">${escapeHtml(item.perihal)}</div>
            ${item.penerima_mitra ? `<div class="extra-small text-primary"><i class="bi bi-person-badge me-1"></i>${escapeHtml(item.penerima_mitra)}</div>` : ''}
            ${item.keterangan ? `<div class="extra-small text-muted fst-italic">${escapeHtml(item.keterangan)}</div>` : ''}
          </td>
          <td>${statusHtml}</td>
          <td class="text-end text-nowrap">
            <div class="btn-group btn-group-sm">
              ${uploadBtnHtml}
              ${editVoidBtnHtml}
            </div>
          </td>
        </tr>
      `;
    }).join('');

    infoEl.textContent = `Menampilkan ${startIdx + 1}–${endIdx} dari ${total} data`;
    renderPaginationControls(totalPages);
    bindAgendaRowActions();
  }

  function renderPaginationControls(totalPages) {
    const pagEl = document.getElementById('agendaPagination');
    if (totalPages <= 1) {
      pagEl.innerHTML = '';
      return;
    }

    const cur = AppState.pagination.currentPage;
    let html = `
      <li class="page-item ${cur === 1 ? 'disabled' : ''}">
        <button class="page-link" data-page="${cur - 1}">&laquo;</button>
      </li>
    `;

    const startPage = Math.max(1, cur - 2);
    const endPage = Math.min(totalPages, cur + 2);

    for (let p = startPage; p <= endPage; p++) {
      html += `
        <li class="page-item ${p === cur ? 'active' : ''}">
          <button class="page-link" data-page="${p}">${p}</button>
        </li>
      `;
    }

    html += `
      <li class="page-item ${cur === totalPages ? 'disabled' : ''}">
        <button class="page-link" data-page="${cur + 1}">&raquo;</button>
      </li>
    `;

    pagEl.innerHTML = html;
    pagEl.querySelectorAll('.page-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPage = Number(btn.getAttribute('data-page'));
        if (targetPage >= 1 && targetPage <= totalPages) {
          AppState.pagination.currentPage = targetPage;
          renderAgendaTable();
        }
      });
    });
  }

  function bindAgendaRowActions() {
    document.querySelectorAll('.btn-copy-row-nomor').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nomor = btn.getAttribute('data-nomor');
        copyTextToClipboard(nomor, `Nomor ${nomor} disalin!`);
      });
    });

    document.querySelectorAll('.btn-open-upload').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const nomor = btn.getAttribute('data-nomor');
        document.getElementById('uploadIdTransaksi').value = id;
        document.getElementById('uploadNomorDisplay').textContent = nomor;
        document.getElementById('uploadFileInput').value = '';
        document.getElementById('uploadLinkUrlInput').value = '';
        document.getElementById('uploadLinkNameInput').value = '';

        const modal = new bootstrap.Modal(document.getElementById('modalUploadArsip'));
        modal.show();
      });
    });

    document.querySelectorAll('.btn-open-edit').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = AppState.logs.find((x) => x.id_transaksi === id);
        if (!item) return;

        document.getElementById('editIdTransaksi').value = item.id_transaksi;
        document.getElementById('editNomorDisplay').textContent = item.nomor_surat_lengkap;
        document.getElementById('editPerihalInput').value = item.perihal || '';
        document.getElementById('editPenerimaInput').value = item.penerima_mitra || '';
        document.getElementById('editKeteranganInput').value = item.keterangan || '';
        document.getElementById('voidAlasanInput').value = '';

        const modal = new bootstrap.Modal(document.getElementById('modalEditVoid'));
        modal.show();
      });
    });
  }

  /**
   * ==========================================================================
   * UPLOAD ARSIP DIGITAL (FILE BASE64 KE DRIVE ATAU LINK GDRIVE)
   * ==========================================================================
   */
  async function handleUploadArsipSubmit(e) {
    e.preventDefault();
    if (!AppState.sessionTim) return;

    const idTransaksi = document.getElementById('uploadIdTransaksi').value;
    const tipeArsip = document.querySelector('input[name="tipeArsipRadio"]:checked').value;
    const btn = document.getElementById('btnSubmitUploadArsip');

    const payload = {
      action: 'uploadArsip',
      id_transaksi: idTransaksi,
      kode_tim: AppState.sessionTim.kode_tim,
      tipe_arsip: tipeArsip
    };

    if (tipeArsip === 'GDRIVE_LINK') {
      const linkUrl = document.getElementById('uploadLinkUrlInput').value.trim();
      const linkName = document.getElementById('uploadLinkNameInput').value.trim() || 'Tautan Arsip Google Drive';
      if (!linkUrl) {
        Swal.fire('URL Kosong', 'Tempel tautan file Google Drive terlebih dahulu.', 'warning');
        return;
      }
      payload.file_url = linkUrl;
      payload.file_name = linkName;
    } else {
      const fileInput = document.getElementById('uploadFileInput');
      if (!fileInput.files || fileInput.files.length === 0) {
        Swal.fire('File Belum Dipilih', 'Pilih file PDF, DOCX, atau gambar scan surat terlebih dahulu.', 'warning');
        return;
      }

      const file = fileInput.files[0];
      if (file.size > SIMANSUR_CONFIG.MAX_UPLOAD_BYTES) {
        Swal.fire('Ukuran Terlalu Besar', 'Maksimal ukuran file unggahan adalah 10 MB.', 'warning');
        return;
      }

      setButtonLoading(btn, true, 'Membaca File...');
      try {
        const base64Str = await readFileAsBase64(file);
        payload.file_name = file.name;
        payload.mime_type = file.type || 'application/pdf';
        payload.file_base64 = base64Str;
      } catch (readErr) {
        setButtonLoading(btn, false, '<i class="bi bi-check2-circle me-1"></i> Simpan Arsip Digital');
        Swal.fire('Gagal Membaca File', readErr.message, 'error');
        return;
      }
    }

    setButtonLoading(btn, true, 'Mengunggah ke Drive...');
    try {
      await apiPost(payload);

      const modalEl = document.getElementById('modalUploadArsip');
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();

      await fetchLogsAndDashboard();

      Swal.fire({
        icon: 'success',
        title: 'Arsip Tersimpan',
        text: 'Dokumen berhasil diarsipkan ke Google Drive dan ditautkan ke buku agenda.',
        timer: 2000,
        showConfirmButton: false
      });
    } catch (err) {
      Swal.fire('Gagal Mengunggah Arsip', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-check2-circle me-1"></i> Simpan Arsip Digital');
    }
  }

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const commaIndex = result.indexOf(',');
        resolve(commaIndex !== -1 ? result.substring(commaIndex + 1) : result);
      };
      reader.onerror = () => reject(new Error('Gagal membaca file dari perangkat.'));
      reader.readAsDataURL(file);
    });
  }

  /**
   * ==========================================================================
   * EDIT METADATA & PEMBATALAN (VOID) NOMOR SURAT
   * ==========================================================================
   */
  async function handleSaveEditMetadata() {
    if (!AppState.sessionTim) return;
    const idTransaksi = document.getElementById('editIdTransaksi').value;
    const perihal = document.getElementById('editPerihalInput').value.trim();
    const penerima = document.getElementById('editPenerimaInput').value.trim();
    const keterangan = document.getElementById('editKeteranganInput').value.trim();

    if (!perihal) {
      Swal.fire('Perihal Wajib', 'Perihal surat tidak boleh dikosongkan.', 'warning');
      return;
    }

    const btn = document.getElementById('btnSubmitEditMeta');
    setButtonLoading(btn, true, 'Menyimpan...');
    try {
      const res = await apiPost({
        action: 'updateOrVoid',
        mode: 'EDIT',
        id_transaksi: idTransaksi,
        kode_tim: AppState.sessionTim.kode_tim,
        perihal: perihal,
        penerima_mitra: penerima,
        keterangan: keterangan
      });

      bootstrap.Modal.getInstance(document.getElementById('modalEditVoid')).hide();
      await fetchLogsAndDashboard();

      Swal.fire('Berhasil', res.message, 'success');
    } catch (err) {
      Swal.fire('Gagal Memperbarui', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-save me-1"></i> Simpan Perubahan Metadata');
    }
  }

  async function handleConfirmVoidNomor() {
    if (!AppState.sessionTim) return;
    const idTransaksi = document.getElementById('editIdTransaksi').value;
    const alasan = document.getElementById('voidAlasanInput').value.trim();

    if (!alasan) {
      Swal.fire('Alasan Wajib', 'Tuliskan alasan pembatalan nomor surat untuk catatan audit.', 'warning');
      return;
    }

    const confirmRes = await Swal.fire({
      title: 'Batalkan (VOID) Nomor Ini?',
      text: 'Status nomor akan berubah menjadi BATAL_VOID dan tidak dapat diaktifkan kembali.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: 'Ya, Batalkan Nomor',
      cancelButtonText: 'Kembali'
    });

    if (!confirmRes.isConfirmed) return;

    const btn = document.getElementById('btnSubmitVoidNomor');
    setButtonLoading(btn, true, 'Membatalkan...');
    try {
      const res = await apiPost({
        action: 'updateOrVoid',
        mode: 'VOID',
        id_transaksi: idTransaksi,
        kode_tim: AppState.sessionTim.kode_tim,
        alasan: alasan
      });

      bootstrap.Modal.getInstance(document.getElementById('modalEditVoid')).hide();
      await fetchLogsAndDashboard();

      Swal.fire('Nomor Dibatalkan', res.message, 'success');
    } catch (err) {
      Swal.fire('Gagal Membatalkan', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-slash-circle me-1"></i> Konfirmasi Batalkan (VOID) Nomor');
    }
  }

  /**
   * ==========================================================================
   * BINDING EVENT LISTENER UI
   * ==========================================================================
   */
  function bindGlobalEvents() {
    // Login & Toggle PIN
    document.getElementById('loginForm').addEventListener('submit', handleLoginSubmit);
    document.getElementById('togglePinVisibility').addEventListener('click', () => {
      const pinInput = document.getElementById('loginPinInput');
      const icon = document.querySelector('#togglePinVisibility i');
      if (pinInput.type === 'password') {
        pinInput.type = 'text';
        icon.className = 'bi bi-eye-slash';
      } else {
        pinInput.type = 'password';
        icon.className = 'bi bi-eye';
      }
    });

    // Simpan konfigurasi URL GAS dari halaman login
    document.getElementById('saveInlineApiBtn').addEventListener('click', async () => {
      const urlVal = document.getElementById('inlineApiUrlInput').value.trim();
      SIMANSUR_CONFIG.setGasUrl(urlVal);
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'info',
        title: 'Menyimpan URL & memuat master data...',
        showConfirmButton: false,
        timer: 1500
      });
      await loadMasterData(true);
    });

    // Logout & Sidebar Mobile
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('sidebarToggleBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Navigasi Sidebar & Jump Buttons
    document.querySelectorAll('.nav-item-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(link.getAttribute('data-view'));
      });
    });

    document.querySelectorAll('[data-jump-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.getAttribute('data-jump-view'));
      });
    });

    // 3 Tombol Tab Horizontal (In-Page Tabs / Segmented Control)
    document.querySelectorAll('.segmented-tab-btn').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const kelompok = tabBtn.getAttribute('data-kelompok-tab');
        switchKelompokTab(kelompok);
      });
    });

    // Topbar Filter Tahun & Tombol Sinkronkan
    document.getElementById('globalYearSelect').addEventListener('change', fetchLogsAndDashboard);
    document.getElementById('refreshDataBtn').addEventListener('click', async () => {
      await loadMasterData(true);
      await fetchLogsAndDashboard();
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Data berhasil disinkronkan',
        showConfirmButton: false,
        timer: 1500
      });
    });

    // Form Generator Events
    document.getElementById('genTanggalInput').addEventListener('change', updateLocalLivePreview);
    document.getElementById('genNomorIndukInput').addEventListener('input', updateLocalLivePreview);

    document.getElementById('genGabfasInput').addEventListener('input', (e) => {
      const code = e.target.value.trim().toUpperCase();
      const found = AppState.kamusList.find((k) => k.kode_gabfas.toUpperCase() === code);
      const labelEl = document.getElementById('genGabfasLabel');
      if (found) {
        labelEl.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i><strong>${escapeHtml(found.kode_gabfas)}</strong> — ${escapeHtml(found.keterangan_fas)}`;
      } else {
        labelEl.textContent = code ? 'Kode belum dikenali di kamus, pastikan sesuai atau pilih dari Tree Kamus.' : 'Belum ada kode klasifikasi dipilih.';
      }
      updateLocalLivePreview();
    });

    document.getElementById('genModeBackdateSelect').addEventListener('change', (e) => {
      const isSisipan = e.target.value === 'SISIPAN';
      document.getElementById('sisipanIndukWrapper').classList.toggle('d-none', !isSisipan);
      updateLocalLivePreview();
    });

    document.querySelectorAll('input[name="modeGenerateCount"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const isBatch = e.target.value === 'BATCH';
        document.getElementById('singlePenerimaWrapper').classList.toggle('d-none', isBatch);
        document.getElementById('batchPenerimaWrapper').classList.toggle('d-none', !isBatch);
      });
    });

    document.getElementById('genPenerimaBatchTextarea').addEventListener('input', (e) => {
      const lines = e.target.value.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
      document.getElementById('batchCountBadge').textContent = `${lines.length} baris`;
    });

    document.getElementById('btnPreviewServer').addEventListener('click', handleCheckServerPreview);
    document.getElementById('generatorForm').addEventListener('submit', handleGenerateNomorSubmit);

    document.getElementById('btnCopyAllGenerated').addEventListener('click', () => {
      if (!AppState.lastGeneratedList.length) return;
      const text = AppState.lastGeneratedList
        .map((item) => item.penerima_mitra ? `${item.nomor_surat_lengkap}\t${item.penerima_mitra}` : item.nomor_surat_lengkap)
        .join('\n');
      copyTextToClipboard(text, `${AppState.lastGeneratedList.length} nomor surat disalin ke clipboard!`);
    });

    // Filter Buku Agenda
    ['filterTimSelect', 'filterKategoriSelect', 'filterBulanSelect', 'filterStatusSelect'].forEach((id) => {
      document.getElementById(id).addEventListener('change', fetchLogsAndDashboard);
    });

    document.getElementById('filterSearchInput').addEventListener('input', () => {
      clearTimeout(filterDebounceTimer);
      filterDebounceTimer = setTimeout(fetchLogsAndDashboard, 350);
    });

    document.getElementById('btnResetFilter').addEventListener('click', () => {
      document.getElementById('filterTimSelect').value = 'ALL';
      document.getElementById('filterKategoriSelect').value = 'ALL';
      document.getElementById('filterBulanSelect').value = 'ALL';
      document.getElementById('filterStatusSelect').value = 'ALL';
      document.getElementById('filterSearchInput').value = '';
      fetchLogsAndDashboard();
    });

    // Ekspor Excel & PDF
    document.getElementById('btnExportExcel').addEventListener('click', () => {
      const tahun = document.getElementById('globalYearSelect').value;
      SimansurExporter.exportToExcel(AppState.logs, { tahun });
    });

    document.getElementById('btnExportPdf').addEventListener('click', () => {
      const tahun = document.getElementById('globalYearSelect').value;
      const timText = document.getElementById('filterTimSelect').selectedOptions[0]?.text || 'Semua Tim';
      const katText = document.getElementById('filterKategoriSelect').selectedOptions[0]?.text || 'Semua Kategori';
      SimansurExporter.exportToPdf(AppState.logs, {
        tahun,
        filterSummary: `${timText} | ${katText}`
      });
    });

    // Kamus Tree View Search & Expand/Collapse All
    const kamusSearchInput = document.getElementById('kamusSearchInput');
    kamusSearchInput.addEventListener('input', (e) => {
      kamusTree.render(document.getElementById('kamusTreeContainer'), {
        mode: 'PAGE',
        keyword: e.target.value
      });
    });

    document.getElementById('btnClearKamusSearch').addEventListener('click', () => {
      kamusSearchInput.value = '';
      kamusTree.render(document.getElementById('kamusTreeContainer'), {
        mode: 'PAGE',
        keyword: ''
      });
    });

    document.getElementById('btnExpandAllKamus').addEventListener('click', () => {
      kamusTree.render(document.getElementById('kamusTreeContainer'), {
        mode: 'PAGE',
        keyword: kamusSearchInput.value,
        forceExpand: true
      });
    });

    document.getElementById('btnCollapseAllKamus').addEventListener('click', () => {
      kamusTree.render(document.getElementById('kamusTreeContainer'), {
        mode: 'PAGE',
        keyword: kamusSearchInput.value,
        forceExpand: false
      });
    });

    // Modal Kamus Picker Search
    document.getElementById('modalKamusSearchInput').addEventListener('input', (e) => {
      kamusTree.render(document.getElementById('modalKamusTreeContainer'), {
        mode: 'MODAL',
        keyword: e.target.value
      });
    });

    // Modal Upload Arsip Radio Toggle & Form Submit
    document.querySelectorAll('input[name="tipeArsipRadio"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const isLink = e.target.value === 'GDRIVE_LINK';
        document.getElementById('uploadFileSection').classList.toggle('d-none', isLink);
        document.getElementById('uploadLinkSection').classList.toggle('d-none', !isLink);
      });
    });
    document.getElementById('uploadArsipForm').addEventListener('submit', handleUploadArsipSubmit);

    // Modal Edit & Void Actions
    document.getElementById('btnSubmitEditMeta').addEventListener('click', handleSaveEditMetadata);
    document.getElementById('btnSubmitVoidNomor').addEventListener('click', handleConfirmVoidNomor);
  }

  function setButtonLoading(btn, isLoading, labelHtml) {
    if (!btn) return;
    btn.disabled = isLoading;
    if (isLoading) {
      btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>${labelHtml}`;
    } else {
      btn.innerHTML = labelHtml;
    }
  }

  function copyTextToClipboard(text, successMsg) {
    navigator.clipboard.writeText(text).then(() => {
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: successMsg || 'Berhasil disalin',
        showConfirmButton: false,
        timer: 1600
      });
    });
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(text) {
    return String(text || '').replace(/"/g, '&quot;');
  }
})();
