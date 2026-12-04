const svg = (body) =>
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">' +
  body +
  "</svg>";
export const pc = svg(`
<ellipse cx="32" cy="52" rx="14" ry="7" fill="rgba(15,23,42,0.22)"/>
<polygon points="32,12 44,18 32,24 20,18" fill="#475569" stroke="#1e293b" stroke-width="0.8"/>
<polygon points="20,18 32,24 32,50 20,44" fill="#334155" stroke="#1e293b" stroke-width="0.8"/>
<polygon points="32,24 44,18 44,44 32,50" fill="#1e293b" stroke="#0f172a" stroke-width="0.8"/>
<line x1="22.5" y1="23.5" x2="29.5" y2="27" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="29" cy="31" r="1.3" fill="#22c55e"/>
<line x1="22.5" y1="38" x2="29.5" y2="41.5" stroke="#64748b" stroke-width="1"/>
<line x1="22.5" y1="40.5" x2="29.5" y2="44" stroke="#64748b" stroke-width="1"/>`);
const slab = (y, h, top, left, right) =>
  `<path d="M10 ${y}l20 -10 24 12 -20 10z" fill="${top}"/><path d="M10 ${y}l24 12v${h}l-24 -12z" fill="${left}"/><path d="M34 ${y + 12}l20 -10v${h}l-20 10z" fill="${right}"/>`;
export const monitor = svg(
  slab(43, 3, "#63747c", "#47545a", "#324048") +
    '<path d="M30 29l5 2v16l-5 -2z" fill="#334155"/><path d="M8 8l45 22v24L8 32z" fill="#263640"/><path d="M11 12l39 19v16L11 28z" fill="#80bdcb"/>',
);
export const webcam = svg(
  slab(44, 2, "#7b8e92", "#536469", "#39494b") +
    '<path d="M30 25h4v21h-4z" fill="#48585b"/><rect x="18" y="17" width="28" height="17" rx="7" fill="#34464d"/><circle cx="32" cy="25" r="6" fill="#14292f"/><circle cx="33" cy="24" r="2" fill="#94d3de"/>',
);
export const printer = svg(
  slab(29, 12, "#ccdadc", "#869b9e", "#5d747a") +
    '<path d="M20 28V12l21 9v17z" fill="#fff"/><path d="M14 37l16 8v3l-16 -8z" fill="#35474d"/>',
);
export const scanner = svg(
  slab(37, 5, "#bac7cc", "#798b93", "#4b6169") +
    '<path d="M15 37l15 -7 19 9 -15 7z" fill="#5d9aa7"/>',
);
export const dokumen = svg(
  slab(36, 5, "#eee6ce", "#bdaf91", "#ad997d") +
    slab(33, 2, "#fffdf4", "#ddcfb4", "#cebda1") +
    '<path d="M22 34l12 6m-8 -8l12 6" stroke="#8ca1a4"/>',
);
export const equipment = { pc, monitor, webcam, printer, scanner, dokumen };
export const labels = {
  pc: "PC",
  monitor: "Monitor",
  webcam: "Webcam",
  printer: "Printer",
  scanner: "Scanner",
  dokumen: "Dokumen",
};
export const facilities = (o) =>
  "Fasilitas meja: " +
  (o?.props
    ?.map((k) => labels[k])
    .filter(Boolean)
    .join(", ") || "Belum ada");
