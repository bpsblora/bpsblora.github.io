/* search.js — logika inti pencarian, TANPA DOM. Dapat dipakai ulang (batch/OCR) di Node maupun browser. */
export const LEVELS = ['kelompok', 'subkelompok', 'kelas', 'komoditas', 'kualitas'];
export const LEVEL_LABEL = ['Kelompok', 'Subkelompok', 'Kelas', 'Komoditas', 'Kualitas'];

/** Kamus sinonim. Tambah pasangan baru di sini; arah sebaliknya dibuat otomatis. */
export const aliasMap = {
  'baju': ['pakaian'],
  'odol': ['pasta gigi'],
  'vetsin': ['penyedap'],
  'gas elpiji': ['bahan bakar rumah tangga'],
  'galon': ['air minum'],
  'hp': ['telepon seluler'],
  'bensin': ['bahan bakar'],
  'tv': ['televisi'],
  'kulkas': ['lemari es'],
};

export const norm = s => String(s ?? '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

let INDEX = null;

/** Bangun indeks relasional di memori. Semua kode dipertahankan sebagai String. */
export function initMasterData(m) {
  const nodes = LEVELS.map(() => []), byKode = new Map(), kids = new Map();
  const add = (lv, k, n, p, s) => {
    k = String(k); p = p == null ? null : String(p);
    const node = { lv, k, n: String(n), p, s: s ? String(s) : '', own: norm(n) };
    if (lv >= 3) node.ctx = byKode.get(p)?.own ?? '';   // konteks: nama induk (kelas / komoditas)
    nodes[lv].push(node); byKode.set(k, node);
    if (p) { if (!kids.has(p)) kids.set(p, []); kids.get(p).push(node); }
  };
  m.kelompok.forEach(([k, n]) => add(0, k, n, null));
  m.subkelompok.forEach(([k, p, n]) => add(1, k, n, p));
  m.kelas.forEach(([k, p, n]) => add(2, k, n, p));
  m.komoditas.forEach(([k, p, n]) => add(3, k, n, p));
  m.kualitas.forEach(([k, p, n, s]) => add(4, k, n, p, s));
  return (INDEX = { nodes, byKode, kids });
}
export const getNode = k => INDEX.byKode.get(String(k));
export const getChildren = k => INDEX.kids.get(String(k)) || [];
/** Induk dari atas (kelompok) ke bawah, tanpa node itu sendiri. */
export function getAncestors(n) {
  const out = []; let p = n.p;
  while (p) { const a = INDEX.byKode.get(p); out.unshift(a); p = a.p; }
  return out;
}

function buildAlias(map) {
  const m = new Map(), put = (a, b) => { if (!m.has(a)) m.set(a, new Set()); m.get(a).add(b); };
  for (const [k, v] of Object.entries(map))
    for (const a of [].concat(v)) { const x = norm(k), y = norm(a); if (x && y && x !== y) { put(x, y); put(y, x); } }
  return m;
}

/** Pecah kueri menjadi "term"; tiap term = daftar alternatif (sinonim), tiap alternatif = daftar kata (AND). */
function parseQuery(q, aliases) {
  const al = buildAlias(aliases), terms = [], synonyms = [];
  let s = ' ' + q + ' ';
  for (const key of [...al.keys()].sort((a, b) => b.length - a.length)) {
    if (!s.includes(' ' + key + ' ')) continue;
    s = s.replace(' ' + key + ' ', ' ');
    const to = [...al.get(key)];
    synonyms.push({ from: key, to });
    terms.push({ alts: [key, ...to].map(a => a.split(' ')) });
  }
  s.trim().split(/\s+/).filter(Boolean).forEach(w => terms.push({ alts: [[w]] }));
  return { terms, synonyms };
}

const subseq = (w, h) => { let i = 0; for (const c of h) if (c === w[i] && ++i === w.length) return true; return false; };
const wordIn = (text, w, fuzzy) => {
  if (text.includes(w)) return true;
  if (!fuzzy || w.length < 3) return false;           // toleransi singkatan/salah ketik ringan
  return text.split(' ').some(h => h[0] === w[0] && h.length >= w.length && subseq(w, h));
};
// 2 = cocok di nama/kode sendiri, 1 = cocok di nama induk, 0 = tidak cocok
const wordHit = (n, w, fuzzy) => {
  if (/^\d+$/.test(w) && n.k.startsWith(w)) return 2;
  if (wordIn(n.own, w, fuzzy)) return 2;
  return n.ctx && wordIn(n.ctx, w, fuzzy) ? 1 : 0;
};

function evalNode(n, terms, fuzzy, allowMiss) {
  let hit = 0, miss = 0, own = false;
  for (const t of terms) {
    let best = 0;
    for (const alt of t.alts) {
      let min = 2;
      for (const w of alt) { const h = wordHit(n, w, fuzzy); if (h < min) min = h; if (!h) break; }
      if (min > best) best = min;
      if (best === 2) break;
    }
    if (best) { hit++; if (best === 2) own = true; } else if (++miss > allowMiss) return 0;
  }
  return n.ctx !== undefined && !own ? 0 : hit;        // komoditas/kualitas wajib cocok di namanya sendiri
}

/**
 * Cari di seluruh master data.
 * @returns {{groups: object[][], total, mode, synonyms, highlight, tooShort}}
 *  groups[0..4] = node per level (kelompok..kualitas). mode: 'exact' | 'fuzzy' | 'partial'
 */
export function searchMasterData(query, options = {}) {
  const { minChars = 3, aliases = aliasMap, index = INDEX } = options;
  const res = { query, tooShort: false, mode: 'exact', synonyms: [], groups: LEVELS.map(() => []), total: 0, highlight: [] };
  const q = norm(query);
  if (q.length < minChars || !index) return { ...res, tooShort: true };
  const { terms, synonyms } = parseQuery(q, aliases);
  const passes = [[false, 0, 'exact'], [true, 0, 'fuzzy']];
  if (terms.length > 1) passes.push([true, 1, 'partial']);
  for (const [fuzzy, miss, mode] of passes) {
    const groups = index.nodes.map(list => {
      const out = [];
      for (const n of list) {
        const h = evalNode(n, terms, fuzzy, miss);
        if (h) out.push({ n, h, r: n.own === q ? 0 : n.own.startsWith(q) ? 1 : n.own.includes(q) ? 2 : 3 });
      }
      return out.sort((a, b) => b.h - a.h || a.r - b.r || (a.n.k < b.n.k ? -1 : 1)).map(x => x.n);
    });
    const total = groups.reduce((a, g) => a + g.length, 0);
    Object.assign(res, { groups, total, mode });
    if (total) break;
  }
  res.synonyms = synonyms;
  res.highlight = [...new Set(terms.flatMap(t => t.alts.flat()).filter(w => w.length > 1 && !/^\d+$/.test(w)))];
  return res;
}

/** Untuk pemindai OCR / pemrosesan massal: daftar kueri -> daftar hasil. */
export const searchBatch = (queries, options) => queries.map(q => ({ query: q, result: searchMasterData(q, options) }));
export const getRoots = () => INDEX.nodes[0];
