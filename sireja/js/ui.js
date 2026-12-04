import "./opening-editor.js";
import { initEditorPanel } from "./editor-ui.js";
import {
  ST,
  D,
  F,
  S,
  JOY,
  Main,
  Prev,
  face,
  iso,
  standUp,
  stopApproach,
  loadMaps,
  events,
  approach,formHasFocus,editing,setEditMode,rotateSelection,setDeskTools,editFloor,
  addPlant, plantTypes, deleteFurniture, undoEdit, furnitureChoices, selectFurniture,
} from "./world.js";
import { AU, chime, pop, toggleSound } from "./audio.js";
import { facilities,labels } from "./props-svg.js";
import { office, post, today,isLayoutAdmin,loginLayoutAdmin,canUndoLayout } from "./api.js";
const $ = (id) => document.getElementById(id);
let token = "";
let optimisticDesk = null;
const call = (action, data) => post(action, token, data);
function toast(m) {
  const e = $("toast");
  e.textContent = m;
  e.style.display = "block";
  clearTimeout(toast.t);
  toast.t = setTimeout(() => (e.style.display = "none"), 3500);
}
let near = null;
function hud() {
  if(editing())return;
  const a = $("act"),
    it = $("it"),
    tip = $("tip");
  near = null;
  let b = 2;
  S.cd.forEach((d) => {
    const m = Math.hypot(ST.x - d.x, ST.y - d.y);
    if (m < b) {
      b = m;
      near = d;
    }
  });
  const t = F[ST.f].tangga,
    ds = Math.hypot(ST.x - t.x, ST.y - t.y);
  let txt = "",
    btn = false;
  if (S.trans) txt = "";
  else if (ds < 4.5 && !ST.sit)
    txt =
      ST.f === 1
        ? "Jalan ke tangga untuk naik ke lantai 2"
        : "Jalan ke tangga untuk turun ke lantai 1";
  else if (!near && ST.f === 1 && ST.y > 23.5)
    txt = "Masuk ke gedung lewat pintu depan";
  near = S.hover || near;
  if (near && !S.trans) {
    const cam = S.cameras.main,
      wv = cam.worldView,
      q = iso(near.x, near.y),
      mine = near.l === ST.my;
    tip.innerHTML = "";
    const n = document.createElement("b"),
      o = document.createElement("span");
    n.textContent = near.l ? "Meja "+near.l : (near.k||"Meja pantry").replaceAll("_"," ");
    o.textContent = near.o ? (mine ? near.o + " (Anda)" : near.o) : "Kosong";
    tip.appendChild(n);
    if(near.l)tip.appendChild(o);
    const tools=document.createElement("small");tools.textContent=facilities(near);tip.appendChild(tools);
    tip.style.left = (q.x - wv.x) * cam.zoom + "px";
    tip.style.top = (q.y - wv.y - 66) * cam.zoom + "px";
    tip.style.display = "block";
    btn = !!near.l && !near.o && !ST.my && !!token;
  } else tip.style.display = "none";
  it.textContent = txt;
  it.style.display = txt ? "inline-block" : "none";
  a.style.display = btn ? "block" : "none";
}
$("act").onclick = () => {
  if (near) doRes(near.l);
};
function locate() {
  return new Promise((ok, no) => {
    if (!navigator.geolocation) return no("Browser tidak mendukung lokasi.");
    navigator.geolocation.getCurrentPosition(
      (p) => ok(p.coords),
      () => no("Lokasi tidak bisa dibaca. Aktifkan izin lokasi."),
      { enableHighAccuracy: true, timeout: 12000 },
    );
  });
}
$("bc").onclick = $("bc2").onclick = cancelRes;
function soundLabel() {
  const button=$("bs");
  button.textContent = AU.on ? "Suara aktif" : "Suara bisu";
  button.setAttribute("aria-pressed",String(AU.on));
  button.setAttribute("aria-label","Suara kantor");
}
soundLabel();
$("bs").onclick=()=>{toggleSound();soundLabel();};
let latestDesks = {};
function applyData(r) {
  if (!r || !r.desks) return;
  latestDesks = r.desks;
  D.forEach((d) => {
    const x = r.desks[d.l];
    d.o = x ? x.n : "";
    d.cfg = (x && x.a) || null;
  });
  const mine = Object.keys(r.desks).find(id => r.desks[id]?.n === ST.name);
  if (ST.my && ST.my !== mine) {
    if (ST.sit) standUp();
    stopApproach(ST.my === optimisticDesk);
  }
  if (!office.pending) optimisticDesk = null;
  ST.my = mine || null;
  if (!ST.my) ST.sit = false;
  $("bc").style.display = $("bc2").style.display = ST.my ? "" : "none";
  $("bc").disabled = $("bc2").disabled = office.pending;
  if ($("mk").open) noteFields();
  if (S && S.cd) S.refresh();
  planRender();
}
// ---- denah 2D (Opsi Cepat), orientasi sama dengan denah lama: utara di atas, lantai 1 kiri, lantai 2 kanan ----
const PL = (p) => [120 - (p[1] - 3) * 6, (p[0] - 3) * 6],
  NS = "http://www.w3.org/2000/svg";
function el(n, a, tx) {
  const e = document.createElementNS(NS, n);
  for (const k in a) e.setAttribute(k, a[k]);
  if (tx !== undefined) e.textContent = tx;
  return e;
}
function ask(l) {
  $("facilities").textContent=facilities(D.find(d=>d.l===l));
  $("ft").textContent = "Reservasi meja " + l + "?";
  $("mf").showModal();
  $("fy").onclick = () => {
    $("mf").close();
    doRes(l);
  };
  $("fn").onclick = () => $("mf").close();
}
function planRender() {
  if ($("pm").style.display !== "block") return;
  const box = $("pl");
  box.textContent = "";
  $("pn").textContent = ST.name;
  [1, 2].forEach((f) => {
    const m = F[f],
      w = document.createElement("div");
    w.className = "pf";
    const h = document.createElement("h4");
    h.textContent = "Lantai " + f;
    w.appendChild(h);
    const sv = el("svg", { viewBox: "-30 -6 156 164", class: "ps" });
    sv.appendChild(
      el("polygon", { points: m.floor.map(PL).join(" "), fill: "#f5f1e8" }),
    );
    m.rooms.forEach((r) => {
      sv.appendChild(
        el("polygon", {
          points: r.p.map(PL).join(" "),
          fill: "#" + r.c.toString(16).padStart(6, "0"),
          "fill-opacity": 0.9,
        }),
      );
      let cx = 0,
        cy = 0;
      r.p.forEach((q) => {
        cx += q[0];
        cy += q[1];
      });
      const c = PL([cx / r.p.length, cy / r.p.length]);
      sv.appendChild(
        el(
          "text",
          {
            x: c[0],
            y: c[1] + 2,
            "text-anchor": "middle",
            "font-size": 4.2,
            "font-weight": 700,
            fill: "#64748b",
          },
          r.n.toUpperCase(),
        ),
      );
    });
    m.walls.forEach((q) => {
      const a = PL([q[0], q[1]]),
        b = PL([q[2], q[3]]);
      sv.appendChild(
        el("line", {
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          stroke: "#334155",
          "stroke-width": 1.5,
          "stroke-linecap": "round",
        }),
      );
    });
    m.wins.forEach((q) => {
      const a = PL([q[0], q[1]]),
        b = PL([q[2], q[3]]);
      sv.appendChild(
        el("line", {
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          stroke: "#38bdf8",
          "stroke-width": 1.1,
          "stroke-linecap": "butt",
        }),
      );
    });
    m.doors.forEach((q) => {
      const a = PL([q[0], q[1]]),
        b = PL([q[2], q[3]]);
      sv.appendChild(
        el("line", {
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          stroke: "#d97706",
          "stroke-width": 2.2,
          "stroke-linecap": "butt",
        }),
      );
    });
    const t = PL([m.tangga.x, m.tangga.y]);
    sv.appendChild(
      el("rect", {
        x: t[0] - 5,
        y: t[1] - 5,
        width: 10,
        height: 10,
        fill: "#e7d5bd",
        stroke: "#8a6a4f",
        "stroke-width": 0.8,
      }),
    );
    for (let i = 1; i < 4; i++)
      sv.appendChild(
        el("line", {
          x1: t[0] - 5,
          y1: t[1] - 5 + i * 2.5,
          x2: t[0] + 5,
          y2: t[1] - 5 + i * 2.5,
          stroke: "#8a6a4f",
          "stroke-width": 0.5,
        }),
      );
    sv.appendChild(
      el(
        "text",
        {
          x: t[0],
          y: t[1] + 9,
          "text-anchor": "middle",
          "font-size": 3.4,
          fill: "#64748b",
        },
        "TANGGA",
      ),
    );
    const entrance=m.openings.items.find(o=>o.label==="KANTOR BPS");
    if (entrance) {
      const run=m.openings.runs[entrance.run], along=entrance.offset+entrance.width/2;
      const e=PL(run.horizontal?[along,run.axis]:[run.axis,along]);
      sv.appendChild(
        el(
          "text",
          {
            x: e[0] - 1,
            y: e[1] - 3,
            "text-anchor": "end",
            "font-size": 3.4,
            "font-weight": 700,
            fill: "#d97706",
          },
          "PINTU MASUK",
        ),
      );
    }
    D.filter((d) => d.f === f).forEach((d) => {
      const c = PL([d.x, d.y]),
        mine = ST.my === d.l,
        tk = !!d.o,
        g = el("g", { class: "dk" });
      const profile = mine ? ST.cfg : d.cfg;
      const note = profile?.note;
      const details = [d.l,tk ? d.o : "Kosong",profile?.status,facilities(d)];
      if (tk && note?.desk===d.l && note.day===today()) details.push(note.text);
      g.appendChild(el("title", {}, details.filter(Boolean).join(" · ")));
      g.appendChild(
        el("rect", {
          x: c[0] - 6,
          y: c[1] - 6,
          width: 12,
          height: 12,
          rx: 1.4,
          fill: mine ? "#bfdbfe" : tk ? "#fecaca" : "#fff",
          stroke: mine ? "#2563eb" : tk ? "#dc2626" : "#16a34a",
          "stroke-width": 1,
        }),
      );
      g.appendChild(
        el(
          "text",
          {
            x: c[0],
            y: c[1] + (tk ? -0.2 : 1.6),
            "text-anchor": "middle",
            "font-size": 4.6,
            "font-weight": 700,
            fill: "#1f2937",
          },
          /-/.test(d.l) ? d.l.split("-")[1] : d.l.slice(0, 3).toUpperCase(),
        ),
      );
      if (tk)
        g.appendChild(
          el(
            "text",
            {
              x: c[0],
              y: c[1] + 4,
              "text-anchor": "middle",
              "font-size": 2.5,
              fill: "#1f2937",
            },
            d.o.split(" ")[0].slice(0, 8),
          ),
        );
      if (!tk && !ST.my) {
        g.setAttribute("role", "button");
        g.setAttribute("tabindex", "0");
        g.setAttribute("aria-label", "Reservasi meja " + d.l);
        g.addEventListener("click", () => ask(d.l));
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            ask(d.l);
          }
        });
      } else if (!tk)
        g.addEventListener("click", () =>
          toast(
            mine ? "Ini meja Anda" : "Anda sudah memiliki meja (" + ST.my + ")",
          ),
        );
      sv.appendChild(g);
    });
    w.appendChild(sv);
    box.appendChild(w);
  });
}
// ---- avatar ----
const PAL = {
  skin: [
    0xffe0bd, 0xf1c27d, 0xe0ac69, 0xc68642, 0xa0693b, 0x8d5524, 0x6b3f1f,
    0x4a2c17,
  ],
  hair: [
    0x111111, 0x2b1d14, 0x4a2f1b, 0x6b3e1d, 0x8b5a2b, 0xb5651d, 0xc9a227,
    0xe6c35c, 0xb83232, 0xd45d8d, 0x8e44ad, 0x2f80ed, 0x27ae60, 0x7f8c8d,
    0xbdc3c7, 0xf5f5f5,
  ],
  shirt: [
    0xe74c3c, 0xe67e22, 0xf1c40f, 0x2ecc71, 0x27ae60, 0x1abc9c, 0x3498db,
    0x2f80ed, 0x1e3a8a, 0x9b59b6, 0xe91e63, 0xff8fab, 0xffffff, 0xbdc3c7,
    0x7f8c8d, 0x34495e, 0x0f766e, 0x92400e, 0x111827, 0xf7941d,
  ],
  pants: [
    0x3b4a63, 0x1f2937, 0x111827, 0x6b7280, 0x9ca3af, 0xd1d5db, 0x92400e,
    0x78350f, 0x1e3a8a, 0x0f766e, 0x7c2d12, 0xf5f5f5,
  ],
};
const TABS = [
    ["skin", "Kulit"],
    ["head", "Kepala"],
    ["shirt", "Baju"],
    ["pants", "Celana"],
    ["acc", "Aksesori"],
  ],
  hex = (c) => "#" + c.toString(16).padStart(6, "0");
let tab = "head",
  pvGame = null;
function pvScene() {
  return pvGame && pvGame.scene.scenes[0];
}
function kb() {
  const tb = $("tb"),
    e = $("kb"),
    c = ST.cfg;
  tb.textContent = "";
  e.textContent = "";
  TABS.forEach(([k, n]) => {
    const b = document.createElement("button");
    b.textContent = n;
    b.setAttribute("aria-pressed",String(k===tab));
    b.className = "tab" + (k === tab ? " on" : "");
    b.onclick = () => {
      tab = k;
      kb();
    };
    tb.appendChild(b);
  });
  const colorKey = tab === "head" ? "hair" : tab;
  if(tab === "head") {
    const title=document.createElement("h4");
    title.textContent="Gaya kepala";
    const choices=document.createElement("div");
    choices.className="chs";
      ["Pendek", "Panjang", "Topi", "Kerudung"].forEach((n, i) => {
        const b = document.createElement("button");
        b.className = "ch" + (c.style === i ? " on" : "");
        b.textContent = n;
        b.setAttribute("aria-pressed",String(c.style===i));
        b.onclick = () => {
          c.style = i;
          saveAv();
          kb();
        };
        choices.appendChild(b);
      });
    const label=document.createElement("h4");
    label.textContent=c.style===3 ? "Warna kerudung" : "Warna rambut";
    e.append(title,choices,label);
  }
  if (PAL[colorKey]) {
    const g = document.createElement("div");
    g.className = "sg";
    PAL[colorKey].forEach((v) => {
      const b = document.createElement("button");
      b.className = "sw" + (c[colorKey] === v ? " on" : "");
      b.style.background = hex(v);
      b.setAttribute("aria-label", hex(v));
      b.setAttribute("aria-pressed",String(c[colorKey]===v));
      b.onclick = () => {
        c[colorKey] = v;
        saveAv();
        kb();
      };
      g.appendChild(b);
    });
    const cp = document.createElement("label"),
      ip = document.createElement("input");
    cp.className = "sw cp";
    cp.title = "Warna bebas";
    ip.type = "color";
    ip.setAttribute("aria-label", "Warna bebas");
    ip.value = hex(c[colorKey] || 0);
    ip.oninput = () => {
      c[colorKey] = parseInt(ip.value.slice(1), 16);
      saveAv();
    };
    cp.appendChild(ip);
    g.appendChild(cp);
    e.appendChild(g);
  } else {
    const g = document.createElement("div");
    g.className = "chs";
    {
      const b = document.createElement("button");
      b.className = "ch" + (c.glasses ? " on" : "");
      b.textContent = "Kacamata";
      b.setAttribute("aria-pressed",String(!!c.glasses));
      b.onclick = () => {
        c.glasses = !c.glasses;
        saveAv();
        kb();
      };
      g.appendChild(b);
    }
    e.appendChild(g);
  }
}
function pvButtons() {
  const pp = $("pp");
  pp.textContent = "";
  [
    ["Diam", "idle"],
    ["Jalan", "walk"],
    ["Duduk", "sit"],
  ].forEach(([n, m]) => {
    const b = document.createElement("button");
    b.textContent = n;
    b.onclick = () => {
      const s = pvScene();
      if (s) s.po = m;
    };
    pp.appendChild(b);
  });
  const r = document.createElement("button");
  r.textContent = "Putar";
  r.onclick = () => {
    const s = pvScene();
    if (s) {
      const d = ["d", "r", "u", "l"];
      s.dir = d[(d.indexOf(s.dir) + 1) % 4];
    }
  };
  pp.appendChild(r);
}
let svT;
let avatarSave = Promise.resolve();
const profileKey = () => "sireja.profil."+ST.name;
function readProfile() {
  try { return JSON.parse(localStorage.getItem(profileKey())); } catch { return null; }
}
function saveAv() {
  const avatar={...ST.cfg};
  const key=profileKey();
  const dirty=JSON.stringify({avatar,dirty:true});
  localStorage.setItem(key,dirty);
  $("profile-sync").textContent="Tersimpan di perangkat · menyinkronkan…";
  if(S?.cd) S.refresh();

  clearTimeout(svT);
  svT = setTimeout(() => {

    avatarSave = avatarSave
      .then(async () => {
        const result = await call("avatar", { avatar });
        if (!result.ok) throw new Error(result.msg);
        if(localStorage.getItem(key)===dirty) {
          localStorage.setItem(key,JSON.stringify({avatar,dirty:false}));
          $("profile-sync").textContent="Profil tersinkron.";
        }
      })
      .catch(() => { $("profile-sync").textContent="Profil tersimpan di perangkat. Sinkronisasi tertunda."; });
  }, 700);
}
function noteFields() {
  const note=ST.cfg.note;
  $("desk-note").disabled=!ST.my || office.pending;
  $("note-hint").textContent=$("desk-note").disabled ? "Reservasikan meja untuk memasang catatan." : "Terlihat oleh rekan di meja "+ST.my+" · maksimal 48 karakter.";
  $("desk-note").value=note?.desk===ST.my && note.day===today() ? note.text : "";
}
$("office-status").onchange=e=>{ST.cfg.status=e.target.value;saveAv();};
$("desk-note").oninput=e=>{
  if(!ST.my || office.pending) return;
  if(e.target.value) ST.cfg.note={desk:ST.my,day:today(),text:e.target.value};
  else delete ST.cfg.note;
  saveAv();
};
window.addEventListener("online",()=>{if(ST.name && readProfile()?.dirty) saveAv();});
function openAv() {
  $("office-status").value=ST.cfg.status||"";
  noteFields();
  kb();
  pvButtons();
  $("mk").showModal();
  if (ST.mode === "v" && S) S.scene.pause();
  if (!pvGame)
    pvGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: "pv",
      width: 220,
      height: 240,
      transparent: true,
      scene: Prev,
    });
}
function closeAv() {
  $("mk").close();
}
$("mk").addEventListener("close", () => {
  if (ST.mode === "v" && S) S.scene.resume();
  if (pvGame) {
    pvGame.destroy(true);
    pvGame = null;
  }
});
$("bk").onclick = $("bk2").onclick = openAv;
$("kx").onclick = closeAv;
$("kr").onclick = () => {
  const r = (a) => a[Math.floor(Math.random() * a.length)],
    c = ST.cfg;
  c.skin = r(PAL.skin);
  c.hair = r(PAL.hair);
  c.shirt = r(PAL.shirt);
  c.pants = r(PAL.pants);
  c.style = Math.floor(Math.random() * 4);
  c.glasses = Math.random() < 0.3;
  saveAv();
  kb();
};
// ---- joystick sentuh ----
const jb = $("joy"),
  kn = $("kn");
let joyId = null;
function jset(e) {
  const r = jb.getBoundingClientRect(),
    R = r.width / 2;
  let dx = e.clientX - (r.left + R),
    dy = e.clientY - (r.top + R);
  const m = Math.hypot(dx, dy);
  if (m > R) {
    dx *= R / m;
    dy *= R / m;
  }
  kn.style.transform = "translate(" + dx + "px," + dy + "px)";
  if (Math.hypot(dx, dy) / R < 0.18) {
    JOY.x = JOY.y = 0;
  } else {
    JOY.x = dx / R;
    JOY.y = dy / R;
  }
}
jb.addEventListener("pointerdown", (e) => {
  joyId = e.pointerId;
  try {
    jb.setPointerCapture(e.pointerId);
  } catch (x) {}
  jset(e);
  e.preventDefault();
});
jb.addEventListener("pointermove", (e) => {
  if (e.pointerId === joyId) jset(e);
});
const jend = (e) => {
  if (e.pointerId === joyId) {
    joyId = null;
    JOY.x = JOY.y = 0;
    kn.style.transform = "";
  }
};
jb.addEventListener("pointerup", jend);
jb.addEventListener("pointercancel", jend);
if (matchMedia("(pointer:coarse)").matches || "ontouchstart" in window)
  document.body.classList.add("touch");
// ---- alur layar: token -> pilih mode -> (opsi cepat | virtual office) ----
function show(id) {
  ["ml", "mc"].forEach(
    (x) => ($(x).style.display = x === id ? "flex" : "none"),
  );
  $("ld").style.display = "none";
  $("pm").style.display = id === "pm" ? "block" : "none";
  const v = id === "g";
  $("g").style.visibility = v ? "visible" : "hidden";
  document.querySelector(".bar").style.display = v ? "flex" : "none";
  document.body.classList.toggle("vm", v);
  if (!v) {
    if(editing())toggleEditor(false);
    $("act").style.display = "none";
    $("it").style.display = "none";
    $("tip").style.display = "none";
    JOY.x = JOY.y = 0;
  }
  if (game && S && S.scene) v ? S.scene.resume() : S.scene.pause();
}

async function prep() {
  if (prep.done) return true;
  try {
    await loadMaps();
  } catch {
    toast("Peta gagal dimuat");
    return false;
  }
  prep.done = true;
  office.subscribe(applyData);
  const cached = office.cached();
  const desks = { ...cached?.desks };
  for (const [id, occupant] of Object.entries(desks)) {
    if (occupant.n === ST.name) delete desks[id];
  }
  if (ST.my) desks[ST.my] = { n: ST.name, a: ST.cfg };
  applyData({ desks });
  poll();
  setInterval(poll, 30000);
  document.addEventListener("visibilitychange", poll);
  return true;
}
let game = null;
function chooser() {
  updateProgress();
  $("mn").textContent = "Halo, " + ST.name;
  show("mc");
}
function openQ() {
  ST.mode = "q";
  show("pm");
  planRender();
}
function openV() {
  ST.mode = "v";
  show("g");
  $("nm").textContent = ST.name;
  if (!game) {
    game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: "g",
      backgroundColor: "#cfe8f7",
      scale: {
        mode: Phaser.Scale.RESIZE,
        width: innerWidth,
        height: innerHeight,
      },
      scene: Main,
    });
    return;
  }
  if (!S) return;
  const d = ST.my && D.find((q) => q.l === ST.my);
  if (d) {
    if (ST.f !== d.f || !ST.sit) {
      ST.f = d.f;
      ST.x = d.x + d.s[0];
      ST.y = d.y + d.s[1];
      Object.assign(ST, face(d));
      ST.sit = !d.noChair;
      S.build();
    }
  } else if (ST.sit) {
    ST.sit = false;
  }
  S.refresh();
}
$("mcq").onclick = openQ;
$("mcv").onclick = openV;
$("bq").onclick = $("bq2").onclick = chooser;
$("lo").onclick = () => {
  localStorage.removeItem("sireja_tk");
  location.reload();
};
async function login() {
  try {
    const r = await call("login");
    if (!r.ok) {
      toast(r.msg || "Login gagal");
      return false;
    }
    ST.name = r.nama;
    ST.my = r.my;
    const cached=readProfile();
    Object.assign(ST.cfg, cached?.dirty ? cached.avatar : r.avatar || cached?.avatar);
    if(cached?.dirty) saveAv();
    else localStorage.setItem(profileKey(),JSON.stringify({avatar:ST.cfg,dirty:false}));
    localStorage.setItem("sireja_tk", token);
    return true;
  } catch (e) {
    toast("Gagal terhubung ke server");
    return false;
  }
}
async function afterLogin() {
  if (await prep()) chooser();
  else show("ml");
}
$("go").onclick = async () => {
  token = $("tk").value.trim();
  if (!token) {
    toast("Isi token dulu");
    return;
  }
  $("go").disabled = true;
  if (await login()) await afterLogin();
  $("go").disabled = false;
};
$("tk").addEventListener("keydown", (e) => {
  if (e.key === "Enter") $("go").click();
});
(async () => {
  token = localStorage.getItem("sireja_tk") || "";
  if (token && (await login())) await afterLogin();
  else show("ml");
})();

events.addEventListener("frame", hud);
events.addEventListener(
  "floor",
  () => ($("fl").textContent = "Lantai " + ST.f),
);
events.addEventListener("desk", ({ detail: desk }) => {
  if (desk.o || ST.my)
    toast(desk.o ? "Meja ditempati " + desk.o : "Anda sudah memiliki meja");
  else doRes(desk.l);
});

function updateProgress(earnedDay) {
  const key = "sireja.kehadiran." + ST.name;
  let days = [];
  try {
    days = JSON.parse(localStorage.getItem(key)) || [];
    if (earnedDay && !days.includes(earnedDay)) {
      days.push(earnedDay);
      localStorage.setItem(key, JSON.stringify(days));
    }
  } catch {}
  $("progress").textContent =
    "Hari kerja dengan reservasi di perangkat ini · " + days.length;
}

async function poll() {
  if (document.hidden || !prep.done) return;
  try {
    await office.refresh();
  } catch {
    /* Retry on the next poll or reconnect. */
  }
}
window.addEventListener("online", poll);

async function doRes(id) {
  if(!token){toast("Masuk dengan token pegawai untuk reservasi.");return;}
  if (office.pending || ST.my || editing()) return;
  const desk = D.find((item) => item.l === id);
  if (!desk || desk.o) return;
  optimisticDesk = id;
  pop();
  if (ST.mode === "v") approach(desk);
  toast("Memproses reservasi meja " + id + "…");
  try {
    const result = await office.reserve(token, ST.name, ST.cfg, id, locate);
    if (!result.ok) {
      toast(result.msg);
      return;
    }
    updateProgress(result.tgl);
    chime();
    toast("Reservasi meja " + id + " berhasil");
  } catch (error) {
    toast(
      office.pending
        ? "Konfirmasi tertunda. Memeriksa status meja…"
        : String(error),
    );
  } finally {
    if (office.pending) await poll();
    if (!office.pending && ST.my !== id) {
      ST.path = [];
      ST.tg = null;
    }
  }
}

async function cancelRes() {
  if (office.pending) return;
  const previous = ST.my;
  try {
    const result = await office.cancel(token);
    if (result.ok && previous) {
      ST.path = [];
      ST.tg = null;
    }
    toast(result.ok ? "Reservasi dibatalkan" : result.msg);
  } catch {
    toast("Konfirmasi pembatalan tertunda. Memeriksa status meja…");
    await poll();
  }
}

let adminAction;
function requestAdmin(action) {
  if(isLayoutAdmin()){action();return;}
  adminAction=action;$("admin-error").textContent="";$("admin-password").value="";
  $("admin-dialog").showModal();
}
$("admin-close").onclick=()=>$("admin-dialog").close();
$("admin-form").onsubmit=e=>{
  e.preventDefault();
  if(!loginLayoutAdmin($("admin-name").value.trim(),$("admin-password").value)){
    $("admin-error").textContent="Nama pengguna atau kata sandi salah.";return;
  }
  $("admin-password").value="";$("admin-dialog").close();adminAction();
};
$("admin-login").onclick=()=>requestAdmin(async()=>{
  ST.name="Admin";token="";$("bk").hidden=$("bk2").hidden=true;
  if(await prep())openV();
});
function toggleEditor(on){
  if(on && office.pending){toast("Tunggu konfirmasi reservasi.");return;}
  if(!setEditMode(on))return;
  document.body.classList.toggle("room-editing",on);
  $("edit-panel").hidden=!on;editorPanel.sync(on);
  $("room-edit").setAttribute("aria-pressed",String(on));
  if(on)for(const id of ["act","tip","it"])$(id).style.display="none";
}
$("room-edit").onclick=()=>requestAdmin(()=>toggleEditor(!editing()));
const editorPanel=initEditorPanel({done:()=>toggleEditor(false)});
events.addEventListener("layoutchange",()=>applyData({desks:latestDesks}));
events.addEventListener("editmessage",e=>toast(e.detail));
if(new URLSearchParams(location.search).get("admin")==="decor")requestAdmin(()=>location.replace("admin.html"));
