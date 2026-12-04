// Panel "Editor Ruang": tab Objek / Tambah / Pintu & jendela. Hanya mengatur tampilan; logika perubahan tetap di world.js.
import {
  ST, F, events, editing, rotateSelection, deleteFurniture, undoEdit, furnitureChoices,
  selectFurniture, editFloor, setDeskTools, addItem, plantTypes, manifest, formHasFocus,
} from "./world.js";
import { canUndoLayout } from "./api.js";
import { labels } from "./props-svg.js";

const $ = (id) => document.getElementById(id);
const touch = matchMedia("(pointer:coarse)").matches;
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const famOf = (k) => k.replace(/_(S|E|N|W|k[0-3]|x|y)$/, "");
const CATS = [["tanaman", "Tanaman"], ["simpan", "Lemari & rak"], ["meja", "Meja dekorasi"], ["ruang", "Ruangan"], ["kursi", "Kursi"]];
const catOf = (f) =>
  Object.hasOwn(plantTypes, f) ? "tanaman" : /^(lemari|rak|server)/.test(f) ? "simpan" :
  /^(meja|kubikel)/.test(f) ? "meja" : /^kursi/.test(f) ? "kursi" : f === "kamar_mandi" ? "ruang" : null;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function initEditorPanel({ done }) {
  const root = $("edit-panel");
  let tab = "obj", sel = null, cat = "tanaman", query = "";

  const kindOf = (s) =>
    s.key.endsWith("/chair") ? "Kursi" : s.table ? "Meja" :
    Object.hasOwn(plantTypes, s.name.replaceAll(" ", "_")) ? "Tanaman" : "Furnitur";

  function setTab(name) {
    tab = name;
    for (const b of root.querySelectorAll("[data-tab]")) b.setAttribute("aria-selected", String(b.dataset.tab === name));
    for (const p of root.querySelectorAll("[data-pane]")) p.hidden = p.dataset.pane !== name;
    if (name === "add") buildCatalog();
    refresh();
  }

  function buildCatalog() {
    const mf = manifest(), seen = new Map();
    for (const k of Object.keys(mf)) {
      const f = famOf(k), c = catOf(f);
      if (!c || seen.has(f)) continue;
      seen.set(f, { key: k, fam: f, cat: c, name: plantTypes[f] || cap(f.replaceAll("_", " ")) });
    }
    const cats = $("ed-cats");
    cats.replaceChildren(...CATS.filter(([id]) => [...seen.values()].some((i) => i.cat === id)).map(([id, name]) => {
      const b = el("button", "ed-chip", name); b.type = "button"; b.setAttribute("aria-pressed", String(id === cat));
      b.onclick = () => { cat = id; buildCatalog(); }; return b;
    }));
    $("ed-grid").replaceChildren(...[...seen.values()].filter((i) => i.cat === cat).sort((a, b) => a.name.localeCompare(b.name)).map((i) => {
      const b = el("button", "ed-card"); b.type = "button"; b.title = "Tambah " + i.name;
      const img = el("img"); img.src = "assets/" + i.key + ".svg"; img.alt = ""; img.loading = "lazy";
      b.append(img, el("span", "", i.name));
      b.onclick = () => { addItem(i.key, i.name); setTab("obj"); };
      return b;
    }));
  }

  function refresh() {
    for (const b of root.querySelectorAll("[data-floor]")) b.setAttribute("aria-pressed", String(Number(b.dataset.floor) === ST.f));
    $("edit-undo").disabled = !canUndoLayout(ST.f);
    // kartu objek terpilih
    $("ed-sel").hidden = !sel; $("ed-empty").hidden = !!sel;
    if (sel) {
      $("ed-kind").textContent = kindOf(sel);
      $("ed-name").textContent = cap(sel.name);
      $("desk-tools").hidden = !sel.table;
      for (const c of $("ed-chips").children) c.setAttribute("aria-pressed", String(sel.props.includes(c.dataset.k)));
    }
    // daftar objek
    const q = query.trim().toLowerCase(), all = furnitureChoices();
    const shown = all.filter(([, n]) => n.toLowerCase().includes(q));
    $("ed-n").textContent = q ? shown.length + " dari " + all.length : all.length + " objek";
    const rows = shown.map(([key, name]) => {
      const b = el("button", "ed-row"); b.type = "button"; b.setAttribute("role", "option"); b.setAttribute("aria-selected", String(key === sel?.key));
      b.append(el("span", "", cap(name)), el("small", "", key.endsWith("/chair") ? "Kursi" : ""));
      b.onclick = () => selectFurniture(key); return b;
    });
    $("ed-list").replaceChildren(...(rows.length ? rows : [el("p", "ed-none", q ? "Tidak ada objek dengan nama itu." : "Belum ada objek di lantai ini.")]));
    // pintu & jendela
    const items = F[ST.f]?.openings?.items || [];
    $("ed-doors").textContent = items.filter((o) => o.kind === "door").length;
    $("ed-windows").textContent = items.filter((o) => o.kind === "window").length;
    // petunjuk kontekstual
    const hint = $("ed-hint"); hint.replaceChildren();
    const add = (...p) => hint.append(...p);
    if (tab === "add") add("Ketuk gambar untuk menambahkan ke lantai ", String(ST.f), ".");
    else if (tab === "open") add("Atur pintu dan jendela di jendela denah dinding.");
    else if (sel) touch ? add("Seret objek untuk memindahkan. Ketuk area kosong untuk melepas pilihan.")
      : add("Seret untuk memindahkan · ", el("kbd", "", "R"), " putar · ", el("kbd", "", "Del"), " hapus · ", el("kbd", "", "Esc"), " lepas pilihan");
    else add("Ketuk objek di denah untuk memilih.");
  }

  // tombol perlengkapan meja
  for (const [k, name] of Object.entries(labels)) {
    const c = el("button", "ed-chip", name); c.type = "button"; c.dataset.k = k; c.setAttribute("aria-pressed", "false");
    c.onclick = () => setDeskTools([...$("ed-chips").children].filter((x) => (x === c ? x.getAttribute("aria-pressed") !== "true" : x.getAttribute("aria-pressed") === "true")).map((x) => x.dataset.k));
    $("ed-chips").append(c);
  }

  for (const b of root.querySelectorAll("[data-tab]")) b.onclick = () => setTab(b.dataset.tab);
  for (const b of root.querySelectorAll("[data-floor]")) b.onclick = () => { if (ST.f !== Number(b.dataset.floor)) editFloor(); refresh(); };
  $("rotate").onclick = rotateSelection;
  $("delete-furniture").onclick = deleteFurniture;
  $("edit-undo").onclick = () => { undoEdit(); refresh(); };
  $("ed-clear").onclick = () => selectFurniture("");
  $("ed-done").onclick = done;
  $("ed-q").oninput = (e) => { query = e.target.value; refresh(); };
  $("ed-grab").onclick = () => root.classList.toggle("collapsed");

  events.addEventListener("editselection", (e) => { sel = e.detail; if (editing()) refresh(); });
  events.addEventListener("floor", () => { if (editing()) refresh(); });
  events.addEventListener("layoutchange", () => { if (editing()) refresh(); });
  $("opening-dialog").addEventListener("close", () => { if (editing()) refresh(); });

  window.addEventListener("keydown", (e) => {
    if (!editing() || e.repeat || e.altKey || document.querySelector("dialog[open]")) return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
      if (e.target.closest?.("input,textarea,[contenteditable=true]")) return;
      e.preventDefault(); undoEdit(); refresh(); return;
    }
    if (e.ctrlKey || e.metaKey || formHasFocus()) return;
    const k = e.key.toLowerCase();
    if (k === "r") { e.preventDefault(); rotateSelection(); }
    else if (k === "delete" || k === "backspace") { if (sel) { e.preventDefault(); deleteFurniture(); } }
    else if (k === "escape" && sel) { e.preventDefault(); selectFurniture(""); }
  });

  return {
    sync(on) {
      root.classList.remove("collapsed");
      if (on) { query = ""; $("ed-q").value = ""; sel = null; setTab("obj"); }
    },
  };
}
