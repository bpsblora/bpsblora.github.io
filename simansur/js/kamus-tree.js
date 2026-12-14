/**
 * ============================================================================
 * SIMANSUR 3316 - MODUL TREE VIEW KAMUS KLASIFIKASI ARSIP (MULTI-LEVEL)
 * Hierarki:
 *   Level 1: Fasilitatif / Substantif
 *   Level 2: Rumpun (mis. KU - PELAKSANA ANGGARAN)
 *   Level 3: Seri Ratusan (mis. KU.000, KU.100, KU.200) -> Collapsible/Expandable
 *   Level 4: Sub-Seri Puluhan / Induk Titik (mis. KU.140, KP.630) -> Collapsible jika punya anak
 *   Level 5: Rincian Leaf (mis. KU.010, KU.110, KU.141, KP.630.a)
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
   * Mengekstrak bagian numerik dari kode_belakang (mis. "140" -> 140, "521.a" -> 521, "0" -> 0)
   */
  parseCodeParts(item) {
    const rawBack = String(item.kode_belakang || '').trim();
    const dotSplit = rawBack.split('.');
    const numStr = dotSplit[0].replace(/[^0-9]/g, '');
    const baseNum = numStr.length > 0 ? parseInt(numStr, 10) : 0;
    const hasLetterSuffix = dotSplit.length > 1;
    const hundredGroup = Math.floor(baseNum / 100) * 100;
    const isHundredHeader = !hasLetterSuffix && (baseNum % 100 === 0);
    const tenGroup = Math.floor(baseNum / 10) * 10;
    const isTenHeader = !hasLetterSuffix && !isHundredHeader && (baseNum % 10 === 0);

    return {
      rawBack,
      baseNum,
      hasLetterSuffix,
      hundredGroup,
      isHundredHeader,
      tenGroup,
      isTenHeader
    };
  }

  /**
   * Membangun pohon hierarki 5-level yang mendukung pencarian menyeluruh
   */
  buildHierarchy(keyword = '') {
    const q = String(keyword || '').trim().toLowerCase();

    // Kelompokkan semua item per Rumpun terlebih dahulu agar struktur ratusan & puluhan tetap utuh saat difilter
    const groupedByKatRumpun = {};

    this.kamusList.forEach((item) => {
      const kat = item.kategori_utama || 'Fasilitatif';
      const rumpun = item.rumpun_kode || 'LAINNYA';
      if (!groupedByKatRumpun[kat]) groupedByKatRumpun[kat] = {};
      if (!groupedByKatRumpun[kat][rumpun]) groupedByKatRumpun[kat][rumpun] = [];
      groupedByKatRumpun[kat][rumpun].push(item);
    });

    const resultTree = {};

    Object.keys(groupedByKatRumpun).forEach((kat) => {
      Object.keys(groupedByKatRumpun[kat]).forEach((rumpun) => {
        const items = groupedByKatRumpun[kat][rumpun];
        const seriesMap = {};
        const seriesOrder = [];

        // Langkah 1: Kelompokkan ke Seri Ratusan (0, 100, 200, ..., 1000)
        items.forEach((item) => {
          const parts = this.parseCodeParts(item);
          const sKey = String(parts.hundredGroup);
          if (!seriesMap[sKey]) {
            seriesMap[sKey] = {
              hundredGroup: parts.hundredGroup,
              headerItem: null,
              allChildren: []
            };
            seriesOrder.push(sKey);
          }

          if (parts.isHundredHeader && !seriesMap[sKey].headerItem) {
            seriesMap[sKey].headerItem = item;
          } else {
            seriesMap[sKey].allChildren.push({ item, parts });
          }
        });

        // Langkah 2: Di dalam setiap Seri Ratusan, kelompokkan Sub-Seri Puluhan jika punya turunan satuan/huruf
        const validSeriesList = [];

        seriesOrder.forEach((sKey) => {
          const sNode = seriesMap[sKey];
          const headerMatch = sNode.headerItem ? this.itemMatchesQuery(sNode.headerItem, rumpun, kat, q) : false;

          // Bangun sub-grup puluhan/induk untuk anak-anak di dalam seri ratusan ini
          const subGroups = [];
          const tenMap = {};

          sNode.allChildren.forEach(({ item, parts }) => {
            // Jika merupakan kode puluhan (mis. KU.140, KP.630)
            if (parts.isTenHeader) {
              const tKey = String(parts.baseNum);
              if (!tenMap[tKey]) {
                tenMap[tKey] = {
                  headerItem: item,
                  leaves: []
                };
                subGroups.push(tenMap[tKey]);
              } else if (!tenMap[tKey].headerItem) {
                tenMap[tKey].headerItem = item;
              } else {
                tenMap[tKey].leaves.push(item);
              }
            } else {
              // Anak langsung dari ratusan (mis. KU.010, KU.110) ATAU turunan dari puluhan (mis. KU.141, KP.630.a)
              const parentTenKey = String(parts.tenGroup);
              if (tenMap[parentTenKey]) {
                tenMap[parentTenKey].leaves.push(item);
              } else {
                // Berdiri sejajar di bawah seri ratusan (mis. KU.010, KU.110)
                subGroups.push({
                  headerItem: item,
                  leaves: []
                });
              }
            }
          });

          // Filter berdasarkan query pencarian
          const filteredSubGroups = [];
          let matchedItemCount = 0;

          subGroups.forEach((sg) => {
            const sgHeaderMatch = this.itemMatchesQuery(sg.headerItem, rumpun, kat, q);
            const matchedLeaves = sg.leaves.filter((lf) =>
              !q || headerMatch || sgHeaderMatch || this.itemMatchesQuery(lf, rumpun, kat, q)
            );

            if (!q || headerMatch || sgHeaderMatch || matchedLeaves.length > 0) {
              filteredSubGroups.push({
                headerItem: sg.headerItem,
                leaves: matchedLeaves
              });
              matchedItemCount += 1 + matchedLeaves.length;
            }
          });

          if (!q || headerMatch || filteredSubGroups.length > 0) {
            if (sNode.headerItem) matchedItemCount += 1;
            validSeriesList.push({
              seriesKey: sKey,
              hundredGroup: sNode.hundredGroup,
              headerItem: sNode.headerItem,
              subGroups: filteredSubGroups,
              totalCount: matchedItemCount
            });
          }
        });

        if (validSeriesList.length > 0) {
          if (!resultTree[kat]) {
            resultTree[kat] = {
              name: kat,
              totalItems: 0,
              rumpunMap: {}
            };
          }
          const rumpunTotal = validSeriesList.reduce((acc, s) => acc + s.totalCount, 0);
          resultTree[kat].rumpunMap[rumpun] = {
            name: rumpun,
            totalItems: rumpunTotal,
            seriesList: validSeriesList
          };
          resultTree[kat].totalItems += rumpunTotal;
        }
      });
    });

    return resultTree;
  }

  itemMatchesQuery(item, rumpun, kat, q) {
    if (!q) return true;
    return (
      String(item.kode_gabfas || '').toLowerCase().includes(q) ||
      String(item.keterangan_fas || '').toLowerCase().includes(q) ||
      String(rumpun || '').toLowerCase().includes(q) ||
      String(kat || '').toLowerCase().includes(q)
    );
  }

  /**
   * Merender Tree View Multi-Level ke kontainer HTML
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
          <div class="extra-small">Coba kata kunci lain seperti <code>KU.010</code>, <code>VS.300</code>, <code>Honor</code>, atau <code>Pengadaan</code>.</div>
        </div>
      `;
      return;
    }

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
              <span class="badge bg-light text-secondary border">${rumpunNode.totalItems} kode</span>
            </div>
            <div id="${rumpunCollapseId}" class="tree-series-container ${isRumpunOpen ? '' : 'd-none'}">
        `;

        // Render Level 3: Seri Ratusan (mis. KU.000, KU.100, KU.200)
        rumpunNode.seriesList.forEach((sNode, sIdx) => {
          const seriesCollapseId = `treeSeries_${mode}_${rIdx}_${mIdx}_${sIdx}`;
          const hasChildren = sNode.subGroups.length > 0;
          const isSeriesOpen = forceExpand !== null ? forceExpand : isSearching;

          if (sNode.headerItem) {
            const hItem = sNode.headerItem;
            html += `
              <div class="tree-series-group">
                <div class="tree-series-header" ${hasChildren ? `data-tree-toggle="${seriesCollapseId}"` : ''}>
                  <div class="d-flex align-items-center gap-2 overflow-hidden">
                    ${hasChildren
                      ? `<i class="bi bi-chevron-right tree-chevron text-primary flex-shrink-0 ${isSeriesOpen ? 'rotated' : ''}"></i>`
                      : `<span class="tree-leaf-spacer"></span>`
                    }
                    <span class="tree-code-pill tree-code-series">${this.highlightText(hItem.kode_gabfas, keyword)}</span>
                    <span class="fw-semibold text-dark text-truncate">${this.highlightText(hItem.keterangan_fas, keyword)}</span>
                    ${hasChildren ? `<span class="badge bg-secondary-subtle text-secondary extra-small rounded-pill">${sNode.subGroups.length} sub</span>` : ''}
                  </div>
                  ${this.renderActionButtons(hItem, mode)}
                </div>
            `;
          } else {
            // Fallback jika sebuah seri ratusan tidak punya baris kepala .000/.100 eksplisit
            html += `
              <div class="tree-series-group">
                <div class="tree-series-header" data-tree-toggle="${seriesCollapseId}">
                  <div class="d-flex align-items-center gap-2">
                    <i class="bi bi-chevron-right tree-chevron text-primary ${isSeriesOpen ? 'rotated' : ''}"></i>
                    <span class="tree-code-pill tree-code-series">Seri ${sNode.hundredGroup}</span>
                    <span class="fw-semibold text-muted small">Kelompok Kode ${sNode.hundredGroup}</span>
                  </div>
                </div>
            `;
          }

          if (hasChildren) {
            html += `<div id="${seriesCollapseId}" class="tree-leaf-list ${isSeriesOpen ? '' : 'd-none'}">`;

            // Render Level 4 & 5: Sub-Seri Puluhan (KU.010, KU.110, KU.140 -> KU.141, KU.142)
            sNode.subGroups.forEach((sg, sgIdx) => {
              const sgItem = sg.headerItem;
              const hasSubLeaves = sg.leaves && sg.leaves.length > 0;
              const subCollapseId = `treeSub_${mode}_${rIdx}_${mIdx}_${sIdx}_${sgIdx}`;
              const isSubOpen = forceExpand !== null ? forceExpand : isSearching;

              if (hasSubLeaves) {
                html += `
                  <div class="tree-sub-group">
                    <div class="tree-leaf-item tree-sub-header" data-tree-toggle="${subCollapseId}">
                      <div class="d-flex align-items-center gap-2 overflow-hidden">
                        <i class="bi bi-chevron-right tree-chevron text-info flex-shrink-0 ${isSubOpen ? 'rotated' : ''}"></i>
                        <span class="tree-code-pill">${this.highlightText(sgItem.kode_gabfas, keyword)}</span>
                        <span class="fw-medium text-dark">${this.highlightText(sgItem.keterangan_fas, keyword)}</span>
                        <span class="badge bg-info-subtle text-info-emphasis extra-small rounded-pill">${sg.leaves.length}</span>
                      </div>
                      ${this.renderActionButtons(sgItem, mode)}
                    </div>
                    <div id="${subCollapseId}" class="tree-subleaf-list ${isSubOpen ? '' : 'd-none'}">
                `;

                sg.leaves.forEach((leafItem) => {
                  html += `
                    <div class="tree-leaf-item tree-deep-leaf">
                      <div class="d-flex align-items-start gap-2 overflow-hidden">
                        <span class="tree-branch-line">└</span>
                        <span class="tree-code-pill tree-code-leaf">${this.highlightText(leafItem.kode_gabfas, keyword)}</span>
                        <span class="text-dark">${this.highlightText(leafItem.keterangan_fas, keyword)}</span>
                      </div>
                      ${this.renderActionButtons(leafItem, mode)}
                    </div>
                  `;
                });

                html += `
                    </div>
                  </div>
                `;
              } else {
                html += `
                  <div class="tree-leaf-item">
                    <div class="d-flex align-items-start gap-2 overflow-hidden">
                      <span class="tree-leaf-dot">•</span>
                      <span class="tree-code-pill">${this.highlightText(sgItem.kode_gabfas, keyword)}</span>
                      <span class="text-dark">${this.highlightText(sgItem.keterangan_fas, keyword)}</span>
                    </div>
                    ${this.renderActionButtons(sgItem, mode)}
                  </div>
                `;
              }
            });

            html += `</div>`;
          }

          html += `</div>`;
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

  renderActionButtons(item, mode) {
    if (mode === 'MODAL') {
      return `
        <button type="button" class="btn btn-bps-primary btn-sm py-0 px-2 extra-small flex-shrink-0 btn-pick-gabfas"
          data-kode="${this.escapeAttr(item.kode_gabfas)}"
          data-ket="${this.escapeAttr(item.keterangan_fas)}">
          <i class="bi bi-check2 me-1"></i>Pilih
        </button>
      `;
    }
    return `
      <div class="d-flex gap-1 flex-shrink-0">
        <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2 extra-small btn-copy-gabfas"
          data-kode="${this.escapeAttr(item.kode_gabfas)}" title="Salin Kode" aria-label="Salin kode ${this.escapeAttr(item.kode_gabfas)}">
          <i class="bi bi-clipboard"></i>
        </button>
        <button type="button" class="btn btn-outline-primary btn-sm py-0 px-2 extra-small btn-use-gabfas"
          data-kode="${this.escapeAttr(item.kode_gabfas)}"
          data-ket="${this.escapeAttr(item.keterangan_fas)}" title="Gunakan di Form Nomor">
          Gunakan <i class="bi bi-arrow-right"></i>
        </button>
      </div>
    `;
  }

  bindContainerEvents(containerEl) {
    const toggleHeaders = containerEl.querySelectorAll('[data-tree-toggle]');
    toggleHeaders.forEach((header) => {
      header.addEventListener('click', (e) => {
        // Jangan toggle cabang jika user mengklik tombol aksi di sebelah kanan
        if (e.target.closest('button')) return;
        const targetId = header.getAttribute('data-tree-toggle');
        const targetBody = document.getElementById(targetId);
        const chevron = header.querySelector('.tree-chevron');
        if (targetBody) targetBody.classList.toggle('d-none');
        if (chevron) chevron.classList.toggle('rotated');
      });
    });

    containerEl.querySelectorAll('.btn-pick-gabfas').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kode = btn.getAttribute('data-kode');
        const ket = btn.getAttribute('data-ket');
        if (typeof this.onSelectCodeCallback === 'function') {
          this.onSelectCodeCallback(kode, ket, 'MODAL');
        }
      });
    });

    containerEl.querySelectorAll('.btn-use-gabfas').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const kode = btn.getAttribute('data-kode');
        const ket = btn.getAttribute('data-ket');
        if (typeof this.onSelectCodeCallback === 'function') {
          this.onSelectCodeCallback(kode, ket, 'PAGE');
        }
      });
    });

    containerEl.querySelectorAll('.btn-copy-gabfas').forEach((btn) => {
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
