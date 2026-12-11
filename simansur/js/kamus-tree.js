/**
 * ============================================================================
 * SIMANSUR 3316 - MODUL TREE VIEW KAMUS KLASIFIKASI ARSIP (GABFAS)
 * Mendukung Collapsible/Expandable Hierarki 3 Level & Live Search
 * ============================================================================
 */

class KamusTreeManager {
  constructor() {
    this.kamusList = [];
    this.onSelectCodeCallback = null;
  }

  setData(kamusList) {
    this.kamusList = Array.isArray(kamusList) ? kamusList : [];
  }

  setSelectCallback(fn) {
    this.onSelectCodeCallback = fn;
  }

  /**
   * Membangun struktur pohon:
   * Level 1: kategori_utama (Fasilitatif / Substantif)
   * Level 2: rumpun_kode (mis. KU - PELAKSANA ANGGARAN)
   * Level 3: item kode_gabfas + keterangan_fas
   */
  buildHierarchy(keyword = '') {
    const q = String(keyword || '').trim().toLowerCase();
    const tree = {};

    for (let i = 0; i < this.kamusList.length; i++) {
      const item = this.kamusList[i];
      const kat = item.kategori_utama || 'Fasilitatif';
      const rumpun = item.rumpun_kode || 'LAINNYA';
      const kode = item.kode_gabfas || '';
      const ket = item.keterangan_fas || '';

      if (q) {
        const match =
          kode.toLowerCase().includes(q) ||
          ket.toLowerCase().includes(q) ||
          rumpun.toLowerCase().includes(q) ||
          kat.toLowerCase().includes(q);
        if (!match) continue;
      }

      if (!tree[kat]) {
        tree[kat] = {
          name: kat,
          totalItems: 0,
          rumpunMap: {}
        };
      }
      if (!tree[kat].rumpunMap[rumpun]) {
        tree[kat].rumpunMap[rumpun] = {
          name: rumpun,
          items: []
        };
      }

      tree[kat].rumpunMap[rumpun].items.push(item);
      tree[kat].totalItems += 1;
    }

    return tree;
  }

  /**
   * Merender Tree View ke dalam elemen kontainer target
   * @param {HTMLElement} containerEl
   * @param {Object} options { keyword, mode: 'PAGE' | 'MODAL', forceExpand: boolean | null }
   */
  render(containerEl, options = {}) {
    if (!containerEl) return;

    const keyword = String(options.keyword || '').trim();
    const mode = options.mode || 'PAGE';
    const forceExpand = options.forceExpand !== undefined ? options.forceExpand : null;
    const isSearching = keyword.length > 0;

    const hierarchy = this.buildHierarchy(keyword);
    const rootKeys = Object.keys(hierarchy);

    if (rootKeys.length === 0) {
      containerEl.innerHTML = `
        <div class="text-center py-5 text-muted">
          <i class="bi bi-search fs-2 d-block mb-2 opacity-50"></i>
          <div class="fw-semibold">Kode klasifikasi tidak ditemukan</div>
          <div class="extra-small">Coba kata kunci lain seperti <code>VS.300</code>, <code>Honor</code>, atau <code>Pengadaan</code>.</div>
        </div>
      `;
      return;
    }

    // Urutkan Fasilitatif lebih dulu lalu Substantif
    rootKeys.sort((a, b) => a.localeCompare(b));

    let html = '';

    rootKeys.forEach((rootName, rIdx) => {
      const rootNode = hierarchy[rootName];
      const rumpunKeys = Object.keys(rootNode.rumpunMap);
      const rootCollapseId = `treeRoot_${mode}_${rIdx}`;
      const isRootOpen = forceExpand !== null ? forceExpand : true;

      const rootIcon = rootName === 'Substantif'
        ? '<i class="bi bi-bar-chart-steps text-success me-2"></i>'
        : '<i class="bi bi-folder-fill text-warning me-2"></i>';

      html += `
        <div class="tree-node-root">
          <div class="tree-root-header" data-tree-toggle="${rootCollapseId}">
            <div class="d-flex align-items-center">
              <i class="bi bi-chevron-right tree-chevron me-2 ${isRootOpen ? 'rotated' : ''}"></i>
              ${rootIcon}
              <span>${this.escapeHtml(rootName.toUpperCase())}</span>
            </div>
            <span class="badge bg-primary-subtle text-primary rounded-pill">
              ${rumpunKeys.length} Rumpun • ${rootNode.totalItems} Kode
            </span>
          </div>
          <div id="${rootCollapseId}" class="${isRootOpen ? '' : 'd-none'}">
      `;

      rumpunKeys.forEach((rumpunName, mIdx) => {
        const rumpunNode = rootNode.rumpunMap[rumpunName];
        const rumpunCollapseId = `treeRumpun_${mode}_${rIdx}_${mIdx}`;
        const isRumpunOpen = forceExpand !== null ? forceExpand : isSearching;

        html += `
          <div class="tree-rumpun-group">
            <div class="tree-rumpun-header" data-tree-toggle="${rumpunCollapseId}">
              <div class="d-flex align-items-center">
                <i class="bi bi-chevron-right tree-chevron me-2 text-muted ${isRumpunOpen ? 'rotated' : ''}"></i>
                <i class="bi bi-folder2-open text-primary me-2"></i>
                <span>${this.highlightText(rumpunName, keyword)}</span>
              </div>
              <span class="badge bg-light text-secondary border">${rumpunNode.items.length}</span>
            </div>
            <div id="${rumpunCollapseId}" class="tree-leaf-list ${isRumpunOpen ? '' : 'd-none'}">
        `;

        rumpunNode.items.forEach((leaf) => {
          const belakang = String(leaf.kode_belakang || '');
          const isInduk = belakang === '0' || belakang.endsWith('00');
          const indentClass = isInduk ? 'fw-semibold' : 'ps-3';

          const actionBtnHtml = mode === 'MODAL'
            ? `<button type="button" class="btn btn-bps-primary btn-sm py-0 px-2 extra-small btn-pick-gabfas"
                 data-kode="${this.escapeAttr(leaf.kode_gabfas)}"
                 data-ket="${this.escapeAttr(leaf.keterangan_fas)}">
                 <i class="bi bi-check2 me-1"></i>Pilih
               </button>`
            : `<div class="d-flex gap-1 flex-shrink-0">
                 <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2 extra-small btn-copy-gabfas"
                   data-kode="${this.escapeAttr(leaf.kode_gabfas)}" title="Salin Kode">
                   <i class="bi bi-clipboard"></i>
                 </button>
                 <button type="button" class="btn btn-outline-primary btn-sm py-0 px-2 extra-small btn-use-gabfas"
                   data-kode="${this.escapeAttr(leaf.kode_gabfas)}"
                   data-ket="${this.escapeAttr(leaf.keterangan_fas)}" title="Gunakan di Form Nomor">
                   Gunakan <i class="bi bi-arrow-right"></i>
                 </button>
               </div>`;

          html += `
            <div class="tree-leaf-item ${indentClass}">
              <div class="d-flex align-items-start gap-2 overflow-hidden">
                <span class="tree-code-pill">${this.highlightText(leaf.kode_gabfas, keyword)}</span>
                <span class="text-dark">${this.highlightText(leaf.keterangan_fas, keyword)}</span>
              </div>
              ${actionBtnHtml}
            </div>
          `;
        });

        html += `
            </div>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    containerEl.innerHTML = html;
    this.bindContainerEvents(containerEl);
  }

  bindContainerEvents(containerEl) {
    // Toggle expand/collapse cabang pohon
    const toggleHeaders = containerEl.querySelectorAll('[data-tree-toggle]');
    toggleHeaders.forEach((header) => {
      header.addEventListener('click', () => {
        const targetId = header.getAttribute('data-tree-toggle');
        const targetBody = document.getElementById(targetId);
        const chevron = header.querySelector('.tree-chevron');
        if (targetBody) {
          targetBody.classList.toggle('d-none');
        }
        if (chevron) {
          chevron.classList.toggle('rotated');
        }
      });
    });

    // Tombol Pilih di dalam Modal Picker
    const pickBtns = containerEl.querySelectorAll('.btn-pick-gabfas');
    pickBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kode = btn.getAttribute('data-kode');
        const ket = btn.getAttribute('data-ket');
        if (typeof this.onSelectCodeCallback === 'function') {
          this.onSelectCodeCallback(kode, ket, 'MODAL');
        }
      });
    });

    // Tombol Gunakan di halaman Kamus
    const useBtns = containerEl.querySelectorAll('.btn-use-gabfas');
    useBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kode = btn.getAttribute('data-kode');
        const ket = btn.getAttribute('data-ket');
        if (typeof this.onSelectCodeCallback === 'function') {
          this.onSelectCodeCallback(kode, ket, 'PAGE');
        }
      });
    });

    // Tombol Salin Kode
    const copyBtns = containerEl.querySelectorAll('.btn-copy-gabfas');
    copyBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kode = btn.getAttribute('data-kode');
        navigator.clipboard.writeText(kode).then(() => {
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: `Kode ${kode} disalin`,
            showConfirmButton: false,
            timer: 1500
          });
        });
      });
    });
  }

  escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  escapeAttr(text) {
    return String(text || '').replace(/"/g, '&quot;');
  }

  highlightText(text, keyword) {
    const safeText = this.escapeHtml(text);
    if (!keyword) return safeText;
    const escapedKw = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedKw})`, 'gi');
    return safeText.replace(regex, '<mark class="bg-warning-subtle text-dark px-1 rounded">$1</mark>');
  }
}