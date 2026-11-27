import { LEVEL_LABEL, initMasterData, searchMasterData, getNode, getChildren, getAncestors } from './search.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LIMIT = 40, QKEY = 'spkrt2027.antrean', GKEY = 'spkrt2027.panduan';
let last = null, showAll = {}, treeReady = false, ready = false;
let queue = (() => { try { const a = JSON.parse(localStorage.getItem(QKEY)); return Array.isArray(a) ? a.map(String) : []; } catch { return []; } })();
const saveQ = () => { try { localStorage.setItem(QKEY, JSON.stringify(queue)); } catch { } };

/* ---------- potongan HTML ---------- */
const codeHtml = n => n.lv === 4 ? `${n.k.slice(0, 7)}<b class="kq">${n.k.slice(7)}</b>` : n.k;
const hi = (t, w) => {
  if (!w || !w.length) return esc(t);
  const re = new RegExp('(' + w.map(reEsc).join('|') + ')', 'gi');
  return t.split(re).map((p, i) => i % 2 ? `<mark>${esc(p)}</mark>` : esc(p)).join('');
};
const qBtn = k => { const on = queue.includes(k); return `<button class="btn${on ? ' on' : ''}" data-act="queue" data-k="${k}">${on ? '✓ Antrean' : '+ Antrean'}</button>`; };
const acts = n => `<button class="btn" data-act="copy" data-k="${n.k}">Salin</button>${qBtn(n.k)}`;
const unit = n => n.s ? ` <span class="unit">${esc(n.s)}</span>` : '';
const empty = (t, cls = '') => `<div class="empty ${cls}">${t}</div>`;

function card(n, hl) {
  const crumb = getAncestors(n).filter(a => a.lv <= 2).map(a => `${LEVEL_LABEL[a.lv]}: ${a.k} - ${esc(a.n)}`).join(' &gt; ');
  const pill = n.lv === 4 ? `<span class="pill">Komoditas: ${esc(getNode(n.p).n)}</span>` : '';
  return `<article class="card"><div class="top"><div class="ttl"><span class="code">${codeHtml(n)}</span> - <span class="nm">${hi(n.n, hl)}</span>${unit(n)}</div>` +
    `<div class="acts">${acts(n)}${pill}</div></div>` +
    `<div class="crumb">${crumb ? crumb + ' ' : ''}<button class="lnk" data-act="tree" data-k="${n.k}">Lihat di Hierarki</button></div></article>`;
}

/* ---------- pencarian ---------- */
function renderResults() {
  const r = last, note = $('#note'), el = $('#hasil');
  const lines = [];
  if (r.synonyms.length) lines.push('Sinonim aktif: ' + r.synonyms.map(s => `<b>${esc(s.from)}</b> → ${esc(s.to.join(', '))}`).join('; '));
  if (r.total && r.mode === 'fuzzy') lines.push('Tidak ada kecocokan persis; menampilkan hasil dengan toleransi salah ketik.');
  if (r.total && r.mode === 'partial') lines.push('Tidak ada yang cocok dengan semua kata; menampilkan yang cocok sebagian.');
  note.hidden = !(lines.length && !r.tooShort);
  note.innerHTML = lines.join('<br>');
  if (r.tooShort) return void (el.innerHTML = empty('Silakan masukkan minimal 3 karakter pada kotak pencarian di atas untuk memulai.'));
  if (!r.total) return void (el.innerHTML = empty(`Tidak ada hasil untuk “${esc(r.query.trim())}”. Coba kata kunci lain atau potongan kode.`));
  el.innerHTML = r.groups.map((g, i) => !g.length ? '' :
    `<section class="grp"><div class="gh"><h2>${LEVEL_LABEL[i]}</h2><span class="pill">${g.length} ditemukan</span></div>` +
    g.slice(0, showAll[i] ? g.length : LIMIT).map(n => card(n, r.highlight)).join('') +
    (g.length > LIMIT && !showAll[i] ? `<button class="btn more" data-act="all" data-lv="${i}">Tampilkan semua (${g.length} item)</button>` : '') + '</section>').join('');
}
function doSearch() {
  if (!ready) return;
  $('#clr').hidden = !$('#q').value;
  last = searchMasterData($('#q').value); showAll = {}; renderResults();
}
let timer;
$('#q').addEventListener('input', () => { $('#clr').hidden = !$('#q').value; clearTimeout(timer); timer = setTimeout(doSearch, 150); });
$('#f').addEventListener('submit', e => { e.preventDefault(); clearTimeout(timer); doSearch(); $('#q').blur(); });
$('#clr').addEventListener('click', () => { $('#q').value = ''; doSearch(); $('#q').focus(); });

/* ---------- jelajah hierarki (lazy DOM) ---------- */
const CHUNK = 80;
const row = n => {
  const c = getChildren(n.k).length;
  return `<li class="tn" data-k="${n.k}"><div class="row${c ? ' fold' : ''}"${c ? ' role="button" tabindex="0" aria-expanded="false"' : ''}><span class="chev" aria-hidden="true"></span>` +
    `<div class="rt"><span class="code">${codeHtml(n)}</span> - ${esc(n.n)}${unit(n)}${c ? ` <span class="cnt">${c}</span>` : ''}</div><div class="acts">${acts(n)}</div></div></li>`;
};
function renderKids(li, all) {
  const kids = getChildren(li.dataset.k), lim = all ? kids.length : CHUNK;
  const ul = document.createElement('ul');
  ul.innerHTML = kids.slice(0, lim).map(row).join('') +
    (kids.length > lim ? `<li class="moreli"><button class="btn more" data-act="more" data-k="${li.dataset.k}">Tampilkan semua (${kids.length} item)</button></li>` : '');
  li.append(ul);
}
function expand(li) {
  if (!li.querySelector(':scope>ul')) renderKids(li, false);
  li.classList.add('open'); li.querySelector(':scope>.row').setAttribute('aria-expanded', 'true');
}
function toggle(li) {
  if (li.classList.contains('open')) { li.classList.remove('open'); li.querySelector(':scope>.row').setAttribute('aria-expanded', 'false'); }
  else expand(li);
}
function initTree() {
  treeReady = true;
  $('#tree').innerHTML = '<ul>' + getRoots().map(row).join('') + '</ul>';
}
const getRoots = () => [...Array(99).keys()].map(i => getNode(String(i + 1).padStart(2, '0'))).filter(Boolean);
function openInTree(k) {
  setView('tree');
  const target = getNode(k), path = [...getAncestors(target), target];
  let li = null;
  for (const n of path) {
    const ul = li ? (expand(li), li.querySelector(':scope>ul')) : $('#tree>ul');
    let t = ul.querySelector(`:scope>li[data-k="${n.k}"]`);
    if (!t) { ul.remove(); renderKids(li, true); t = li.querySelector(`:scope>ul>li[data-k="${n.k}"]`); }
    li = t;
  }
  li.scrollIntoView({ block: 'center' });
  li.classList.add('flash'); setTimeout(() => li.classList.remove('flash'), 2200);
}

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

/* ---------- tampilan & event ---------- */
function setView(v) {
  $('#v-cari').hidden = v !== 'cari'; $('#v-tree').hidden = v !== 'tree';
  $$('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
  if (v === 'tree' && !treeReady && ready) initTree();
  window.scrollTo({ top: 0 });
}
$$('.seg button').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
$('#btn-info').addEventListener('click', () => {
  setView('cari'); const g = $('#guide'); g.open = !g.open; if (g.open) g.scrollIntoView({ block: 'start' });
});
$('#guide').addEventListener('toggle', () => { try { localStorage.setItem(GKEY, $('#guide').open ? 'open' : 'closed'); } catch { } });
try { if (localStorage.getItem(GKEY) === 'closed') $('#guide').open = false; } catch { }

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) {
    const { act, k, lv } = b.dataset;
    if (act === 'copy') copyWithFeedback(b, k);
    else if (act === 'queue') { queue = queue.includes(k) ? queue.filter(x => x !== k) : [...queue, k]; saveQ(); renderQ(); }
    else if (act === 'qdel') { queue = queue.filter(x => x !== k); saveQ(); renderQ(); }
    else if (act === 'tree') openInTree(k);
    else if (act === 'all') { showAll[lv] = true; renderResults(); }
    else if (act === 'more') { const li = b.closest('.tn'); li.querySelector(':scope>ul').remove(); renderKids(li, true); }
    return;
  }
  const r = e.target.closest('.row.fold'); if (r) toggle(r.parentElement);
});
document.addEventListener('keydown', e => {
  const r = e.target.closest?.('.row.fold');
  if (r && e.target === r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(r.parentElement); }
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
    $('#hasil').innerHTML = empty(`Gagal memuat master.json (${esc(err.message)}). Buka lewat server web (bukan file://) dan pastikan master.json satu folder dengan index.html.`, 'err');
    return;
  }
  last = searchMasterData(''); renderResults(); renderQ();
  if (!$('#v-tree').hidden) initTree();
})();
