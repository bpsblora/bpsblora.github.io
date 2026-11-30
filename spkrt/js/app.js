import { LEVEL_LABEL, initMasterData, searchMasterData, getNode, getChildren, getRoots } from './search.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* Deskripsi untuk kelompok (2 digit) dan subkelompok 121/122 — ubah teks di sini bila perlu */
const DESC = {
    "01": "Bahan makanan mentah/segar (sereal/beras, daging, ikan, telur, susu, sayuran, buah-buahan, minyak/lemak, bumbu-bumbuan), makanan jadi, minuman tidak beralkohol, minuman beralkohol, rokok dan tembakau, serta jasa pengolahan makanan/minuman",
    "02": "Bahan pakaian, pakaian jadi (pria, wanita, anak-anak, seragam sekolah/kerja, baju keagamaan), aksesori pakaian, jasa pemeliharaan/perbaikan/penjahitan/penyewaan pakaian, serta alas kaki (sepatu, sandal, Kaos kaki)",
    "03": "Sewa dan kontrak rumah utama/lainnya, imputasi sewa rumah milik sendiri/bebas sewa, bahan bangunan untuk pemeliharaan/perbaikan tempat tinggal, pasokan air bersih, listrik, serta gas dan bahan bakar rumah tangga",
    "04": "Furnitur, perabotan, karpet, tekstil rumah tangga (sprei, handuk, gorden), peralatan rumah tangga besar/kecil (mesin cuci, kulkas, blender, kompor), barang pecah belah/peralatan makan minum, perkakas/peralatan rumah dan kebun, serta barang/jasa untuk pemeliharaan rutin rumah tangga (detergen, sabun, upah ART)",
    "05": "Obat-obatan, vitamin, produk kesehatan, peralatan kesehatan (alat KB, kacamata, alat bantu kesehatan), jasa pelayanan medis rawat jalan (dokter umum/spesialis, imunisasi), jasa rawat inap (rumah sakit, pmi, darah), serta jasa kesehatan lainnya/telemedicine",
    "06": "Pembelian kendaraan (mobil, sepeda motor, sepeda), pengoperasian peralatan transportasi pribadi (suku cadang, bahan bakar, pelumas, servis), jasa angkutan penumpang (darat, laut, udara, rel, ojek/taksi), serta jasa pengiriman barang/kurir",
    "07": "Perangkat/peralatan informasi dan komunikasi (telepon seluler, komputer, laptop, e-book reader), layanan informasi dan komunikasi (pulsa, paket data internet, TV kabel, langganan digital), biaya administrasi asuransi, serta biaya layanan/administrasi jasa keuangan",
    "08": "Barang rekreasi tahan lama (kamera, instrumen musik), barang rekreasi lainnya dan peralatan olahraga, layanan rekreasi/olahraga/paket liburan, perlengkapan dan layanan kebudayaan, serta koran, buku, majalah, dan perlengkapan/alat tulis sekolah",
    "09": "Biaya pendidikan dasar dan anak usia dini (TK, SD), pendidikan menengah (SMP, SMA/SMK), pendidikan tinggi (diploma, sarjana), serta pendidikan lainnya/kursus/bimbingan belajar",
    "10": "Jasa pelayanan makanan dan minuman jadi yang dikonsumsi di restoran, rumah makan, warung makan, kafe, kantin, serta katering.",
    "11": "Alat dan produk perawatan pribadi (sabun mandi, sampo, kosmetik, parfum, perawatan rambut), perhiasan dan barang pribadi lainnya, perlindungan sosial, serta jasa perorangan lainnya",
    "12": "Pengeluaran yang bukan untuk konsumsi rumah tangga, terdiri atas 12.1 Pengeluaran Bukan Konsumsi Bukan Untuk Usaha dan 12.2 Pengeluaran Bukan Konsumsi Untuk Usaha ARTE.",
    "121": "Pajak penghasilan (PPh), PBB, retribusi, pembayaran premi asuransi (jiwa/kesehatan/kendaraan), pembayaran angsuran/cicilan pokok dan bunga utang, transfer/pemberian ke pihak lain, biaya pesta/hajatan, pembelian emas/investasi/crypto, serta biaya administrasi/penalti pembatalan",
    "122": "Pembelian bahan baku usaha, alat-alat usaha, pembayaran sewa lahan/bangunan usaha, gaji pegawai usaha, serta biaya operasional usaha rumah tangga"
};
const CHUNK = 80, DEEP_MAX = 400, QKEY = 'spkrt2027.antrean', GKEY = 'spkrt2027.panduan';
let noteLines = [], ready = false, vis = null, hits = new Set(), hl = [], deep = true, fullKids = new Set();
let queue = (() => { try { const a = JSON.parse(localStorage.getItem(QKEY)); return Array.isArray(a) ? a.map(String) : []; } catch { return []; } })();
const saveQ = () => { try { localStorage.setItem(QKEY, JSON.stringify(queue)); } catch { } };

/* ---------- potongan HTML ---------- */
const codeHtml = n => n.lv === 4 ? `${n.k.slice(0, 7)}<b class="kq">${n.k.slice(7)}</b>` : n.k;
const hi = (t, w) => {
  if (!w.length) return esc(t);
  const re = new RegExp('(' + w.map(reEsc).join('|') + ')', 'gi');
  return t.split(re).map((p, i) => i % 2 ? `<mark>${esc(p)}</mark>` : esc(p)).join('');
};
const qBtn = k => { const on = queue.includes(k); return `<button class="btn${on ? ' on' : ''}" data-act="queue" data-k="${k}">${on ? '✓ Antrean' : '+ Antrean'}</button>`; };
const acts = n => `<button class="btn" data-act="copy" data-k="${n.k}">Salin</button>${qBtn(n.k)}`;
const unit = n => n.s ? ` <span class="unit">${esc(n.s)}</span>` : '';
const empty = (t, cls = '') => `<div class="empty ${cls}">${t}</div>`;

/* ---------- pohon (lazy DOM: anak baru dibuat saat baris induk dibuka) ---------- */
// Mode normal: semua anak. Mode cari: hanya anak yang ikut jalur hasil (kecuali dipilih "tampilkan semua isi").
const kidsOf = n => {
  const all = getChildren(n.k);
  if (!vis || fullKids.has(n.k)) return all;
  const v = all.filter(c => vis.has(c.k));
  return v.length ? v : all;
};
const isOpen = n => !!vis && (deep || n.lv <= 1) && getChildren(n.k).some(c => vis.has(c.k));

function ulHtml(n, all) {
  const kids = kidsOf(n), lim = all ? kids.length : CHUNK, total = getChildren(n.k).length;
  let h = kids.slice(0, lim).map(rowHtml).join('');
  if (kids.length > lim) h += `<li class="moreli"><button class="btn more" data-act="more" data-k="${n.k}">Tampilkan semua (${kids.length} item)</button></li>`;
  if (vis && !fullKids.has(n.k) && kids.length < total) h += `<li class="moreli"><button class="btn more ghost" data-act="allkids" data-k="${n.k}">Tampilkan semua isi (${total} item)</button></li>`;
  return `<ul>${h}</ul>`;
}
function rowHtml(n) {
  const c = getChildren(n.k).length, open = c > 0 && isOpen(n), hit = hits.has(n.k);
  return `<li class="tn lv${n.lv}${open ? ' open' : ''}${hit ? ' hit' : ''}" data-k="${n.k}"><div class="row${c ? ' fold' : ''}"${c ? ` role="button" tabindex="0" aria-expanded="${open}"` : ''}>` +
    `<span class="chev" aria-hidden="true"></span><div class="rt"><span class="code">${codeHtml(n)}</span> - ${hit ? hi(n.n, hl) : esc(n.n)}${unit(n)}${c ? ` <span class="cnt">${c}</span>` : ''}${DESC[n.k] ? `<div class="desc">${esc(DESC[n.k])}</div>` : ''}</div>` +
    `<div class="acts">${acts(n)}</div></div>${open ? ulHtml(n) : ''}</li>`;
}
function renderTree() {
  const roots = getRoots().filter(n => !vis || vis.has(n.k));
  $('#tree').innerHTML = roots.length ? `<ul>${roots.map(rowHtml).join('')}</ul>` : empty('Tidak ada hasil. Coba kata kunci lain atau potongan kode.');
  syncTools();
}
function setOpen(li, on) {
  if (on && !li.querySelector(':scope>ul')) li.insertAdjacentHTML('beforeend', ulHtml(getNode(li.dataset.k)));
  li.classList.toggle('open', on);
  li.querySelector(':scope>.row').setAttribute('aria-expanded', on);
}
const replaceKids = (li, all) => { li.querySelector(':scope>ul')?.remove(); li.insertAdjacentHTML('beforeend', ulHtml(getNode(li.dataset.k), all)); syncTools(); };

/* tombol Buka semua / Ciutkan semua: muncul sesuai keadaan pohon */
const BUDGET = 3000;
function syncTools() {
  $('#collapse').hidden = !document.querySelector('.tn.open');
  $('#expand').hidden = !document.querySelector('.tn:not(.open)>.row.fold');
}
const showNote = extra => { $('#note').innerHTML = (extra ? [...noteLines, extra] : noteLines).join('<br>'); };
function expandAll() {                       // per lapis (induk dulu), dibatasi agar HP tidak berat
  let count = document.querySelectorAll('.tn').length, limited = false;
  while (!limited) {
    const todo = $$('.tn:not(.open)>.row.fold').map(r => r.parentElement);
    if (!todo.length) break;
    for (const li of todo) {
      if (count >= BUDGET) { limited = true; break; }
      const before = li.querySelectorAll('.tn').length;
      setOpen(li, true); count += li.querySelectorAll('.tn').length - before;
    }
  }
  showNote(limited ? `Dibuka sebagian (dibatasi ${BUDGET.toLocaleString('id-ID')} baris agar tetap ringan). Klik baris untuk membuka sisanya.` : '');
  syncTools();
}
function collapseAll() { $$('.tn.open').forEach(li => setOpen(li, false)); showNote(''); syncTools(); }

/* ---------- pencarian ---------- */
function doSearch() {
  if (!ready) return;
  const v = $('#q').value, r = searchMasterData(v), lines = [];
  $('#clr').hidden = !v;
  vis = null; hits = new Set(); hl = []; fullKids = new Set(); deep = true;
  if (r.tooShort) { if (v.trim()) lines.push('Ketik minimal 3 karakter untuk mulai mencari.'); }
  else {
    vis = new Set();
    for (const g of r.groups) for (const n of g) {
      hits.add(n.k);
      for (let x = n; x && !vis.has(x.k); x = x.p && getNode(x.p)) vis.add(x.k);
    }
    hl = r.highlight; deep = r.total <= DEEP_MAX;
    if (r.total) {
      lines.push('Ditemukan: ' + r.groups.map((g, i) => g.length ? `${g.length.toLocaleString('id-ID')} ${LEVEL_LABEL[i].toLowerCase()}` : '').filter(Boolean).join(', ') + '.');
      if (!deep) lines.push('Hasil banyak: klik baris untuk membuka cabang yang ingin dilihat.');
    }
    if (r.synonyms.length) lines.push('Sinonim aktif: ' + r.synonyms.map(s => `<b>${esc(s.from)}</b> → ${esc(s.to.join(', '))}`).join('; '));
    if (r.total && r.mode === 'fuzzy') lines.push('Tidak ada kecocokan persis; menampilkan hasil dengan toleransi salah ketik.');
    if (r.total && r.mode === 'partial') lines.push('Tidak ada yang cocok dengan semua kata; menampilkan yang cocok sebagian.');
  }
  noteLines = lines; showNote('');
  renderTree();
}
let timer;
$('#q').addEventListener('input', () => { $('#clr').hidden = !$('#q').value; clearTimeout(timer); timer = setTimeout(doSearch, 150); });
$('#f').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); doSearch(); $('#q').blur(); });
$('#clr').addEventListener('click', () => { $('#q').value = ''; doSearch(); $('#q').focus(); });
$('#collapse').addEventListener('click', collapseAll);
$('#expand').addEventListener('click', expandAll);

/* ---------- salin & antrean ---------- */
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { } ta.remove(); return ok;
  }
}
async function copyWithFeedback(btn, text) {
  const old = btn.textContent, ok = await copyText(text);
  btn.textContent = ok ? 'Tersalin!' : 'Gagal salin'; btn.classList.add('done');
  setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1200);
}
function renderQ() {
  const n = queue.length;
  $('#qbar').hidden = !n; document.body.classList.toggle('hasq', !!n); $('#qn').textContent = n;
  $$('[data-act=queue]').forEach(b => { const on = queue.includes(b.dataset.k); b.classList.toggle('on', on); b.textContent = on ? '✓ Antrean' : '+ Antrean'; });
  if (!n && $('#dlg').open) $('#dlg').close();
  if ($('#dlg').open) $('#ql').innerHTML = queue.map(k => { const n = getNode(k); return n ?
    `<li><div class="qi"><span class="code">${codeHtml(n)}</span> - ${esc(n.n)}</div><button class="btn" data-act="copy" data-k="${k}">Salin</button><button class="btn ghost" data-act="qdel" data-k="${k}">Hapus</button></li>` : ''; }).join('');
}

/* ---------- event ---------- */
$('#btn-info').addEventListener('click', () => { const g = $('#guide'); g.open = !g.open; if (g.open) g.scrollIntoView({ block: 'start' }); });
$('#guide').addEventListener('toggle', () => { try { localStorage.setItem(GKEY, $('#guide').open ? 'open' : 'closed'); } catch { } });
try { if (localStorage.getItem(GKEY) === 'closed') $('#guide').open = false; } catch { }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) {
    const { act, k } = b.dataset;
    if (act === 'copy') copyWithFeedback(b, k);
    else if (act === 'queue') { queue = queue.includes(k) ? queue.filter(x => x !== k) : [...queue, k]; saveQ(); renderQ(); }
    else if (act === 'qdel') { queue = queue.filter(x => x !== k); saveQ(); renderQ(); }
    else if (act === 'more') replaceKids(b.closest('.tn'), true);
    else if (act === 'allkids') { fullKids.add(k); replaceKids(b.closest('.tn'), false); renderQ(); }
    return;
  }
  const r = e.target.closest('.row.fold'); if (r) { setOpen(r.parentElement, !r.parentElement.classList.contains('open')); syncTools(); }
});
document.addEventListener('keydown', e => {
  const r = e.target.closest?.('.row.fold');
  if (r && e.target === r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); r.click(); }
});
$('#qopen').addEventListener('click', () => { $('#dlg').showModal(); renderQ(); });
$('#dx').addEventListener('click', () => $('#dlg').close());
$('#dlg').addEventListener('click', e => { if (e.target === $('#dlg')) $('#dlg').close(); });
$('#qcopy').addEventListener('click', e => copyWithFeedback(e.currentTarget, queue.join('\n')));
$('#qreset').addEventListener('click', () => { if (confirm('Hapus semua item di antrean?')) { queue = []; saveQ(); renderQ(); } });

/* ---------- mulai ---------- */
(async () => {
  try {
    const r = await fetch('./master.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
    initMasterData(await r.json()); ready = true;
  } catch (err) {
    $('#tree').innerHTML = empty(`Gagal memuat master.json (${esc(err.message)}). Buka lewat server web (bukan file://) dan pastikan master.json satu folder dengan index.html.`, 'err');
    return;
  }
  renderTree(); renderQ();
})();
