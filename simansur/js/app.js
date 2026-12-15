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
    activeView: 'dashboard',
    counters: {},      // { '2027': { 'KAT-01': 12, ... } } indeks terakhir dari server
    lastTanggal: {},   // { '2027': { 'KAT-01': '2027-03-02', ... } }
    requestId: null,   // id anti-duplikat untuk penerbitan nomor
    requestSig: null,
    autoResolve: null, // hasil pencarian nomor terdekat (mode otomatis, tanggal mundur)
    resolveInFlight: null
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

    const batchMaxLabel = document.getElementById('batchMaxLabel');
    if (batchMaxLabel) batchMaxLabel.textContent = SIMANSUR_CONFIG.MAX_BATCH;

    const todayStr = todayLocalISO();
    const tglInput = document.getElementById('genTanggalInput');
    if (tglInput) tglInput.value = todayStr;

    // Render awal dari master lokal agar langsung responsif
    populateKategoriDropdowns();
    populateYearSelect(null, null);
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
        const parsed = JSON.parse(raw);
        // Sesi lama tanpa token tidak lagi valid di server
        if (parsed && parsed.token) {
          AppState.sessionTim = parsed;
        } else {
          localStorage.removeItem(SIMANSUR_CONFIG.STORAGE_KEYS.SESSION_TIM);
        }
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
    if (action !== 'initData' && AppState.sessionTim && AppState.sessionTim.token) {
      url.searchParams.set('token', AppState.sessionTim.token);
    }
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
      throw makeApiError(json, 'Permintaan GET gagal diproses oleh server.');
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
      body: JSON.stringify(
        (payload.action !== 'login' && AppState.sessionTim && AppState.sessionTim.token)
          ? Object.assign({}, payload, { token: AppState.sessionTim.token })
          : payload
      )
    });

    if (!response.ok) {
      throw new Error(`HTTP Error ${response.status}: Gagal mengirim data ke server GAS.`);
    }

    const json = await response.json();
    if (json.status !== 'success') {
      throw makeApiError(json, 'Transaksi gagal diproses oleh server.');
    }
    return json;
  }

  function makeApiError(json, fallbackMsg) {
    const err = new Error(json.message || fallbackMsg);
    err.code = json.code || '';
    if (err.code === 'AUTH') handleAuthExpired(err.message);
    return err;
  }

  function handleAuthExpired(message) {
    if (!AppState.sessionTim) return;
    handleLogout(true);
    Swal.fire('Sesi Berakhir', message || 'Silakan login kembali.', 'info');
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

    let masterSnapshot = null;
    try {
      const res = await apiGet('initData');
      const data = res.data || {};
      masterSnapshot = data;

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
        masterSnapshot = parsed;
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
    populateYearSelect(masterSnapshot && masterSnapshot.tahun_list, masterSnapshot && masterSnapshot.server_year);
    renderAllSubjenisPillGrids();
    setupKamusDataAndTree();
  }

  /**
   * Daftar tahun berasal dari server (semua tahun di LOG_SURAT + tahun berjalan & berikutnya).
   * Pilihan awal: pilihan terakhir pengguna > DEFAULT_YEAR (bila ada) > tahun server.
   */
  function populateYearSelect(tahunList, serverYear) {
    const sel = document.getElementById('globalYearSelect');
    if (!sel) return;

    const cy = new Date().getFullYear();
    const years = (Array.isArray(tahunList) && tahunList.length > 0)
      ? tahunList.map(String)
      : [String(cy + 1), String(cy), String(cy - 1)];
    const uniq = [...new Set(years)].sort((a, b) => Number(b) - Number(a));

    sel.innerHTML = uniq.map((y) => `<option value="${escapeAttr(y)}">${escapeHtml(y)}</option>`).join('')
      + '<option value="ALL">Semua</option>';

    const saved = localStorage.getItem(SIMANSUR_CONFIG.STORAGE_KEYS.YEAR_FILTER);
    const candidates = [saved, SIMANSUR_CONFIG.DEFAULT_YEAR, String(serverYear || cy)];
    const pick = candidates.find((c) => c && [...sel.options].some((o) => o.value === c));
    sel.value = pick || uniq[0];
  }

  function updateServerBadge(isOnline) {
    const badge = document.getElementById('serverStatusBadge');
    if (!badge) return;
    badge.innerHTML = isOnline
      ? '<i class="bi bi-circle-fill text-success me-1" style="font-size: 0.5rem;"></i>Terhubung'
      : '<i class="bi bi-circle-fill text-danger me-1" style="font-size: 0.5rem;"></i>Offline — cek URL';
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
      btn.setAttribute('tabindex', isMatch ? '0' : '-1');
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
            aria-pressed="${isActive ? 'true' : 'false'}"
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
            const on = c.getAttribute('data-select-kat') === katId;
            c.classList.toggle('active', on);
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
          });

          selectSubKategori(katId);
        });
      });
    });

    // Set state awal tab default (PPK)
    switchKelompokTab(AppState.activeKelompokTab);
  }

  function selectSubKategori(idKat) {
    const kat = AppState.kategoriList.find((k) => k.id_kategori === idKat);
    if (!kat) return;

    document.getElementById('genSelectedKategoriId').value = kat.id_kategori;
    document.getElementById('genSelectedSubjenisLabel').textContent = kat.sub_jenis;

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

    updateLocalLivePreview();
    fetchLogsAndDashboard();
    fetchCounters(currentFormYear(), true);
  }

  function handleLogout(skipRemote) {
    if (skipRemote !== true && AppState.sessionTim && AppState.sessionTim.token) {
      apiPost({ action: 'logout' }).catch(() => {});
    }
    AppState.sessionTim = null;
    AppState.counters = {};
    AppState.lastTanggal = {};
    AppState.requestId = null;
    AppState.requestSig = null;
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
          <td colspan="7" class="p-0">
            <div class="skeleton-rows" aria-label="Memuat data"><span></span><span></span><span></span><span></span></div>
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
  /**
   * Tanggal lokal (WIB/zona perangkat) format YYYY-MM-DD.
   * toISOString() memakai UTC sehingga pukul 00.00-06.59 WIB terbaca "kemarin".
   */
  function todayLocalISO() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }

  function currentFormYear() {
    const tgl = document.getElementById('genTanggalInput').value || todayLocalISO();
    return tgl.substring(0, 4);
  }

  /** Ambil indeks terakhir per kategori untuk satu tahun (cache per tahun; force = muat ulang). */
  async function fetchCounters(tahun, force) {
    if (!AppState.sessionTim) return;
    const y = String(tahun);
    if (!force && AppState.counters[y]) return;
    try {
      const res = await apiGet('getCounters', { tahun: y });
      AppState.counters[y] = (res.data && res.data.counters) || {};
      AppState.lastTanggal[y] = (res.data && res.data.last_tanggal) || {};
      updateLocalLivePreview();
    } catch (err) {
      console.warn('Gagal memuat counter:', err.message);
    }
  }

  const FORMAT_TOKEN_INFO = {
    NO4: 'nomor urut 4 digit',
    NO3: 'nomor urut 3 digit',
    SISIPAN: 'akhiran sisipan backdate (.A, .B, ...)',
    UNIT: 'kode unit tim',
    GABFAS: 'kode klasifikasi arsip',
    BLN2: 'bulan surat 2 digit',
    TAHUN: 'tahun surat'
  };

  const BULAN_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function formatTanggalID(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return String(iso || '');
    return `${Number(m[3])} ${BULAN_ID[Number(m[2]) - 1]} ${m[1]}`;
  }

  /** Ambil nilai form yang memengaruhi format nomor. */
  function readFormatState() {
    const idKat = document.getElementById('genSelectedKategoriId').value;
    const kat = AppState.kategoriList.find((k) => k.id_kategori === idKat);
    if (!kat) return null;

    const tglVal = document.getElementById('genTanggalInput').value || todayLocalISO();
    const gabfasInput = (document.getElementById('genGabfasInput').value || '').trim().toUpperCase();
    const mode = document.getElementById('genModeBackdateSelect').value || 'AUTO';
    const nomorInduk = Number(document.getElementById('genNomorIndukInput').value || 0);

    const tahunForm = tglVal.substring(0, 4) || SIMANSUR_CONFIG.DEFAULT_YEAR;
    const counterMap = AppState.counters[tahunForm];
    const tglMap = AppState.lastTanggal[tahunForm] || {};
    const lastIndex = counterMap && Object.prototype.hasOwnProperty.call(counterMap, kat.id_kategori)
      ? Number(counterMap[kat.id_kategori]) : undefined;
    const lastTanggal = tglMap[kat.id_kategori] || '';
    const isBackdate = !!lastTanggal && tglVal < lastTanggal;

    const resolveKey = `${kat.id_kategori}|${tglVal}|${lastIndex}|${lastTanggal}`;
    const resolve = (mode === 'AUTO' && isBackdate && AppState.autoResolve && AppState.autoResolve.key === resolveKey)
      ? AppState.autoResolve : null;

    return {
      kat,
      tglVal,
      lastIndex,
      lastTanggal,
      isBackdate,
      resolve,
      resolveKey,
      tahun: tahunForm,
      bln2: tglVal.substring(5, 7) || '01',
      gabfas: gabfasInput,
      mode,
      nomorInduk,
      unit: AppState.sessionTim ? AppState.sessionTim.kode_unit : ''
    };
  }

  /**
   * Mode penomoran yang benar-benar berlaku:
   *  - AUTO + tanggal mundur -> hasil pencarian server (sisipan di nomor terdekat), pending selama menunggu
   *  - SISIPAN manual -> sesuai isian nomor induk
   *  - selain itu -> nomor baru
   */
  function effectiveNumbering(st) {
    if (st.mode === 'SISIPAN') {
      return { mode: 'SISIPAN', induk: st.nomorInduk, suffix: '', manual: true };
    }
    if (st.mode === 'AUTO' && st.isBackdate) {
      if (!st.resolve) return { mode: 'NORMAL', induk: 0, suffix: '', pending: true };
      if (st.resolve.error) return { mode: 'NORMAL', induk: 0, suffix: '', failed: true };
      const d = st.resolve.data || {};
      if (d.mode_efektif === 'SISIPAN' && d.nomor_induk > 0) {
        return { mode: 'SISIPAN', induk: d.nomor_induk, suffix: d.kode_sisipan || '', tanggalInduk: d.tanggal_induk, auto: true };
      }
      return { mode: 'NORMAL', induk: 0, suffix: '', note: d.catatan || '' };
    }
    return { mode: 'NORMAL', induk: 0, suffix: '' };
  }

  /**
   * Pecah pola menjadi segmen. type:
   *  - static : teks tetap (B-, 3316-, /)
   *  - live   : nilai dari isian form / data server (tahun, bulan, gabfas terpilih, unit, nomor)
   *  - sample : contoh saja (gabfas belum dipilih, huruf sisipan manual, nomor belum termuat)
   */
  function buildNomorSegments(st) {
    const eff = effectiveNumbering(st);
    const parts = String(st.kat.pola_format || '').split(/(\{[A-Z0-9]+\})/g).filter((x) => x !== '');
    const isSisipan = eff.mode === 'SISIPAN';
    const lastKnown = Number.isFinite(st.lastIndex);
    const urut = isSisipan
      ? (eff.induk > 0 ? eff.induk : 1)
      : (lastKnown ? st.lastIndex + 1 : 1);
    const urutLive = !eff.pending && (isSisipan ? eff.induk > 0 : lastKnown);

    return parts.map((part) => {
      const m = part.match(/^\{([A-Z0-9]+)\}$/);
      if (!m) return { text: part, type: 'static' };
      switch (m[1]) {
        case 'NO4': return { text: String(urut).padStart(4, '0'), type: urutLive ? 'live' : 'sample', token: m[1] };
        case 'NO3': return { text: String(urut).padStart(3, '0'), type: urutLive ? 'live' : 'sample', token: m[1] };
        case 'SISIPAN':
          if (!isSisipan) return { text: '', type: 'static', token: m[1] };
          return eff.suffix
            ? { text: '.' + eff.suffix, type: 'live', token: m[1] }
            : { text: '.A', type: 'sample', token: m[1] };
        case 'UNIT': return st.unit ? { text: st.unit, type: 'live', token: m[1] } : { text: '33160', type: 'sample', token: m[1] };
        case 'GABFAS': return st.gabfas ? { text: st.gabfas, type: 'live', token: m[1] } : { text: 'VS.300', type: 'sample', token: m[1] };
        case 'BLN2': return { text: st.bln2, type: 'live', token: m[1] };
        case 'TAHUN': return { text: st.tahun, type: 'live', token: m[1] };
        default: return { text: part, type: 'static', token: m[1] };
      }
    });
  }

  function segmentsToHtml(segments) {
    return segments.map((seg) => {
      const t = escapeHtml(seg.text);
      if (seg.type === 'live') return `<span class="nomor-seg live">${t}</span>`;
      if (seg.type === 'sample') return `<span class="nomor-seg sample" title="Contoh — nilai pasti ditentukan server">${t}</span>`;
      return t;
    }).join('');
  }

  function segmentsToText(segments) {
    return segments.map((seg) => seg.text).join('');
  }

  function polaToHtml(pola) {
    return String(pola || '').split(/(\{[A-Z0-9]+\})/g).filter((x) => x !== '').map((part) => (
      /^\{[A-Z0-9]+\}$/.test(part)
        ? `<span class="nomor-token">${escapeHtml(part)}</span>`
        : escapeHtml(part)
    )).join('');
  }

  function getFormatView() {
    return localStorage.getItem(SIMANSUR_CONFIG.STORAGE_KEYS.FORMAT_VIEW) === 'POLA' ? 'POLA' : 'CONTOH';
  }

  function setFormatView(view) {
    localStorage.setItem(SIMANSUR_CONFIG.STORAGE_KEYS.FORMAT_VIEW, view === 'POLA' ? 'POLA' : 'CONTOH');
    const st = readFormatState();
    if (st) renderFormatView(st);
  }

  /** Kartu preview: tampil Contoh (estimasi nomor) atau Pola (placeholder). */
  function renderFormatView(st) {
    const view = getFormatView();
    const nomorEl = document.getElementById('livePreviewNomor');
    const polaEl = document.getElementById('livePreviewPola');
    const legendEl = document.getElementById('genPolaLegend');

    document.querySelectorAll('[data-format-view]').forEach((btn) => {
      const active = btn.getAttribute('data-format-view') === view;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (view === 'POLA') {
      nomorEl.classList.add('d-none');
      polaEl.classList.remove('d-none');
      polaEl.innerHTML = polaToHtml(st.kat.pola_format);
      const used = [...new Set((String(st.kat.pola_format).match(/\{([A-Z0-9]+)\}/g) || []).map((t) => t.slice(1, -1)))];
      legendEl.innerHTML = used
        .map((t) => `<span class="nomor-token">{${escapeHtml(t)}}</span> ${escapeHtml(FORMAT_TOKEN_INFO[t] || '')}`)
        .join(' &nbsp;·&nbsp; ');
    } else {
      polaEl.classList.add('d-none');
      nomorEl.classList.remove('d-none');
      legendEl.innerHTML = '<span class="nomor-legend-dot live"></span>terisi &nbsp; <span class="nomor-legend-dot sample"></span>contoh';
    }
  }

  /** Pemberitahuan di bawah tanggal: kapan nomor akan disisipkan (tanggal mundur). */
  function renderBackdateNotice(st) {
    const el = document.getElementById('backdateNotice');
    if (!el) return;
    const eff = effectiveNumbering(st);
    const ubah = ' <button type="button" class="btn btn-link btn-sm p-0 align-baseline" data-open-advanced>Ubah</button>';
    let html = '';

    if (st.mode === 'AUTO' && st.isBackdate) {
      const lastTxt = formatTanggalID(st.lastTanggal);
      if (eff.pending) {
        html = `<i class="bi bi-hourglass-split me-1"></i>Tanggal lebih awal dari surat terakhir (${escapeHtml(lastTxt)}). Mencari nomor terdekat…`;
      } else if (eff.failed) {
        html = '<i class="bi bi-exclamation-triangle me-1"></i>Tanggal lebih awal dari surat terakhir, tetapi nomor terdekat belum bisa dicari. Server akan menentukannya saat nomor diambil.';
      } else if (eff.mode === 'SISIPAN') {
        const induk = String(eff.induk).padStart(st.kat.digit_urut || 4, '0');
        html = `<i class="bi bi-signpost-split me-1"></i>Tanggal lebih awal dari surat terakhir (${escapeHtml(lastTxt)}). `
          + `Nomor disisipkan setelah <strong>${escapeHtml(induk)}</strong> (${escapeHtml(formatTanggalID(eff.tanggalInduk))}), akhirannya <strong>.${escapeHtml(eff.suffix)}</strong>.${ubah}`;
      } else {
        html = `<i class="bi bi-info-circle me-1"></i>${escapeHtml(eff.note || 'Belum ada nomor bertanggal sebelum ini, jadi memakai nomor baru (ditandai backdate).')}${ubah}`;
      }
    } else if (st.mode === 'NORMAL' && st.isBackdate) {
      html = `<i class="bi bi-info-circle me-1"></i>Tanggal lebih awal dari surat terakhir; nomor baru akan ditandai backdate.${ubah}`;
    }

    el.innerHTML = html;
    el.classList.toggle('d-none', !html);
  }

  /** Cari nomor terdekat di server bila AUTO + tanggal mundur (ditunda sebentar agar tidak berondong saat mengetik tanggal). */
  let autoResolveTimer = null;
  function scheduleAutoResolve(st) {
    if (!(st.mode === 'AUTO' && st.isBackdate) || st.resolve) return;
    if (AppState.resolveInFlight === st.resolveKey || !AppState.sessionTim) return;

    clearTimeout(autoResolveTimer);
    autoResolveTimer = setTimeout(async () => {
      const key = st.resolveKey;
      AppState.resolveInFlight = key;
      try {
        const res = await apiGet('previewNomor', {
          id_kategori: st.kat.id_kategori,
          tanggal_surat: st.tglVal,
          kode_gabfas: st.gabfas || 'VS.300',
          mode_backdate: 'AUTO'
        });
        AppState.autoResolve = { key, data: res.data };
      } catch (err) {
        AppState.autoResolve = { key, error: true };
      } finally {
        AppState.resolveInFlight = null;
        updateLocalLivePreview();
      }
    }, 250);
  }

  function updateLocalLivePreview() {
    const st = readFormatState();
    if (!st) return;

    const segments = buildNomorSegments(st);
    document.getElementById('livePreviewNomor').innerHTML = segmentsToHtml(segments);

    const eff = effectiveNumbering(st);
    const metaEl = document.getElementById('livePreviewMeta');
    const indukInput = document.getElementById('genNomorIndukInput');
    const lastKnown = Number.isFinite(st.lastIndex);
    if (indukInput) {
      if (lastKnown && st.lastIndex > 0) indukInput.setAttribute('max', String(st.lastIndex));
      else indukInput.removeAttribute('max');
    }

    if (st.mode === 'SISIPAN') {
      if (lastKnown && st.lastIndex === 0) {
        metaEl.textContent = `Belum ada nomor ${st.kat.sub_jenis} pada tahun ${st.tahun}, jadi belum ada yang bisa disisipi.`;
      } else if (lastKnown && st.nomorInduk > st.lastIndex) {
        metaEl.textContent = `Nomor induk ${st.nomorInduk} melebihi nomor terakhir (${st.lastIndex}). Pilih 1 s.d. ${st.lastIndex}.`;
      } else if (st.nomorInduk > 0) {
        metaEl.textContent = 'Huruf sisipan (.A/.B/dst) ditentukan server; tekan ikon segarkan untuk melihatnya.';
      } else {
        metaEl.textContent = 'Isi nomor induk yang disisipi.';
      }
    } else if (eff.mode === 'SISIPAN') {
      metaEl.textContent = 'Huruf sisipan bisa bergeser bila ada sisipan lain yang terbit lebih dulu.';
    } else if (lastKnown) {
      metaEl.textContent = 'Estimasi; bisa bergeser bila tim lain mengambil nomor lebih dulu.';
    } else {
      metaEl.textContent = 'Memuat nomor terakhir dari server…';
    }

    renderFormatView(st);
    renderBackdateNotice(st);
    scheduleAutoResolve(st);
  }

  async function handleCheckServerPreview() {
    const btn = document.getElementById('btnPreviewServer');
    const idKat = document.getElementById('genSelectedKategoriId').value;
    const tglVal = document.getElementById('genTanggalInput').value;
    const gabfasVal = document.getElementById('genGabfasInput').value.trim().toUpperCase() || 'VS.300';
    const modeBackdate = document.getElementById('genModeBackdateSelect').value;
    const nomorInduk = document.getElementById('genNomorIndukInput').value || 0;
    const kodeTim = AppState.sessionTim ? AppState.sessionTim.kode_tim : 'TIM-00';

    setButtonLoading(btn, true, '');
    try {
      const res = await apiGet('previewNomor', {
        id_kategori: idKat,
        kode_tim: kodeTim,
        tanggal_surat: tglVal,
        kode_gabfas: gabfasVal,
        mode_backdate: modeBackdate,
        nomor_induk_sisipan: nomorInduk
      });

      await fetchCounters(res.data.tahun, true);
      document.getElementById('livePreviewNomor').innerHTML = `<span class="nomor-seg live">${escapeHtml(res.data.preview_nomor)}</span>`;
      document.getElementById('livePreviewMeta').innerHTML =
        `<span class="text-warning fw-semibold"><i class="bi bi-check2-circle me-1"></i>Dari server: urutan ke-${res.data.nomor_urut_angka}${res.data.kode_sisipan ? ' (sisipan .' + res.data.kode_sisipan + ')' : ''}, tahun ${res.data.tahun}.</span>`;
    } catch (err) {
      Swal.fire('Gagal Cek Preview', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-arrow-repeat"></i>');
    }
  }

  function newRequestId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  /** Id sama dipakai ulang selama isi permintaan identik (klik ganda / ulang setelah timeout). */
  function getRequestIdFor(signatureObj) {
    const sig = JSON.stringify(signatureObj);
    if (AppState.requestSig !== sig || !AppState.requestId) {
      AppState.requestSig = sig;
      AppState.requestId = newRequestId();
    }
    return AppState.requestId;
  }

  /** Baris nama penerima batch + nama yang muncul lebih dari sekali (tanpa beda huruf besar/kecil). */
  function analyzeBatchLines() {
    const raw = document.getElementById('genPenerimaBatchTextarea').value.split('\n');
    const lines = raw.map((l) => l.trim()).filter((l) => l.length > 0);
    const seen = {};
    const firstSpelling = {};
    const dups = [];
    lines.forEach((l) => {
      const key = l.replace(/\s+/g, ' ').toLowerCase();
      if (!firstSpelling[key]) firstSpelling[key] = l;
      seen[key] = (seen[key] || 0) + 1;
      if (seen[key] === 2) dups.push(firstSpelling[key]);
    });
    return { lines, dups };
  }

  function updateBatchInfo() {
    const { lines, dups } = analyzeBatchLines();
    const max = SIMANSUR_CONFIG.MAX_BATCH;
    const badge = document.getElementById('batchCountBadge');
    badge.textContent = `${lines.length} baris`;
    badge.className = 'badge ' + (lines.length > max ? 'bg-danger' : 'bg-primary');

    const warn = document.getElementById('batchDupWarning');
    const msgs = [];
    if (lines.length > max) msgs.push(`Melebihi batas ${max} baris per penerbitan.`);
    if (dups.length > 0) {
      const sample = dups.slice(0, 3).join(', ') + (dups.length > 3 ? `, +${dups.length - 3} lainnya` : '');
      msgs.push(`${dups.length} nama muncul lebih dari sekali: ${sample}.`);
    }
    warn.textContent = msgs.join(' ');
    warn.classList.toggle('d-none', msgs.length === 0);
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
      if (daftarPenerima.length > SIMANSUR_CONFIG.MAX_BATCH) {
        Swal.fire('Terlalu Banyak', `Maksimal ${SIMANSUR_CONFIG.MAX_BATCH} nomor per penerbitan. Pecah daftar menjadi beberapa kali.`, 'warning');
        return;
      }
    } else {
      const singleVal = document.getElementById('genPenerimaSingleInput').value.trim();
      daftarPenerima = singleVal ? [singleVal] : [''];
    }

    if (kat && kat.butuh_gabfas && !kodeGabfas) {
      Swal.fire('Kode Klasifikasi Wajib', `Sub-jenis ${kat.sub_jenis} wajib memilih Kode Klasifikasi Arsip (Gabfas).`, 'warning');
      return;
    }

    if (modeBackdate === 'SISIPAN' && nomorIndukSisipan <= 0) {
      Swal.fire('Nomor Induk Wajib', 'Masukkan nomor induk yang akan disisipi (Opsi lanjutan).', 'warning');
      return;
    }

    const stCheck = readFormatState();
    if (modeBackdate === 'SISIPAN' && stCheck && Number.isFinite(stCheck.lastIndex) && nomorIndukSisipan > stCheck.lastIndex) {
      Swal.fire('Nomor Induk Tidak Valid', `Nomor terakhir yang terbit baru ${stCheck.lastIndex}. Pilih nomor induk 1 s.d. ${stCheck.lastIndex}.`, 'warning');
      return;
    }

    const batchInfo = modeCount === 'BATCH' ? analyzeBatchLines() : { dups: [] };
    const dupHtml = batchInfo.dups.length > 0
      ? `<div class="mt-2 text-warning-emphasis"><strong>Perhatian:</strong> ${batchInfo.dups.length} nama muncul lebih dari sekali (${escapeHtml(batchInfo.dups.slice(0, 3).join(', '))}${batchInfo.dups.length > 3 ? ', ...' : ''}). Pastikan memang disengaja.</div>`
      : '';

    const stConfirm = readFormatState();
    const previewConfirm = stConfirm ? segmentsToText(buildNomorSegments(stConfirm)) : '';

    // Konfirmasi hanya untuk kasus yang tidak biasa: banyak nomor, sisipan, atau tanggal mundur.
    const effConfirm = stConfirm ? effectiveNumbering(stConfirm) : { mode: 'NORMAL' };
    const perluKonfirmasi = daftarPenerima.length > 1
      || modeBackdate === 'SISIPAN'
      || effConfirm.mode === 'SISIPAN'
      || (stConfirm && stConfirm.isBackdate);

    const confirmRes = perluKonfirmasi ? await Swal.fire({
      title: `Ambil ${daftarPenerima.length} Nomor Surat?`,
      html: `
        <div class="text-start small">
          <div><strong>Tim Pengambil:</strong> ${escapeHtml(AppState.sessionTim.kode_tim)} - ${escapeHtml(AppState.sessionTim.nama_tim)}</div>
          <div><strong>Kategori:</strong> [${escapeHtml(kat ? kat.kelompok : '')}] ${escapeHtml(kat ? kat.sub_jenis : idKategori)}</div>
          <div><strong>Tanggal Surat:</strong> ${escapeHtml(tanggalSurat)}</div>
          ${effConfirm.mode === 'SISIPAN' ? `<div><strong>Disisipkan setelah nomor:</strong> ${escapeHtml(String(effConfirm.induk || nomorIndukSisipan))}</div>` : ''}
          <div><strong>Perihal:</strong> ${escapeHtml(perihal)}</div>
          ${previewConfirm ? `<div class="mt-2"><strong>Contoh nomor:</strong> <code>${escapeHtml(previewConfirm)}</code></div>` : ''}
          ${dupHtml}
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#1d5d9b',
      confirmButtonText: 'Ya, ambil nomor',
      cancelButtonText: 'Batal'
    }) : { isConfirmed: true };

    if (!confirmRes.isConfirmed) return;

    const btn = document.getElementById('btnSubmitGenerate');
    setButtonLoading(btn, true, 'Mengambil nomor…');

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
        daftar_penerima: daftarPenerima,
        request_id: getRequestIdFor({
          idKategori, tanggalSurat, modeBackdate, nomorIndukSisipan, kodeGabfas, perihal, keterangan, daftarPenerima
        })
      });
      AppState.requestId = null;
      AppState.requestSig = null;

      AppState.lastGeneratedList = res.data || [];
      renderGeneratedResults(AppState.lastGeneratedList);

      document.getElementById('genPenerimaSingleInput').value = '';
      document.getElementById('genPenerimaBatchTextarea').value = '';
      updateBatchInfo();

      await fetchLogsAndDashboard();
      await fetchCounters(tanggalSurat.substring(0, 4), true);

      const resultCard = document.getElementById('generatedResultCard');
      if (resultCard && typeof resultCard.scrollIntoView === 'function') {
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: res.message,
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true
      });
    } catch (err) {
      Swal.fire('Gagal Mengambil Nomor', err.message, 'error');
    } finally {
      setButtonLoading(btn, false, '<i class="bi bi-lock-fill me-1"></i> Ambil Nomor');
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
          data-nomor="${escapeAttr(item.nomor_surat_lengkap)}" title="Salin Nomor"
                aria-label="Salin nomor ${escapeAttr(item.nomor_surat_lengkap)}">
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
          <td colspan="7" class="text-center py-5 text-muted">
            <i class="bi bi-inbox fs-2 d-block mb-2 opacity-50"></i>
            Tidak ada surat yang sesuai filter.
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
            <i class="bi bi-file-earmark-check-fill me-1"></i>Terarsip
          </a>
        `;
      } else {
        statusHtml = '<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">Belum Arsip</span>';
      }

      const uploadBtnHtml = !isVoid
        ? `<button type="button" class="btn btn-ghost btn-sm btn-open-upload"
             data-id="${escapeAttr(item.id_transaksi)}"
             data-nomor="${escapeAttr(item.nomor_surat_lengkap)}"
             title="${item.status_arsip === 'TERARSIP' ? 'Ganti File Arsip' : 'Upload Arsip Digital'}"
             aria-label="${item.status_arsip === 'TERARSIP' ? 'Ganti file arsip' : 'Upload arsip digital'} untuk nomor ${escapeAttr(item.nomor_surat_lengkap)}">
             <i class="bi bi-cloud-upload"></i>
           </button>`
        : '';

      const editVoidBtnHtml = (!isVoid && isOwner)
        ? `<button type="button" class="btn btn-ghost btn-sm btn-open-edit"
             data-id="${escapeAttr(item.id_transaksi)}"
             title="Edit Metadata / Batalkan Nomor"
             aria-label="Edit atau batalkan nomor ${escapeAttr(item.nomor_surat_lengkap)}">
             <i class="bi bi-pencil-square"></i>
           </button>`
        : '';

      return `
        <tr class="${isVoid ? 'row-void' : ''}">
          <td class="text-muted" data-label="No">${rowNum}</td>
          <td data-label="Nomor Surat">
            <div class="d-flex align-items-center gap-1">
              <span class="font-monospace fw-bold text-primary nomor-surat-text">${escapeHtml(item.nomor_surat_lengkap)}</span>
              <button type="button" class="btn btn-link btn-sm p-0 text-secondary btn-copy-row-nomor"
                data-nomor="${escapeAttr(item.nomor_surat_lengkap)}" title="Salin Nomor"
                aria-label="Salin nomor ${escapeAttr(item.nomor_surat_lengkap)}">
                <i class="bi bi-clipboard"></i>
              </button>
            </div>
            <div>${backdateBadge}</div>
          </td>
          <td class="text-nowrap" data-label="Tanggal">${escapeHtml(item.tanggal_surat)}</td>
          <td data-label="Kategori / Tim">
            <div class="fw-semibold text-dark">${escapeHtml(item.sub_jenis)}</div>
            <div class="extra-small text-muted">${escapeHtml(item.nama_tim)}${item.kode_gabfas && item.kode_gabfas !== '-' ? ' · <span class="font-monospace">' + escapeHtml(item.kode_gabfas) + '</span>' : ''}</div>
          </td>
          <td data-label="Perihal">
            <div class="fw-medium text-dark">${escapeHtml(item.perihal)}</div>
            ${item.penerima_mitra ? `<div class="extra-small text-primary"><i class="bi bi-person-badge me-1"></i>${escapeHtml(item.penerima_mitra)}</div>` : ''}
            ${item.keterangan ? `<div class="extra-small text-muted fst-italic">${escapeHtml(item.keterangan)}</div>` : ''}
          </td>
          <td data-label="Arsip">${statusHtml}</td>
          <td class="text-end text-nowrap" data-label="Aksi">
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

    // Navigasi keyboard tablist (panah kiri/kanan, Home, End)
    const tabBtns = Array.from(document.querySelectorAll('.segmented-tab-btn'));
    tabBtns.forEach((tabBtn, idx) => {
      tabBtn.addEventListener('keydown', (ev) => {
        let target = -1;
        if (ev.key === 'ArrowRight') target = (idx + 1) % tabBtns.length;
        else if (ev.key === 'ArrowLeft') target = (idx - 1 + tabBtns.length) % tabBtns.length;
        else if (ev.key === 'Home') target = 0;
        else if (ev.key === 'End') target = tabBtns.length - 1;
        if (target === -1) return;
        ev.preventDefault();
        tabBtns[target].focus();
        switchKelompokTab(tabBtns[target].getAttribute('data-kelompok-tab'));
      });
    });

    // Topbar Filter Tahun & Tombol Sinkronkan
    document.getElementById('globalYearSelect').addEventListener('change', (e) => {
      localStorage.setItem(SIMANSUR_CONFIG.STORAGE_KEYS.YEAR_FILTER, e.target.value);
      fetchLogsAndDashboard();
    });
    document.getElementById('refreshDataBtn').addEventListener('click', async () => {
      await loadMasterData(true);
      await fetchLogsAndDashboard();
      await fetchCounters(currentFormYear(), true);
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
    document.getElementById('genTanggalInput').addEventListener('change', () => {
      updateLocalLivePreview();
      fetchCounters(currentFormYear(), false);
    });
    document.getElementById('genNomorIndukInput').addEventListener('input', updateLocalLivePreview);

    document.getElementById('genGabfasInput').addEventListener('input', (e) => {
      const code = e.target.value.trim().toUpperCase();
      const found = AppState.kamusList.find((k) => k.kode_gabfas.toUpperCase() === code);
      const labelEl = document.getElementById('genGabfasLabel');
      if (found) {
        labelEl.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i><strong>${escapeHtml(found.kode_gabfas)}</strong> — ${escapeHtml(found.keterangan_fas)}`;
      } else {
        labelEl.textContent = code ? 'Kode belum dikenali di kamus. Periksa penulisan atau pilih dari kamus.' : '';
      }
      updateLocalLivePreview();
    });

    document.getElementById('genModeBackdateSelect').addEventListener('change', (e) => {
      const isSisipan = e.target.value === 'SISIPAN';
      document.getElementById('sisipanIndukWrapper').classList.toggle('d-none', !isSisipan);
      updateLocalLivePreview();
    });

    function setAdvancedOpen(open) {
      const btn = document.getElementById('btnToggleAdvanced');
      const panel = document.getElementById('advancedOptions');
      panel.classList.toggle('d-none', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('i').className = open ? 'bi bi-chevron-down me-1' : 'bi bi-chevron-right me-1';
    }
    document.getElementById('btnToggleAdvanced').addEventListener('click', () => {
      setAdvancedOpen(document.getElementById('advancedOptions').classList.contains('d-none'));
    });
    document.getElementById('backdateNotice').addEventListener('click', (ev) => {
      if (!ev.target.closest('[data-open-advanced]')) return;
      setAdvancedOpen(true);
      document.getElementById('genModeBackdateSelect').focus();
    });

    document.querySelectorAll('input[name="modeGenerateCount"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const isBatch = e.target.value === 'BATCH';
        document.getElementById('singlePenerimaWrapper').classList.toggle('d-none', isBatch);
        document.getElementById('batchPenerimaWrapper').classList.toggle('d-none', !isBatch);
      });
    });

    document.getElementById('genPenerimaBatchTextarea').addEventListener('input', updateBatchInfo);

    document.querySelectorAll('[data-format-view]').forEach((btn) => {
      btn.addEventListener('click', () => setFormatView(btn.getAttribute('data-format-view')));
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
