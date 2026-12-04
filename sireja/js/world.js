import {readOpenings,cutWalls,segment,fitsOpening} from "./openings.js";
import { furnitureLayer, mirrored } from "./decor.js";
import {equipment, labels} from "./props-svg.js";
import { today, restoreLayout, storeLayout, isLayoutAdmin, undoLayout, insertFurniture } from "./api.js";
import { stepSnd, whoosh } from "./audio.js";
export const events = new EventTarget();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const D = [],
  F = {},
  SEAT = { N: [0, -0.75], S: [0, 0.75], W: [-0.75, 0], E: [0.75, 0] };
let MF = {};
function parseMap(j, f) {
  const U = 32,
    m = {
      source:j,
      W: j.width,
      H: j.height,
      rooms: [],
      walls: [],
      doors: [],
      wins: [],
      fur: [],
      desks: [],
      signs: [],
      deco: [],
    };
  j.layers.forEach((L) =>
    (L.name === "furnitur" ? furnitureLayer(j, f, MF) : L.objects || []).forEach((o) => {
      const pr = {};
      (o.properties || []).forEach((q) => (pr[q.name] = q.value));
      const P = (a) => a.map((p) => [(o.x + p.x) / U, (o.y + p.y) / U]),
        x = o.x / U,
        y = o.y / U,
        seg = (arr, t) => {
          const p = P(o.polyline);
          for (let i = 0; i < p.length - 1; i++)
            arr.push([p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], t]);
        };
      if (L.name === "lantai") m.floor = P(o.polygon);
      else if (L.name === "ruang")
        m.rooms.push({
          n: o.name,
          c: parseInt(String(pr.warna).slice(1), 16),
          t: pr.lantai || "keramik",
          p: P(o.polygon),
        });
      else if (L.name === "dinding") seg(m.walls, pr.tipe || "dalam");
      else if (L.name === "pintu") seg(m.doors,o.name==="Keluar"?"KELUAR":f===1 && y===24?"KANTOR BPS":"");
      else if (L.name === "jendela") seg(m.wins);
      else if (L.name === "meja")
        m.desks.push({
          l: o.name,
          f: f,
          x: x,
          y: y,
          s:
            pr.kursi_dx !== undefined
              ? [+pr.kursi_dx, +pr.kursi_dy]
              : SEAT[pr.arah || "N"],
          k: pr.gambar || "",
          o: "",
          cfg: null,
          props: Array.isArray(o.props)?o.props:undefined,
        });
      else if (L.name === "furnitur") m.fur.push({ layoutId:"f:"+o.id,k: o.name, x, y,props:o.props,turn:o.turn||0, mirror:mirrored(o) });
      else if (L.name === "papan") m.signs.push({ n: o.name, x: x, y: y });
      else if (L.name === "dekor" && o.name !== "plang") m.deco.push({ k: o.name, x: x, y: y });
      else if (L.name === "titik") m[o.name] = { x: x, y: y };
    }),
  );
  // The pantry occupies the open bay west of PST. Footprints drive both drawing and navigation.
  m.props =
    f === 1
      ? [
          { kind: "counter", x: 20.6, y: 22, w: 2.6, d: 0.8 },
          { kind: "bench", x: 23.7, y: 20, w: 0.95, d: 2.1 },
          { kind: "table", x: 22, y: 19.8, w: 0.95, d: 1 },
          { kind: "screen", x: 20.5, y: 17.6, w: 2.3, d: 0.18 },
          { kind: "plant", x: 23.7, y: 17.7, w: 0.68, d: 0.68 },
          { kind: "plant", x: 17.9, y: 22.1, w: 0.68, d: 0.68 },
        ]
      : [{ kind: "plant", x: 15.3, y: 8.2, w: 0.68, d: 0.68 }];
  if (f === 1) {
    m.rooms.push({
      n: "Pantry",
      c: 0xe2d3b8,
      t: "kayu",
      p: [
        [19, 17],
        [24.6, 17],
        [24.6, 22.8],
        [19, 22.8],
      ],
    });
    m.signs.push({ n: "PANTRY", x: 20.5, y: 17.6 });
  }
  // Arrival points sit at the accessible end of each flight.
  m.tangga.x = f === 1 ? 18.4 : 14.6;
  m.tangga.y = f === 1 ? 7.45 : 3.6;
  m.desks.forEach(o=>o.layoutId="desk:"+o.l);
  m.props.forEach((o,i)=>o.layoutId="prop:"+i);
  for(const o of [...m.desks,...m.fur,...m.props]){
    if(isTable(o)) {
      const initial=Array.isArray(o.props)?o.props:undefined;
      o.props=initial || (/^(meja|kubikel)(?!_kosong)/.test(o.k||"") ? ["pc","monitor"] : []);
    }
    Object.assign(o,j.roomLayout?.[o.layoutId]);
    restoreLayout(f,o);
  }
  m.desks = m.desks.filter(o => !o.deleted);
  m.props = m.props.filter(o => !o.deleted);
  D.splice(0, D.length, ...D.filter(d => d.f < f), ...m.desks, ...D.filter(d => d.f > f));
  m.openings=readOpenings(m);
  const config={layoutId:"openings",items:m.openings.items,...j.roomLayout?.openings};
  restoreLayout(f,config);
  m.openings.items=config.items;
  Object.assign(m,cutWalls(m.openings.runs,config.items));
  m.zoneAt=wallZones(m);
  F[f] = m;
}
// Flood fill the floor with doorways closed so adjacent rooms get distinct wall groups.
function wallZones(map) {
  const width=map.W*4,height=map.H*4, cells=new Int32Array(width*height);
  const barriers=[...map.walls,...map.doors];
  for(let j=0;j<height;j++) for(let i=0;i<width;i++) {
    const x=(i+.5)/4,y=(j+.5)/4;
    if(barriers.some(w=>segD(x,y,w)<.18)) cells[j*width+i]=-1;
  }
  let group=0;
  for(let start=0;start<cells.length;start++) {
    if(cells[start]) continue;
    const queue=[start]; cells[start]=++group;
    for(let n=0;n<queue.length;n++) {
      const k=queue[n],col=k%width;
      for(const next of [col?k-1:-1,col<width-1?k+1:-1,k-width,k+width]) {
        if(cells[next]===0){cells[next]=group;queue.push(next);}
      }
    }
  }
  return (x,y)=>cells[Math.floor(y*4)*width+Math.floor(x*4)]||0;
}
function rng(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shc = (c, f) =>
  (Math.min(255, Math.floor(((c >> 16) & 255) * f)) << 16) |
  (Math.min(255, Math.floor(((c >> 8) & 255) * f)) << 8) |
  Math.min(255, Math.floor((c & 255) * f));
// Obelisk Point3D.toGlobalCoordinates, scaled to a 64 x 32 tile; z is measured in pixels.
const iso = (x, y, z = 0) => ({ x: (x - y) * 32, y: (x + y) * 16 - z });
const ST = {
  name: "",
  my: null,
  f: 1,
  x: 20,
  y: 27,
  tg: null,
  sit: false,
  busy: false,
  moving: false,
  dir: "d",
  fl: false,
  onSt: false,
  mode: "",
  path: [],
  cfg: {
    skin: 0xf1c27d,
    hair: 0x2b1d14,
    shirt: 0x2f80ed,
    pants: 0x3b4a63,
    style: 0,
    glasses: false,
  },
};
function segD(px, py, a) {
  const dx = a[2] - a[0],
    dy = a[3] - a[1],
    t = Math.max(
      0,
      Math.min(
        1,
        ((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1),
      ),
    );
  return Math.hypot(px - a[0] - t * dx, py - a[1] - t * dy);
}
function hit(x, y, o) {
  if (o.mirror) [x,y]=[o.x+y-o.y,o.y+x-o.x];
  const e = MF[o.k];
  if(e && !e.col.length)return Math.abs(x-o.x)<.34 && Math.abs(y-o.y)<.34;
  if (!e) return Math.abs(x - o.x) < 0.8 && Math.abs(y - o.y) < 0.6;
  for (const c of e.col)
    if (
      Math.abs(x - o.x - c[0]) < c[2] / 2 + 0.25 &&
      Math.abs(y - o.y - c[1]) < c[3] / 2 + 0.25
    )
      return true;
  return false;
}
function okPos(x, y, dockingDesk = null) {
  const m = F[ST.f];
  if (x < 0.5 || y < 0.5 || x > m.W - 0.5 || y > m.H - 0.5) return false;
  for (const w of m.walls) if (segD(x, y, w) < 0.3) return false;
  for (const d of m.desks) {
    if (hit(x, y, d)) return false;
    if (
      !d.noChair && d !== dockingDesk &&
      Math.hypot(x - d.x - d.s[0], y - d.y - d.s[1]) < 0.38
    )
      return false;
  }
  for (const prop of m.props)
    if (
      Math.abs(x - prop.x) < prop.w / 2 + 0.22 &&
      Math.abs(y - prop.y) < prop.d / 2 + 0.22
    )
      return false;
  for (const o of m.fur) if (hit(x, y, o)) return false;
  for (const o of m.deco)
    if (Math.abs(x - o.x) < 1 && Math.abs(y - o.y) < 0.7) return false;
  return true;
}
function clearSegment(ax, ay, bx, by, dockingDesk = null) {
  const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 0.1));
  for (let i = 1; i <= steps; i++)
    if (
      !okPos(
        ax + ((bx - ax) * i) / steps,
        ay + ((by - ay) * i) / steps,
        dockingDesk,
      )
    )
      return false;
  return true;
}

function findPath(sx, sy, tx, ty, radius = 0, dockingDesk = null) {
  const m = F[ST.f],
    R = 0.5,
    cw = Math.ceil(m.W / R),
    ch = Math.ceil(m.H / R),
    k = (i, j) => j * cw + i,
    ti = Math.round(tx / R),
    tj = Math.round(ty / R);
  const cells = (m.walkable ??= new Map());
  const clear = (i, j) => {
    const cell = k(i, j);
    if (!cells.has(cell)) cells.set(cell, okPos(i * R, j * R));
    return cells.get(cell);
  };
  if (!radius && !clear(ti, tj)) return null;
  const starts = [];
  for (let i = Math.floor(sx / R); i <= Math.ceil(sx / R); i++)
    for (let j = Math.floor(sy / R); j <= Math.ceil(sy / R); j++)
      if (clear(i, j) && clearSegment(sx, sy, i * R, j * R))
        starts.push({ i, j, distance: Math.hypot(sx - i * R, sy - j * R) });
  if (!starts.length) return null;
  const { i: si, j: sj } = starts.sort((a, b) => a.distance - b.distance)[0];
  const edges = (m.walkEdges ??= new Map());
  const edgeClear = (i, j, ni, nj) => {
    const a = k(i, j),
      b = k(ni, nj),
      key = Math.min(a, b) * cw * ch + Math.max(a, b);
    if (!edges.has(key))
      edges.set(key, clearSegment(i * R, j * R, ni * R, nj * R));
    return edges.get(key);
  };
  const visited = new Set();
  const g = new Map([[k(si, sj), 0]]),
    from = new Map(),
    open = [[0, si, sj]];
  while (open.length) {
    open.sort((a, b) => a[0] - b[0]);
    const e = open.shift(),
      i = e[1],
      j = e[2];
    if (visited.has(k(i, j))) continue;
    visited.add(k(i, j));
    if (
      Math.hypot(i - ti, j - tj) <= radius &&
      clear(i, j) &&
      clearSegment(i * R, j * R, tx, ty, dockingDesk)
    ) {
      const p = [];
      let c = k(i, j);
      while (c !== k(si, sj)) {
        p.unshift([(c % cw) * R, Math.floor(c / cw) * R]);
        c = from.get(c);
      }
      if (sx !== si * R || sy !== sj * R) p.unshift([si * R, sj * R]);
      // Remove intermediate grid turns only when the whole shortcut is walkable.
      const route = [];
      let ax = sx,
        ay = sy;
      for (let next = 0; next < p.length; ) {
        let last = next;
        while (last + 1 < p.length && clearSegment(ax, ay, ...p[last + 1]))
          last++;
        route.push(p[last]);
        [ax, ay] = p[last];
        next = last + 1;
      }
      return route;
    }
    for (const d of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      const ni = i + d[0],
        nj = j + d[1];
      if (ni < 0 || nj < 0 || ni >= cw || nj >= ch || !clear(ni, nj)) continue;
      if (!edgeClear(i, j, ni, nj)) continue;
      if (d[0] && d[1] && !(clear(ni, j) && clear(i, nj))) continue;
      const nk = k(ni, nj),
        ng = g.get(k(i, j)) + (d[0] && d[1] ? Math.SQRT2 : 1);
      if (!g.has(nk) || ng < g.get(nk)) {
        g.set(nk, ng);
        from.set(nk, k(i, j));
        open.push([ng + Math.hypot(ni - ti, nj - tj), ni, nj]);
      }
    }
  }
  return null;
}
function standUp() {
  const d = D.find((q) => q.l === ST.my);
  ST.sit = false;
  if (d) {
    const angle = Math.atan2(d.s[1], d.s[0]);
    for (const offset of [0, 0.25, -0.25, 0.5, -0.5, 0.75, -0.75, 1]) {
      const x = ST.x + 0.64 * Math.cos(angle + offset * Math.PI);
      const y = ST.y + 0.64 * Math.sin(angle + offset * Math.PI);
      if (okPos(x, y) && clearSegment(ST.x, ST.y, x, y, d)) {
        ST.x = x;
        ST.y = y;
        break;
      }
    }
  }
}
function poly(g, c, pts, h) {
  g.fillStyle(c, 1);
  g.fillPoints(
    pts.map((p) => {
      const q = iso(p[0], p[1]);
      return { x: q.x, y: q.y - (h || 0) };
    }),
    true,
  );
}
function box(g, x, y, w, d, h, top, l, r, base = 0) {
  const L = [x - w / 2, y + d / 2],
    F = [x + w / 2, y + d / 2],
    R = [x + w / 2, y - d / 2],
    B = [x - w / 2, y - d / 2];
  const s = (P, Q, c) => {
    const p = iso(P[0], P[1], base),
      q = iso(Q[0], Q[1], base);
    g.fillStyle(c, 1);
    g.fillPoints([p, q, { x: q.x, y: q.y - h }, { x: p.x, y: p.y - h }], true);
  };
  s(L, F, l);
  s(F, R, r);
  poly(g, top, [B, R, F, L], h + base);
}
// Reuse one radial texture for furniture and moving avatars in either Phaser renderer.
function shadow(scene, px, py, width, height) {
  const key = "office-contact-shadow";
  if (!scene.textures.exists(key)) {
    const texture = scene.textures.createCanvas(key, 64, 64);
    const ctx = texture.context;
    const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    fade.addColorStop(0, "rgba(15,23,42,.22)");
    fade.addColorStop(0.55, "rgba(15,23,42,.16)");
    fade.addColorStop(1, "rgba(15,23,42,0)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 64, 64);
    texture.refresh();
  }
  return scene.add
    .image(px, py, key)
    .setDisplaySize(width, height)
    .setDepth(0.25);
}

function drawProp(scene, { kind, x, y, w, d,turn=0 }, ghost=false) {
  const g = scene.add.graphics().setDepth(x + y);
  const foot = iso(x, y);
  if(!ghost) shadow(scene, foot.x, foot.y, (w + d) * 34, (w + d) * 14);
  // Child components use the item's axes so rails, seat backs and appliances turn together.
  const block = (cx, cy, width, depth, height, color, base = 0) => {
    const [dx,dy]=quarter(cx-x,cy-y,turn);
    box(
      g,
      x+dx,
      y+dy,
      turn%2?depth:width,
      turn%2?width:depth,
      height,
      color,
      shc(color, 0.83),
      shc(color, 0.66),
      base,
    );
  };
  if(turn%2)[w,d]=[d,w];
  if (kind === "plant") {
    block(x, y, w, d, 13, 0xc68c68);
    const crown = iso(x, y, 14);
    for (const [dx, dy, color] of [
      [-7, -10, 0x52775c],
      [8, -11, 0x67936b],
      [0, -19, 0x497759],
      [-10, -3, 0x87ab79],
      [6, -4, 0x719b68],
    ]) {
      g.fillStyle(color).fillEllipse(crown.x + dx, crown.y + dy, 13, 22);
    }
  } else if (kind === "bench") {
    block(x, y, w, d, 7, 0xa98363);
    block(x, y, w, d, 7, 0x9db3a0, 7);
    block(x+.36,y,.23,d,15,0x819b88,14);
  } else if (kind === "screen") {
    block(x, y, w, d, 26, 0x94a899);
    block(x, y, w + 0.06, d + 0.06, 3, 0xc69f72, 26);
  } else if (kind === "table") {
    block(x, y, 0.38, 0.38, 12, 0x926f51);
    block(x, y, w, d, 3, 0xe8c9a1, 12);
  } else {
    block(x, y, w, d, 21, 0xc39c75);
    block(x, y, w + 0.1, d + 0.1, 3, 0xf0e4cf, 21);
    block(x - 0.65, y, 0.45, 0.43, 10, 0x53615f, 24);
    block(x - 0.65, y + 0.08, 0.24, 0.2, 4, 0xf2e9d9, 24);
  }
  return g;
}

// Paint lettering in the plane of its wall. A horizontal grid axis slopes 1:2 on screen.
function wallLettering(scene,label,x,y,direction,height) {
  const key="wall-type:"+direction+":"+label;
  if(!scene.textures.exists(key)) {
    const width=Math.ceil(label.length*7.2)+6, height=Math.ceil(width/2)+20;
    const tex=scene.textures.createCanvas(key,width*2,height*2);
    const ctx=tex.context;
    ctx.scale(2,2);
    ctx.translate(width/2,height/2);
    ctx.transform(1,direction*.5,0,1,0,0);
    ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font="bold 10px Arial";
    ctx.fillStyle="#344c4c";
    ctx.fillText(label,0,0);
    tex.refresh();
  }
  const p=iso(x,y,height);
  scene.add.image(p.x,p.y,key).setScale(.5).setDepth(x+y+label.length*.115+.18);
}

function drawStaircase(scene, map, floor) {
  const upstairs = floor === 2;
  const x = map.tangga.x, start = 3.3, width = 1.2, run = .4, rise = 4, count = 11;
  const end = start + count * run;
  let mask;
  if (upstairs) {
    const corners = [[x-width/2,start],[x+width/2,start],[x+width/2,end],[x-width/2,end]];
    const well = scene.add.graphics().setDepth(.31);
    poly(well, 0x66584a, corners);
    const stencil = scene.make.graphics({add:false});
    poly(stencil, 0xffffff, corners);
    mask = stencil.createGeometryMask();
    scene.masks.push(mask, stencil);
  }
  for (let i=0; i<count; i++) {
    const y = start + i*run;
    const z = upstairs ? -i*rise : (count-i)*rise;
    const g = scene.add.graphics().setDepth(upstairs ? .32 : x+y+run/2);
    const light = upstairs ? 1-i*.043 : 1;
    box(g,x,y+run/2,width,run,rise,shc(0xd9bc99,light),shc(0xaa896b,light),shc(0x907457,light),z-rise);
    if (mask) g.setMask(mask);
    const rail = upstairs && z+17>0 ? scene.add.graphics().setDepth(x+y+run/2) : g;
    const railX = x + (upstairs ? -.56 : .56);
    const a = iso(railX,y,z+17), b = iso(railX,y+run,z-rise+17);
    rail.lineStyle(2,0x50685e).lineBetween(a.x,a.y,b.x,b.y);
    if (i%3===0) rail.lineBetween(a.x,a.y,a.x,iso(railX,y,z).y);
  }
}

function drawAv(g, c, t, pose) {
  g.clear();
  const sit = pose === "sit",
    w = pose === "walk",
    sw = w ? Math.sin(t / 100) * 4 : 0;
  if (!sit) {
    g.fillStyle(0x334155, 1);
    g.fillRect(-5, -10, 4, 10 + sw / 2);
    g.fillRect(1, -10, 4, 10 - sw / 2);
  }
  g.fillStyle(c.shirt, 1);
  g.fillRoundedRect(-7, -25, 14, 16, 3);
  let ar = [
    [-9, -12 + sw],
    [9, -12 - sw],
  ];
  if (sit) {
    const breath = Math.sin(t/800)*.45;
    ar=[[-5,-14+breath],[5,-14-breath]];
    g.fillStyle(c.pants || 0x334155);
    g.fillRoundedRect(-6,-10,12,6,2);

  }
  g.lineStyle(4, c.shirt, 1);
  ar.forEach((a, i) => g.lineBetween(i ? 7 : -7, -22, a[0], a[1]));
  g.fillStyle(c.skin, 1);
  ar.forEach((a) => g.fillCircle(a[0], a[1], 2.5));

  g.fillStyle(c.skin, 1);
  g.fillCircle(0, -31, 7.5);
  g.fillStyle(c.hair, 1);
  g.slice(0, -31, 8.2, Math.PI, 2 * Math.PI, false);
  g.fillPath();
  if (c.style === 1) {
    g.fillRect(-8.2, -31, 3, 13);
    g.fillRect(5.2, -31, 3, 13);
  }
  if (c.style === 2) g.fillRect(-9, -33, 18, 3);
  g.fillStyle(0x111111, 1);
  g.fillCircle(-2.6, -30, 1);
  g.fillCircle(2.6, -30, 1);
}
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
const SK = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac],
  HR = [0x2b1d14, 0x6b3e1d, 0xc9a227, 0x111111, 0xb83232],
  SH = [0x2f80ed, 0x27ae60, 0xe67e22, 0x9b59b6, 0xe74c3c, 0x34495e];
function guest(n) {
  const h = hash(n);
  return {
    skin: SK[h % 5],
    hair: HR[(h >>> 3) % 5],
    shirt: SH[(h >>> 6) % 6],
    style: (h >>> 9) % 3,
  };
}
const ART = [
  "meja",
  "monitor_mati",
  "monitor_nyala",
  "kursi",
  "av_bayangan",
  "av_kaki",
  "av_badan",
  "av_lengan",
  "av_tangan",
  "av_cangkir",
  "av_kepala_depan",
  "av_kepala_belakang",
  "av_badan_samping",
  "av_kepala_samping",
  "av_kacamata_depan",
  "av_kacamata_samping",
].concat(
  [0, 1, 2].map((i) => "av_rambut_" + i + "_depan"),
  [0, 1, 2].map((i) => "av_rambut_" + i + "_belakang"),
  [0, 1, 2].map((i) => "av_rambut_" + i + "_samping"),
);
let HAS = false;
function mkAv(sc, has) {
  if (!has) {
    const body = sc.add.graphics();
    const sprite = sc.add.container(0, 0, [shadow(sc, 0, 0, 27, 11), body]);
    sprite.dr = (c, t, po) => {
      if (reducedMotion.matches) t = 0;
      drawAv(body, c, t, po);
      body.y = po === "walk" ? -4 * Math.abs(Math.sin(t / 110)) : 0;
      body.scaleY = po === "walk" ? 1 : 1 + 0.015 * Math.sin(t * 0.002);
    };
    return sprite;
  }
  const I = (k, x, y, ox, oy) =>
      sc.add.image(x, y, k).setScale(0.5).setOrigin(ox, oy),
    c = sc.add.container(0, 0),
    oh = 10 / 26;
  const sh = shadow(sc, 0, 0, 27, 11),
    lL = I("av_kaki", -2.8, -9, 0.5, 0),
    lR = I("av_kaki", 2.8, -9, 0.5, 0),
    to = I("av_badan", 0, -9, 0.5, 1),
    tS = I("av_badan_samping", 0, -9, 0.5, 1);
  const arm = (x) => {
    const a = sc.add.container(x, -22),
      sl = I("av_lengan", 0, 0, 0.5, 0),
      ha = I("av_tangan", 0, 11, 0.5, 0.5),
      cu = I("av_cangkir", 1.5, 11, 0.5, 1).setVisible(false);
    a.add([sl, ha, cu]);
    a.sl = sl;
    a.ha = ha;
    a.cu = cu;
    return a;
  };
  const aL = arm(-7.3),
    aR = arm(7.3),
    hF = I("av_kepala_depan", 0, -32, 0.5, oh),
    hB = I("av_kepala_belakang", 0, -32, 0.5, oh),
    hS = I("av_kepala_samping", 0, -32, 0.5, oh),
    hr = [],
    gF = I("av_kacamata_depan", 0, -32, 0.5, oh),
    gS = I("av_kacamata_samping", 0, -32, 0.5, oh);
  [0, 1, 2].forEach((i) =>
    hr.push(
      ["depan", "belakang", "samping"].map((n) =>
        I("av_rambut_" + i + "_" + n, 0, -32, 0.5, oh),
      ),
    ),
  );
  const scarf=sc.add.graphics();
  const hood=sc.add.graphics();
  let scarfColor;
  c.add(
    [sh, lL, lR, to, tS, aL, aR, scarf, hB, hF, hS, hood].concat(hr[0], hr[1], hr[2], [
      gF,
      gS,
    ]),
  );
  c.k = 1;
  const dk = (c, f) =>
      (Math.floor(((c >> 16) & 255) * f) << 16) |
      (Math.floor(((c >> 8) & 255) * f) << 8) |
      Math.floor((c & 255) * f),
    heads = [hF, hB, hS],
    hairs = hr.reduce((a, b) => a.concat(b), []),
    mv = heads.concat(hairs, [gF, gS]);
  let sig = "",
    hv = 0;
  c.dr = (cf, t, po, dir, fl, dt) => {
    if (reducedMotion.matches) t = 0;
    const sit = po === "sit",
      w = po === "walk",
      side = dir === "l" || dir === "r",
      back = dir === "u",

      pa = cf.pants || 0x3b4a63,
      e = 1 - Math.exp(-(dt || 16) / 90),
      ew = 1 - Math.exp(-(dt || 16) / 45),
      sn = Math.sin(t / 110),
      key = [cf.skin, cf.hair, cf.shirt, pa, side].join("/");
    if (key !== sig) {
      sig = key;
      heads.concat(aR.ha).forEach((i) => i.setTint(cf.skin));
      aL.ha.setTint(side ? dk(cf.skin, 0.8) : cf.skin);
      hairs.forEach((i) => i.setTint(cf.hair));
      [to, tS, aR.sl].forEach((i) => i.setTint(cf.shirt));
      aL.sl.setTint(side ? dk(cf.shirt, 0.78) : cf.shirt);
      lL.setTint(side ? dk(pa, 0.65) : pa);
      lR.setTint(pa);
    }
    const kk = c.k || 1;
    c.setScale(((side ? dir === "l" : fl) ? -1 : 1) * kk, kk);
    to.setVisible(!side);
    tS.setVisible(side);
    hF.setVisible(!side && !back);
    hB.setVisible(!side && back && cf.style!==3);
    hS.setVisible(side);
    gF.setVisible(!!cf.glasses && !side && !back);
    gS.setVisible(!!cf.glasses && side);
    const clothKey=[cf.hair,side,back].join("/");
    if(scarfColor!==clothKey) {
      scarfColor=clothKey;
      scarf.clear().fillStyle(cf.hair).fillTriangle(0,-8,-11,17,11,17).fillEllipse(0,1,19,23);
      hood.clear().fillStyle(cf.hair).fillEllipse(0,-6,21,10);
      if(side) hood.fillEllipse(-4,1,13,22).fillTriangle(-9,1,1,3,4,15);
      else if(back) hood.fillEllipse(0,0,21,24);
      else {
        hood.fillEllipse(-8.5,1,5,17);
        hood.fillEllipse(8.5,1,5,17);
      }
    }
    scarf.setVisible(cf.style===3);
    hood.setVisible(cf.style===3);
    hr.forEach((h, i) => {
      const on = cf.style === i;
      h[0].setVisible(on && !side && !back);
      h[1].setVisible(on && !side && back);
      h[2].setVisible(on && side);
    });
    lL.setVisible(true);
    lR.setVisible(true);
    lL.x = side ? -1.4 : -2.8;
    lR.x = side ? 1.4 : 2.8;
    aL.x = side ? -1 : -7.3;
    aR.x = side ? 1 : 7.3;
    let ly = [-9, -9],
      lr = [0, 0],
      lsy = [0.5, 0.5],
      ar = [0, 0],
      ay = [0, 0],
      asy = [1, 1],
      bob = 0,
      tr = 0,
      hrot = 0,
      tsy = 0.5;
    if (w) {
      bob = -Math.abs(sn) * 4;
      if (side) {
        lr = [sn * 0.7, -sn * 0.7];
        ar = [-sn * 0.8, sn * 0.8];
        tr = 0.07;
        hrot = -sn * 0.04;
      } else {
        ly = [-9 - Math.max(0, sn) * 2.4, -9 - Math.max(0, -sn) * 2.4];
        lsy = [
          0.5 * (1 - Math.max(0, sn) * 0.1),
          0.5 * (1 - Math.max(0, -sn) * 0.1),
        ];
        ar = [sn * 0.12, -sn * 0.12];
        ay = [-sn, sn];
        asy = [1 + sn * 0.12, 1 - sn * 0.12];
        tr = sn * 0.05;
        hrot = -sn * 0.05;
      }
    } else if (sit) {
      tsy = 0.5 * (1 + 0.015 * Math.sin(t * 0.002));
      bob = 3;
      const ty = Math.sin(t / 800) * 0.035;
      ar = [-0.55 - ty, 0.55 + ty];
      ly=[-6,-6];
      lsy=[.34,.34];
      lr=side?[-.42,-.35]:[-.12,.12];
    } else {
      const b = Math.sin(t / 600);
      bob = b * 0.5;
      tsy = 0.5 * (1 + b * 0.018);
      hrot = Math.sin(t / 1300) * 0.05;
      ar = [Math.sin(t / 700) * 0.05, -Math.sin(t / 700) * 0.05];
    }
    const ea = w ? ew : e;
    hv += (hrot - hv) * ew;
    [lL, lR].forEach((l, i) => {
      l.rotation += (lr[i] - l.rotation) * ea;
      l.y = ly[i] + bob;
      l.scaleY = lsy[i];
    });
    [aL, aR].forEach((a, i) => {
      a.rotation += (ar[i] - a.rotation) * ea;
      a.y = -22 + bob + ay[i];
      a.scaleY = asy[i];
    });
    [to, tS].forEach((o) => {
      o.y = -9 + bob * 0.6;
      o.rotation = tr;
      o.scaleY = tsy;
    });
    scarf.y=hood.y=-32+bob;
    scarf.rotation=hood.rotation=hv;
    mv.forEach((o) => {
      o.y = -32 + bob;
      o.rotation = hv;
    });
    aR.cu.setVisible(false);
  };
  return c;
}
function face(d) {
  const [dx,dy]=SEAT[d.chairDir]||d.s;
  return {dir:-dx-dy>=0?"d":"u",fl:-dx+dy<0};
}
let S = null;
const JOY = { x: 0, y: 0 };
export const formHasFocus=()=>!!document.querySelector("dialog[open]") || !!document.activeElement?.closest("input,textarea,select,[contenteditable=true]");
class Main extends Phaser.Scene {
  preload() {
    for(const [key,source] of Object.entries(equipment))this.load.svg("tool-"+key,"data:image/svg+xml;base64,"+btoa(source),{scale:3});
    ART.concat(Object.keys(MF)).forEach((k) =>
      this.load.svg(k, "assets/" + k + ".svg", { scale: 2 }),
    );
  }
  create() {
    S = this;
    HAS = ART.every((k) => S.textures.exists(k));
    const d = ST.my && D.find((q) => q.l === ST.my);
    if (d) {
      ST.f = d.f;
      ST.x = d.x + d.s[0];
      ST.y = d.y + d.s[1];
      ST.sit = !d.noChair;
      Object.assign(ST, face(d));
    }
    S.keys=new Set();
    const moves=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];
    const clearKeys=()=>S.keys.clear();
    const keyDown=e=>{
      if(!moves.includes(e.code) || e.ctrlKey || e.metaKey || e.altKey || !S.scene.isActive() ||
         !document.body.classList.contains("vm") || formHasFocus() || edit.active)return;
      e.preventDefault();S.keys.add(e.code);
    };
    const keyUp=e=>S.keys.delete(e.code);
    window.addEventListener("keydown",keyDown);
    window.addEventListener("keyup",keyUp);
    window.addEventListener("blur",clearKeys);
    document.addEventListener("focusin",clearKeys);
    S.events.once("shutdown",()=>{
      window.removeEventListener("keydown",keyDown);window.removeEventListener("keyup",keyUp);
      window.removeEventListener("blur",clearKeys);document.removeEventListener("focusin",clearKeys);
    });
    S.clock = 0;
    S.pan = { x: 0, y: 0 };
    S.input.addPointer(1);
    S.input.on("wheel", (_pointer, _objects, _dx, dy) => {
      S.zoomTarget = Phaser.Math.Clamp(
        S.zoomTarget * Math.exp(-dy * 0.001),
        0.55,
        2,
      );
    });
    S.input.on("pointerdown", (p) => {
      if(edit.active && startDrag(p))return;
      S.dragged = S.input.manager.pointers.filter((p) => p.isDown).length > 1;
      S.pinchDistance = 0;
    });
    S.input.on("pointermove", (p) => {
      if(edit.drag){previewDrag(p);return;}
      const other = S.input.manager.pointers.find((q) => q !== p && q.isDown);
      if (p.isDown && other) {
        const distance = Math.hypot(p.x - other.x, p.y - other.y);
        if (S.pinchDistance && distance)
          S.zoomTarget = Phaser.Math.Clamp(
            (S.zoomTarget * distance) / S.pinchDistance,
            0.55,
            2,
          );
        S.pinchDistance = distance;
        S.dragged = true;
      } else if (p.isDown && p.getDistance() > 8) {
        S.pan.x += (p.x - p.prevPosition.x) / S.cameras.main.zoom;
        S.pan.y += (p.y - p.prevPosition.y) / S.cameras.main.zoom;
        S.dragged = true;
      } else if (!p.isDown) {
        const desk=S.deskAt(p);
        const item=desk?null:pick(p);
        S.hover=desk || (item && isTable(item.o) ? item.o : null);
      }
    });
    S.input.on("gameout", () => (S.hover = null));
    S.input.on("pointerupoutside",cancelDrag);
    S.game.events.on("blur",cancelDrag);
    S.input.on("pointerup", (p) => {
      if(edit.active){finishDrag(p);return;}
      if (S.dragged || p.getDistance() > 8 || ST.busy) return;
      const desk = S.deskAt(p);
      if (desk) {
        if (ST.my === desk.l && !ST.sit) {
          approach(desk);
          return;
        }
        events.dispatchEvent(new CustomEvent("desk", { detail: desk }));
        return;
      }
      if (ST.sit) return;
      const x = (p.worldX / 32 + p.worldY / 16) / 2;
      const y = (p.worldY / 16 - p.worldX / 32) / 2;
      if (okPos(x, y)) {
        ripple(x, y);
        S.destination = null;
        walk(findPath(ST.x, ST.y, x, y));
      }
    });
    S.scale.on("resize", () => S.setZoom());
    S.speed = 0;
    S.build();
  }
  deskAt(p) {
    let front = -Infinity,
      selected = null;
    for (const desk of S.cd || []) {
      for (const sprite of [desk.im, desk.ch]) {
        if (
          sprite &&
          sprite.depth > front &&
          sprite.getBounds().contains(p.worldX, p.worldY)
        ) {
          front = sprite.depth;
          selected = desk;
        }
      }
    }
    return selected;
  }
  setZoom() {
    S.zoomTarget = Math.max(0.9, Math.min(1.3, innerWidth / 900));
  }
  pat(pts, type, col) {
    const xs = pts.map((p) => p[0]),
      ys = pts.map((p) => p[1]),
      x0 = Math.min(...xs),
      x1 = Math.max(...xs),
      y0 = Math.min(...ys),
      y1 = Math.max(...ys);
    const mk = S.make.graphics({ add: false });
    mk.fillStyle(0xffffff, 1);
    mk.fillPoints(
      pts.map((p) => iso(p[0], p[1])),
      true,
    );
    S.masks.push(mk);
    const g = S.add.graphics().setDepth(0.2);
    g.setMask(mk.createGeometryMask());
    const ln = (ax, ay, bx, by) => {
      const a = iso(ax, ay),
        b = iso(bx, by);
      g.lineBetween(a.x, a.y, b.x, b.y);
    };
    if (type === "keramik" || type === "beton") {
      const st = type === "beton" ? 2 : 1;
      g.fillStyle(0xffffff, 0.12);
      for (let x = Math.floor(x0); x < x1; x += st)
        for (let y = Math.floor(y0); y < y1; y += st)
          if ((x / st + y / st) % 2 === 0)
            g.fillPoints(
              [iso(x, y), iso(x + st, y), iso(x + st, y + st), iso(x, y + st)],
              true,
            );
      g.lineStyle(1, shc(col, 0.86), 0.9);
      for (let x = Math.floor(x0); x <= x1; x += st) ln(x, y0, x, y1);
      for (let y = Math.floor(y0); y <= y1; y += st) ln(x0, y, x1, y);
    } else if (type === "kayu") {
      g.lineStyle(1, shc(col, 0.8), 0.9);
      const r = rng(5);
      let i = 0;
      for (let y = y0; y < y1; y += 0.4, i++) {
        ln(x0, y, x1, y);
        for (let x = x0 + r() * 1.2; x < x1; x += 1.4 + r() * 1.4) {
          const a = iso(x, y),
            b = iso(x, y + 0.4);
          g.lineBetween(a.x, a.y, b.x, b.y);
        }
      }
    } else {
      const r = rng(11);
      g.fillStyle(shc(col, 0.9), 0.6);
      for (let i = 0; i < (x1 - x0) * (y1 - y0) * 3; i++) {
        const q = iso(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0));
        g.fillRect(q.x, q.y, 2, 1);
      }
      g.fillStyle(0xffffff, 0.35);
      for (let i = 0; i < (x1 - x0) * (y1 - y0); i++) {
        const q = iso(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0));
        g.fillRect(q.x, q.y, 1, 1);
      }
    }
  }
  build() {
    (S.masks || []).forEach((q) => q.destroy());
    S.masks = [];
    S.children.removeAll(true);
    const f = ST.f,
      m = F[f],
      g = S.add.graphics().setDepth(0),
      rd = rng(f * 77 + 3);
    if (f === 1) {
      poly(g, 0x9ccc7a, [
        [0, 0],
        [m.W, 0],
        [m.W, m.H],
        [0, m.H],
      ]);
      g.fillStyle(0x86bd68, 1);
      for (let i = 0; i < 220; i++) {
        const q = iso(rd() * m.W, rd() * m.H);
        g.fillRect(q.x, q.y, 2.5, 1.5);
      }
      g.fillStyle(0xb4de92, 1);
      for (let i = 0; i < 120; i++) {
        const q = iso(rd() * m.W, rd() * m.H);
        g.fillRect(q.x, q.y - 1, 1.5, 1.5);
      }
      const s = m.spawn;
      poly(g, 0xd9d2c3, [
        [s.x - 1, s.y - 6],
        [s.x + 1, s.y - 6],
        [s.x + 1, m.H],
        [s.x - 1, m.H],
      ]);
      g.lineStyle(1, 0xb4ab9a, 1);
      for (let y = Math.ceil(s.y - 6); y < m.H; y++) {
        const a = iso(s.x - 1, y),
          b = iso(s.x + 1, y);
        g.lineBetween(a.x, a.y, b.x, b.y);
      }
    }
    poly(g, 0xece7dc, m.floor);
    S.pat(m.floor, "beton", 0xece7dc);
    m.rooms.forEach((r) => {
      poly(g, r.c, r.p);
      S.pat(r.p, r.t, r.c);
    });
    g.lineStyle(5, 0x8b5a2b, 1);
    m.doors.forEach((w) => {
      const a = iso(w[0], w[1]),
        b = iso(w[2], w[3]);
      g.lineBetween(a.x, a.y, b.x, b.y);
    });
    S.walls = [];
    S.activeZone=null;
    m.walls.forEach((w) => {
      const L = Math.hypot(w[2] - w[0], w[3] - w[1]),
        n = Math.max(1, Math.ceil(L / 0.75)),
        vert = Math.abs(w[2] - w[0]) <= Math.abs(w[3] - w[1]),
        lux = w[4] === "luar",
        base = lux ? (vert ? 0xcdbda4 : 0xded1bb) : vert ? 0xb9c4d4 : 0xcdd6e3,
        Hh = lux ? 76 : 64;
      for (let k = 0; k < n; k++) {
        const x0 = w[0] + ((w[2] - w[0]) * k) / n,
          y0 = w[1] + ((w[3] - w[1]) * k) / n,
          x1 = w[0] + ((w[2] - w[0]) * (k + 1)) / n,
          y1 = w[1] + ((w[3] - w[1]) * (k + 1)) / n,
          cx = (x0 + x1) / 2,
          cy = (y0 + y1) / 2,
          dp = cx + cy,
          a = iso(x0, y0),
          b = iso(
            x1 + ((w[2] - w[0]) / L) * 0.06,
            y1 + ((w[3] - w[1]) / L) * 0.06,
          ),
          h = S.add.graphics();
        const ft = (t, z) => ({
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t - z,
          }),
          win = m.wins.some((q) => segD(cx, cy, q) < 0.12);
        const band = (low, high, color) => {
          h.fillStyle(color).fillPoints([ft(0,low),ft(1,low),ft(1,high),ft(0,high)],true);
        };
        if (win) {
          band(0,22,base);
          band(22,25,shc(base,1.15));
          band(Hh-16,Hh,base);
          band(Hh-17,Hh-14,shc(base,.72));
        } else {
          band(0,Hh,base);
        }
        band(0,5,shc(base,.68));
        h.lineStyle(3, shc(base, 1.13), 1);
        h.lineBetween(a.x, a.y - Hh, b.x, b.y - Hh);
        shadow(
          S,
          (a.x + b.x) / 2,
          (a.y + b.y) / 2,
          Math.hypot(b.x - a.x, b.y - a.y) + 8,
          8,
        ).setRotation(Math.atan2(b.y - a.y, b.x - a.x));
        h.setDepth(dp + 0.01);
        S.walls.push({g:h, zones:[m.zoneAt(cx+(vert?.35:0),cy+(vert?0:.35)),m.zoneAt(cx-(vert?.35:0),cy-(vert?0:.35))]});
      }
    });
    drawStaircase(S,m,f);
    for (const sign of m.signs) {
      if(sign.n==="PANTRY") wallLettering(S,sign.n,sign.x,sign.y,1,19);
      else {
        const wall=m.walls.reduce((best,w)=>segD(sign.x,sign.y,w)<segD(sign.x,sign.y,best)?w:best);
        const dx=wall[2]-wall[0], dy=wall[3]-wall[1];
        const length=Math.hypot(dx,dy);
        const margin=Math.min(.5,(sign.n.length*3.4+4)/(32*length));
        const along=Phaser.Math.Clamp(((sign.x-wall[0])*dx+(sign.y-wall[1])*dy)/(length*length),margin,1-margin);
        wallLettering(S,sign.n,wall[0]+dx*along,wall[1]+dy*along,dx?1:-1,52);
      }
    }
    for(const item of m.openings.items.filter(o=>o.kind==="door")){
      const run=m.openings.runs[item.run], [x,y,ex,ey]=segment(run,item.offset,item.width);
      const cx=(x+ex)/2,cy=(y+ey)/2,g=S.add.graphics().setDepth(cx+cy+.12);
      const h=run.type==="luar"?76:64;
      for(const [px,py] of [[x,y],[ex,ey]])box(g,px,py,.12,.12,h-18,0xc5af8d,0x866f56,0x725f50);
      box(g,cx,cy,run.horizontal?item.width:.14,run.horizontal?.14:item.width,18,0xdacbb7,0xc8b597,0xa89479,h-18);
      const swing=item.label==="KELUAR" ? -.65 : .65;
      const hinge=iso(x,y), tip=iso(x+(run.horizontal?.25:swing),y+(run.horizontal?swing:.25));
      g.fillStyle(0x947456).fillPoints([hinge,tip,{x:tip.x,y:tip.y-h+20},{x:hinge.x,y:hinge.y-h+20}],true);
      g.fillStyle(0xe9d5a4).fillCircle(tip.x-2,tip.y-22,1.8);
      if(item.label)wallLettering(S,item.label,cx,cy,run.horizontal?1:-1,h-8);
      if(item.label==="KANTOR BPS")wallLettering(S,"KAB. BLORA",cx,cy,run.horizontal?1:-1,h-16);
    }
    const mf = (k) => (MF[k] && S.textures.exists(k) ? MF[k] : null),
      img = (k, x, y, dp) => {
        const q = iso(x, y),
          e = MF[k];
        shadow(S, q.x, q.y, e.w * 0.95, e.w * 0.4);
        return S.add
          .image(q.x, q.y, k)
          .setScale(0.5)
          .setOrigin(e.ox / e.w, e.oy / e.h)
          .setDepth(dp);
      };
    m.deco.forEach((o) => {
      if (S.textures.exists(o.k)) {
        const q = iso(o.x, o.y);
        shadow(S, q.x, q.y, 40, 17);
        S.add
          .image(q.x, q.y, o.k)
          .setScale(0.5)
          .setOrigin(0.5, 68 / 70)
          .setDepth(o.x + o.y);
      }
    });
    m.props.forEach(prop=>{prop.sprite=drawProp(S,prop);drawEquipment(prop);});
    m.fur.forEach((o) => {
      if (mf(o.k)) {
        const sprite=tableImage(o,img);
        o.sprite=sprite;drawEquipment(o);
        if((o.turn||0)>=2 && !Object.hasOwn(plantTypes,o.k) && !/_(N|E|S|W|x|y|k[0-3])$/.test(o.k)) {
          const rearKey="rear-"+o.k;
          if(!S.textures.exists(rearKey)){
            const entry=MF[o.k], tex=S.textures.createCanvas(rearKey,entry.w*2,entry.h*2);
            const ctx=tex.context;
            ctx.drawImage(S.textures.get(o.k).getSourceImage(),0,0,tex.width,tex.height);
            // Repaint the rear panel within the existing asset silhouette.
            ctx.globalCompositeOperation="source-atop";
            ctx.scale(2,2);
            ctx.fillStyle=o.k==="lemari"||o.k.startsWith("rak")?"#9e856c":"#818c91";
            ctx.beginPath();ctx.moveTo(0,entry.h*.20);ctx.lineTo(entry.w*.62,entry.h*.40);
            ctx.lineTo(entry.w*.62,entry.h);ctx.lineTo(0,entry.h);ctx.fill();
            tex.refresh();
          }
          sprite.setTexture(rearKey);
        }
        if(o.mirror) sprite.setScale(-Math.abs(sprite.scaleX),sprite.scaleY);
      }
    });
    S.cd = D.filter((d) => d.f === f);
    S.cd.forEach((d) => {
      const sp = iso(d.x + d.s[0], d.y + d.s[1]),
        p = iso(d.x, d.y),
        fc = face(d),
        sd = d.x + d.s[0] + d.y + d.s[1],
        dk = d.chairDir || (
          Math.abs(d.s[0]) >= Math.abs(d.s[1])
            ? d.s[0] > 0
              ? "E"
              : "W"
            : d.s[1] > 0
              ? "S"
              : "N");
      d.dir = fc.dir;
      d.fl = fc.fl;
      d.g = S.add.graphics().setDepth(d.x + d.y);
      if (!mf(d.k)) {
        shadow(S, p.x, p.y, 60, 26);
        if (!d.noChair) shadow(S, sp.x, sp.y, 30, 14);
      }
      if (mf(d.k)) {
        d.im = tableImage(d,img);
        drawEquipment(d);
        if (!d.noChair && mf("kursi_" + dk))
          d.ch = img(
            "kursi_" + dk,
            d.x + d.s[0],
            d.y + d.s[1],
            dk === "E" || dk === "S" ? sd + 0.5 : sd - 0.3,
          );
      } else if (HAS) {
        if (!d.noChair) d.ch = S.add
          .image(sp.x, sp.y, "kursi")
          .setScale(0.5)
          .setOrigin(0.5, 32 / 44)
          .setDepth(sd - 0.3);
        d.im = S.add
          .image(p.x, p.y, "meja")
          .setScale(0.5)
          .setOrigin(0.5, 36 / 54)
          .setDepth(d.x + d.y);
        const mp = iso(d.x, d.y - 0.2);
        d.mo = S.add
          .image(mp.x, mp.y - 7, "monitor_mati")
          .setScale(0.5)
          .setOrigin(0.5, 33 / 36)
          .setDepth(d.x + d.y + 0.02);
      }
      d.paper=S.add.text(p.x,p.y-21,"",{fontSize:"11px",color:"#452f17",backgroundColor:"#ffedaa",padding:{x:4,y:2},wordWrap:{width:94,useAdvancedWrap:true}}).setOrigin(.5,1).setDepth(d.x+d.y+.1);
      d.av = mkAv(S, HAS).setDepth(sd + 0.35);
      d.av.setPosition(sp.x, sp.y + (d.noChair ? 0 : HAS ? 4 : 6));
      d.t = S.add
        .text(sp.x, sp.y - (HAS ? 64 : 58), "", {
          fontSize: "10px",
          color: "#fff",
          backgroundColor: "#0009",
          padding: { x: 3, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(1000);
    });
    S.bubble=S.add.text(0,0,"",{fontSize:"12px",color:"#fff",backgroundColor:"#234c40",padding:{x:6,y:3}}).setOrigin(.5,1).setDepth(1001);
    const avatarPoint=iso(ST.x,ST.y);
    S.me = mkAv(S, HAS).setPosition(avatarPoint.x,avatarPoint.y);
    S.hover = null;
    S.highlight = S.add.graphics().setDepth(0.29);
    S.pan.x = S.pan.y = 0;
    S.cameras.main.startFollow(S.me, false, 0.1, 0.1);
    S.setZoom();
    S.cameras.main.fadeIn(250);
    S.refresh();
    if(edit.active) editorGrid();
    events.dispatchEvent(new Event("floor"));
  }
  refresh() {
    if (!S.cd) return;
    S.cd.forEach((d) => {
      const mine = ST.my === d.l,
        tk = !!d.o;
      d.g.clear();
      if (d.im) {
        d.im.setTint(mine ? 0x9ec5ff : tk ? 0xd4dae3 : 0xffffff);
        if (d.mo) d.mo.setTexture(tk ? "monitor_nyala" : "monitor_mati");
      } else {
        box(
          d.g,
          d.x,
          d.y,
          1.2,
          0.8,
          14,
          mine ? 0x2f80ed : tk ? 0x8d99a6 : 0xc58b4c,
          mine ? 0x1d5fb8 : 0x6b7280,
          mine ? 0x174a91 : 0x4b5563,
        );
        box(d.g, d.x, d.y - 0.2, 0.5, 0.1, 26, 0x1f2937, 0x111827, 0x0b1220);
      }
      const profile=mine ? ST.cfg : d.cfg;
      const note=profile?.note;
      const message=tk && note?.desk===d.l && note.day===today() ? note.text : "";
      d.paper.setText(message||"").setVisible(!!message);
      d.t.setText([d.o,profile?.status].filter(Boolean).join("\n")).setVisible(tk && !mine);
      d.av.setVisible(tk && !mine);
    });
  }
  sitAt(l) {
    const d = D.find((q) => q.l === l);
    if (!d) return;
    if (d.f !== ST.f) {
      ST.f = d.f;
      S.build();
    }
    ST.sit = false;
    ST.tg = null;
    ST.busy = true;
    S.tweens.add({
      targets: ST,
      x: d.x + d.s[0],
      y: d.y + d.s[1],
      duration: 700,
      onComplete: () => {
        ST.busy = false;
        ST.sit = !d.noChair;
        Object.assign(ST, face(d));
      },
    });
  }
  go() {
    S.destination = null;
    whoosh();
    S.trans = true;
    ST.tg = null;
    ST.path = [];
    const f = ST.f === 1 ? 2 : 1,
      cm = S.cameras.main;
    cm.fadeOut(180, 0, 0, 0);
    cm.once("camerafadeoutcomplete", () => {
      const t = F[f].tangga;
      ST.f = f;
      ST.x = t.x;
      ST.y = t.y;
      ST.onSt = true;
      ST.sit = false;
      S.build();
      S.trans = false;
    });
  }
  update(_time, dt) {
    dt = Math.min(dt, 50);
    S.clock += dt;
    const time = S.clock;
    const camera = S.cameras.main;
    const damping = 1 - Math.exp((-10 * Math.min(dt, 50)) / 1000);
    camera.setZoom(camera.zoom + (S.zoomTarget - camera.zoom) * damping);
    camera.setFollowOffset(S.pan.x, S.pan.y);
    camera.setLerp(damping, damping);
    if (edit.active || formHasFocus()) {
      S.drawOccupants(time,dt);
      return;
    }
    S.highlight.clear();
    if (S.hover) {
      const { x, y } = S.hover;
      S.highlight
        .fillStyle(0x3a895d, 0.48)
        .fillPoints(
          [iso(x - 1, y), iso(x, y - 1), iso(x + 1, y), iso(x, y + 1)],
          true,
        );
    }
    let vx=0,vy=0;
    const keys=S.keys;
    if(keys.has("ArrowUp")||keys.has("KeyW")){vx--;vy--;}
    if(keys.has("ArrowDown")||keys.has("KeyS")){vx++;vy++;}
    if(keys.has("ArrowLeft")||keys.has("KeyA")){vx--;vy++;}
    if(keys.has("ArrowRight")||keys.has("KeyD")){vx++;vy--;}
    if (JOY.x || JOY.y) {
      vx += JOY.x + JOY.y;
      vy += JOY.y - JOY.x;
    }
    if (vx || vy) S.destination = null;
    if (ST.sit && (vx || vy)) standUp();
    if (!ST.sit) {
      if (!(vx || vy) && ST.tg) {
        const dx = ST.tg.x - ST.x,
          dy = ST.tg.y - ST.y,
          m = Math.hypot(dx, dy);
        if (m < 0.002) {
          const n = ST.path && ST.path.shift();
          ST.tg = n ? { x: n[0], y: n[1] } : null;
        } else {
          vx = dx / m;
          vy = dy / m;
        }
      } else if (vx || vy) {
        ST.tg = null;
        ST.path = [];
      }
      const m = Math.hypot(vx, vy);
      ST.moving = false;
      if (m > 0 && !ST.busy && !S.trans) {
        const remaining =
          ST.tg && !ST.path.length
            ? Math.hypot(ST.tg.x - ST.x, ST.tg.y - ST.y)
            : Infinity;
        const desired = Math.min(3.6, Math.sqrt(18 * remaining));
        S.speed += (desired - S.speed) * (1 - Math.exp(-dt / 90));
        const sp =
            Math.min(
              ST.tg ? Math.hypot(ST.tg.x - ST.x, ST.tg.y - ST.y) : Infinity,
              (S.speed * dt) / 1000,
            ) / m,
          nx = ST.x + vx * sp,
          ny = ST.y + vy * sp;
        let mv = false;
        if (ST.tg && clearSegment(ST.x, ST.y, nx, ny)) {
          ST.x = nx;
          ST.y = ny;
          mv = true;
        } else if (nx !== ST.x && okPos(nx, ST.y)) {
          ST.x = nx;
          mv = true;
        }
        if (ny !== ST.y && okPos(ST.x, ny)) {
          ST.y = ny;
          mv = true;
        }
        ST.moving = mv;
        if (!mv) {
          ST.tg = null;
          ST.path = [];
        } else {
          const sx = (vx - vy) * 32,
            sy = (vx + vy) * 16;
          ST.dir =
            Math.abs(sx) > Math.abs(sy) * 1.3
              ? sx > 0
                ? "r"
                : "l"
              : sy > 0
                ? "d"
                : "u";
          ST.fl = false;
        }
      }
    }
    if (!ST.moving && !ST.tg) S.speed = 0;
    const target = S.destination;
    if (
      target &&
      !ST.tg &&
      !ST.busy &&
      ST.my === target.l &&
      !ST.sit &&
      Math.hypot(ST.x - target.x - target.s[0], ST.y - target.y - target.s[1]) <
        1.7
    ) {
      S.destination = null;
      S.sitAt(target.l);
    }
    const ts = F[ST.f].tangga,
      ds = Math.hypot(ST.x - ts.x, ST.y - ts.y);
    if (ds > 2.2) ST.onSt = false;
    else if (
      ds < 0.9 &&
      !S.destination &&
      !ST.onSt &&
      !ST.sit &&
      !ST.busy &&
      !S.trans
    )
      S.go();
    if (ST.moving && !ST.sit) {
      const sg = Math.sin(time / 110) > 0;
      if (sg !== S.sg) {
        S.sg = sg;
        stepSnd(ST.f === 1 && ST.y > 23.6 ? "g" : "t");
      }
    }
    S.drawOccupants(time,dt);
    events.dispatchEvent(new Event("frame"));
  }
  drawOccupants(time,dt) {
    const p = iso(ST.x, ST.y);
    S.me
      .setPosition(p.x, p.y + (ST.sit && HAS ? 4 : 0))
      .setDepth(ST.x + ST.y + 0.2);
    S.bubble.setText(ST.cfg.status||"").setVisible(!!ST.cfg.status).setPosition(p.x,p.y-52);
    S.me.dr(
      ST.cfg,
      time,
      ST.sit ? "sit" : ST.moving ? "walk" : "idle",
      ST.dir,
      ST.fl,
      dt,
    );
    const floor=F[ST.f], zone=floor.zoneAt(ST.x,ST.y);
    if(zone!==S.activeZone){
      S.activeZone=zone;
      const indoors=zone>0 && zone!==floor.zoneAt(.5,.5);
      for(const wall of S.walls) wall.g.setAlpha(indoors && wall.zones.includes(zone) ? .35 : 1);
    }
    for (const desk of S.cd) {
      if (desk.av.visible) {
        desk.av.dr(desk.cfg || guest(desk.o), time + hash(desk.l) % 7000,
          desk.noChair ? "idle" : "sit", desk.dir, desk.fl, dt);
      }
    }
  }
}
class Prev extends Phaser.Scene {
  preload() {
    ART.forEach((k) => this.load.svg(k, "assets/" + k + ".svg", { scale: 2 }));
  }
  create() {
    const has = ART.every((k) => this.textures.exists(k)),
      g = this.add.graphics();
    g.fillStyle(0x000000, 0.16);
    g.fillEllipse(110, 200, 120, 30);
    this.av = mkAv(this, has).setPosition(110, 200);
    this.av.k = 4;
    this.dir = "d";
    this.po = "idle";
  }
  update(_time, dt) {
    this.clock = (this.clock || 0) + Math.min(dt, 50);
    this.av.dr(ST.cfg, this.clock, this.po, this.dir, false, dt);
  }
}

function walk(path) {
  ST.path = path || [];
  const next = ST.path.shift();
  ST.tg = next ? { x: next[0], y: next[1] } : null;
}

function ripple(x, y) {
  const p = iso(x, y);
  const ring = S.add
    .ellipse(p.x, p.y, 28, 14)
    .setStrokeStyle(2, 0x297450)
    .setDepth(0.3);
  S.tweens.add({
    targets: ring,
    scaleX: 2,
    scaleY: 2,
    alpha: 0,
    duration: 420,
    onComplete: () => ring.destroy(),
  });
}

export function approach(desk) {
  if (!S || desk.f !== ST.f) return;
  S.beforeReservation = { x: ST.x, y: ST.y, f: ST.f };
  ripple(desk.x, desk.y);
  // Route to a walkable cell beside the chair before the final seating animation.
  const x = desk.x + desk.s[0],
    y = desk.y + desk.s[1];
  const path = findPath(ST.x, ST.y, x, y, 2.5, desk);
  S.destination = path ? desk : null;
  walk(path);
}

export function stopApproach(rollback = false) {
  if (!S) return;
  S.destination = null;
  if (rollback && S.beforeReservation?.f === ST.f)
    Object.assign(ST, S.beforeReservation);
  S.beforeReservation = null;
  S.tweens.killTweensOf(ST);
  ST.busy = false;
  walk(null);
}

export async function loadMaps() {
  const json = async (path) => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path);
    return response.json();
  };
  const [manifest, first, second] = await Promise.all([
    json("assets/manifest.json"),
    json("maps/lantai1.json"),
    json("maps/lantai2.json"),
  ]);
  MF = manifest;
  parseMap(first, 1);
  parseMap(second, 2);
  Object.assign(ST, F[1].spawn);
}
export { ST, D, F, S, JOY, Main, Prev, face, iso, standUp };
const edit = {active:false,selected:null,drag:null};
export const editing = () => edit.active;
const isTable = o => !!o.l || /^(meja|kubikel|rak_meja)/.test(o.k||"") || ["table","counter"].includes(o.kind);
function quarter(x,y,n){
  for(let i=0;i<n%4;i++) [x,y]=[-y,x];
  return [x,y];
}
function surfaceKey(o){
  if(!isTable(o))return o.k;
  if(o.k.startsWith("kubikel"))return o.k.replace(/^kubikel(?:_kosong)?/,"kubikel_kosong");
  if(/^meja.*_[NESW]$/.test(o.k))return "meja_kosong_"+o.k.at(-1);
  return o.k;
}
// Preserve small and wide desk footprints when replacing baked-in electronics.
function tableImage(o,create){
  const key=surfaceKey(o), sprite=create(key,o.x,o.y,o.x+o.y);
  if(key!==o.k && o.k.startsWith("meja")){
    const projected=key=>MF[key].col[0].slice(2).reduce((sum,n)=>sum+n,0);
    sprite.setScale(.5*projected(o.k)/projected(key),.5);
  }
  return sprite;
}
// Mount devices on slots in the horizontal plane, not at fixed screen offsets.
function drawEquipment(o){
  if(!o.props?.length)return;
  const col=MF[o.k]?.col?.[0] || [0,0,o.w||1,o.d||1];
  const azimuth=o.k?.match(/_([NESW])$/)?.[1];
  const turn=azimuth?"NESW".indexOf(azimuth):o.k?.endsWith("_y")?1:o.k?.includes("_k")?Number(o.k.at(-1)):o.turn||0;
  const slots=[[-.31,-.24],[0,-.24],[.31,-.24],[-.31,.24],[0,.24],[.31,.24]];
  const devices=Object.keys(labels).filter(k=>o.props.includes(k));
  const mounted=devices.includes("monitor") && devices.includes("webcam");
  const height=o.kind==="counter"?24:o.kind==="table"?15:17;
  let monitor, index=0;
  for(const key of devices){
    let anchor;
    if(key==="webcam" && mounted)anchor={x:monitor.x,y:monitor.y-monitor.size*.48+3};
    else{
      const [dx,dy]=quarter(...slots[index++],turn);
      anchor=iso(o.x+col[0]+dx*col[2],o.y+col[1]+dy*col[3],height);
    }

    const size=key==="webcam"?9:Math.min(24,(col[2]+col[3])*(devices.length>3?6:8));
    if(key==="monitor")monitor={...anchor,size};
    S.add.image(anchor.x,anchor.y,"tool-"+key).setDisplaySize(size,size)
      .setOrigin(.5,.8).setDepth(o.x+o.y+.025+(anchor.y-iso(o.x,o.y).y)*.0001+(key==="webcam"?.01:0));
  }
}
function entries(){
  const map=F[ST.f];
  return [...map.desks.flatMap(o=>o.noChair ? [{o,chair:false}] : [{o,chair:false},{o,chair:true}]),...map.fur.concat(map.props).map(o=>({o,chair:false}))];
}
function centre({o,chair}){return chair?[o.x+o.s[0],o.y+o.s[1]]:[o.x,o.y];}
function bounds({o,chair}){
  const rects=chair?[[0,0,.6,.6]]:MF[o.k]?.col;
  const list=rects?.length?rects:[[0,0,o.w||.6,o.d||.6]];
  const [x,y]=centre({o,chair});
  return list.map(([dx,dy,w,d])=>o.mirror?[x+dy,y+dx,d,w]:[x+dx,y+dy,w,d]);
}
function inPolygon(x,y,polygon){
  let inside=false;
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [a,b]=polygon[i],[c,d]=polygon[j];
    if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
  }
  return inside;
}
function valid(entry,patch){
  const map=F[ST.f],o={...entry.o,...patch};
  const test=bounds({o,chair:entry.chair});
  if(o.s && !o.noChair && !entry.chair)test.push(...bounds({o,chair:true}));
  const obstacles=entries().filter(e=>e.o!==entry.o || (entry.chair && !e.chair)).flatMap(bounds);
  obstacles.push([map.tangga.x,5.5,1.2,4.4],[ST.x,ST.y,.45,.45]);
  for(const [x,y,w,d] of test){
    const left=x-w/2,right=x+w/2,top=y-d/2,bottom=y+d/2;
    if(![[left,top],[right,top],[left,bottom],[right,bottom]].every(([a,b])=>inPolygon(a,b,map.floor)))return false;
    // Tiled walls and door thresholds follow the two grid axes.
    if([...map.walls,...map.doors].some(([a,b,c,e])=>Math.max(a,c)>=left && Math.min(a,c)<=right && Math.max(b,e)>=top && Math.min(b,e)<=bottom))return false;
    if(obstacles.some(([a,b,c,e])=>Math.abs(a-x)<(w+c)/2-.005 && Math.abs(b-y)<(d+e)/2-.005))return false;
  }
  return true;
}
function emitSelection(){
  const s=edit.selected;
  events.dispatchEvent(new CustomEvent("editselection",{detail:s?{key:entryKey(s),name:entryName(s),table:!s.chair&&isTable(s.o),props:s.o.props||[]}:null}));
}
const entryKey = ({o,chair}) => o.layoutId + (chair ? "/chair" : "");
const entryName = ({o,chair}) => chair ? "Kursi " + o.l : o.l || (o.k || o.kind).replaceAll("_"," ");
export const furnitureChoices = () => entries().map(e => [entryKey(e),entryName(e)]);
export function selectFurniture(key) {
  if (!editing()) return;
  cancelDrag();
  edit.selected = entries().find(e => entryKey(e) === key) || null;
  emitSelection();
}
function editorGrid(){
  const m=F[ST.f],g=S.add.graphics().setDepth(.28);
  S.editGrid=g;g.lineStyle(1,0x408763,.4);
  for(let x=0;x<m.W;x++)for(let y=0;y<m.H;y++)if(inPolygon(x+.5,y+.5,m.floor)){
    g.strokePoints([iso(x,y),iso(x+1,y),iso(x+1,y+1),iso(x,y+1)],true);
  }
}
export function setEditMode(on){
  if(!S?.me || (on && (!isLayoutAdmin()||ST.busy||S.trans)))return false;
  cancelDrag();edit.active=on;edit.selected=null;emitSelection();walk(null);S.destination=null;S.hover=null;
  if(on)editorGrid();else S.editGrid?.destroy();
  return true;
}
export function editFloor(){
  if(!edit.active)return;
  cancelDrag();edit.selected=null;emitSelection();
  ST.f=3-ST.f;Object.assign(ST,F[ST.f].tangga);ST.onSt=true;ST.sit=false;S.build();
}
function pick(p){
  return entries().map(e=>{
    const sprite=e.chair?e.o.ch:e.o.im||e.o.sprite;
    if(!sprite)return null;
    const pt=iso(...centre(e));
    const rect=sprite.getBounds?.()||new Phaser.Geom.Rectangle(pt.x-(e.o.w+e.o.d)*16,pt.y-45,(e.o.w+e.o.d)*32,60);
    return rect.contains(p.worldX,p.worldY)?{...e,sprite}:null;
  }).filter(Boolean).sort((a,b)=>b.sprite.depth-a.sprite.depth)[0];
}
const gridPoint=p=>[(p.worldY/16+p.worldX/32)/2,(p.worldY/16-p.worldX/32)/2];
function startDrag(p){
  cancelDrag();edit.selected=pick(p);emitSelection();
  if(!edit.selected)return false;
  const [x,y]=centre(edit.selected),[a,b]=gridPoint(p);
  edit.drag={pointer:p.id,x,y,a,b};return true;
}
function movePatch(entry,x,y){return entry.chair?{s:[x-entry.o.x,y-entry.o.y]}:{x,y};}
function previewDrag(p){
  const drag=edit.drag,s=edit.selected;
  if(p.id!==drag.pointer || p.getDistance()<4)return;
  const [a,b]=gridPoint(p),x=Math.round((drag.x+a-drag.a)*4)/4,y=Math.round((drag.y+b-drag.b)*4)/4;
  if(drag.lastX===x && drag.lastY===y)return;
  drag.lastX=x;drag.lastY=y;
  drag.patch=movePatch(s,x,y);drag.ok=valid(s,drag.patch);
  drag.tile?.destroy();drag.ghost?.destroy();
  const color=drag.ok?0x78c997:0xe98579;
  drag.tile=S.add.graphics().setDepth(1002).fillStyle(color,.5);
  const candidate={...s.o,...drag.patch};
  const footprint=bounds({o:candidate,chair:s.chair});
  if(candidate.s && !candidate.noChair && !s.chair)footprint.push(...bounds({o:candidate,chair:true}));
  for(const [cx,cy,w,d] of footprint){
    drag.tile.fillPoints([iso(cx-w/2,cy-d/2),iso(cx+w/2,cy-d/2),iso(cx+w/2,cy+d/2),iso(cx-w/2,cy+d/2)],true);
  }
  const pt=iso(x,y),src=s.sprite;
  drag.ghost=s.o.kind?drawProp(S,{...s.o,x,y},true):S.add.image(pt.x,pt.y,src.texture.key)
    .setOrigin(src.originX,src.originY).setScale(src.scaleX,src.scaleY).setTint(color);
  drag.ghost.setDepth(1003).setAlpha(.65);
}
function cancelDrag(){edit.drag?.tile?.destroy();edit.drag?.ghost?.destroy();edit.drag=null;}
function finishDrag(p){
  const drag=edit.drag;if(!drag||p.id!==drag.pointer)return;
  if(p.getDistance()>=4)previewDrag(p);
  cancelDrag();if(drag.x===drag.lastX && drag.y===drag.lastY)return;
  if(drag.patch && drag.ok)commitEdit(drag.patch);
  else if(drag.patch)events.dispatchEvent(new CustomEvent("editmessage",{detail:"Posisi terhalang atau di luar lantai."}));
}
function commitEdit(patch){
  const s=edit.selected;
  if(!s || Object.entries(patch).every(([k,v])=>JSON.stringify(s.o[k])===JSON.stringify(v)))return;
  try{storeLayout(ST.f,s.o.layoutId,patch,F[ST.f].source,MF);}catch{events.dispatchEvent(new CustomEvent("editmessage",{detail:"Tata letak gagal disimpan."}));return;}
  Object.assign(s.o,patch);
  if(ST.sit && ST.my===s.o.l){ST.x=s.o.x+s.o.s[0];ST.y=s.o.y+s.o.s[1];Object.assign(ST,face(s.o));}
  const m=F[ST.f];m.walkable?.clear();m.walkEdges?.clear();
  const pan={...S.pan},zoom=S.zoomTarget;
  S.build();Object.assign(S.pan,pan);S.zoomTarget=zoom;emitSelection();
  events.dispatchEvent(new Event("layoutchange"));
}
export function rotateSelection(){
  const s=edit.selected;if(!edit.active||!s)return;
  const o=s.o,dirs="NESW",next=d=>dirs[(dirs.indexOf(d)+1)%4];
  let patch={turn:((o.turn||0)+1)%4};
  if(s.chair){
    const [x,y]=o.s;const direction=Math.abs(x)>=Math.abs(y)?(x>0?"E":"W"):(y>0?"S":"N");
    patch={chairDir:next(o.chairDir||direction)};
  } else{
    if(o.k){
      if(/_[NESW]$/.test(o.k))patch.k=o.k.slice(0,-1)+next(o.k.at(-1));
      else if(/_k[0-3]$/.test(o.k))patch.k=o.k.slice(0,-1)+(Number(o.k.at(-1))+1)%4;
      else if(/_[xy]$/.test(o.k))patch.k=o.k.slice(0,-1)+(o.k.endsWith("x")?"y":"x");
      else patch.mirror=!o.mirror;
    } else {patch.w=o.d;patch.d=o.w;}
    if(o.s){patch.s=quarter(...o.s,1);if(o.chairDir)patch.chairDir=next(o.chairDir);}
  }
  if(s.chair || valid(s,patch))commitEdit(patch);else events.dispatchEvent(new CustomEvent("editmessage",{detail:"Ruang untuk memutar objek belum cukup."}));
}
export function setDeskTools(props){
  const s=edit.selected;if(edit.active && s && !s.chair && isTable(s.o))commitEdit({props:Object.keys(labels).filter(k=>props.includes(k))});
}

export function applyOpening(item){
  const map=F[ST.f],{runs,items}=map.openings;
  if(!editing() || !isLayoutAdmin() || !fitsOpening(runs,items,item))return false;
  if (items.some(o=>o.id===item.id && o.run===item.run && o.offset===item.offset)) return false;
  const updated=items.some(o=>o.id===item.id)?items.map(o=>o.id===item.id?item:o):[...items,item];
  storeLayout(ST.f,"openings",{items:updated});
  reloadFloor();
  return true;
}

function reloadFloor(selectedKey) {
  const pan={...S.pan}, zoom=S.zoomTarget;
  cancelDrag();
  walk(null);
  S.destination=null;
  parseMap(F[ST.f].source, ST.f);
  const seat=F[ST.f].desks.find(d=>d.l===ST.my);
  if (ST.sit) {
    if (seat && !seat.noChair) Object.assign(ST,{x:seat.x+seat.s[0],y:seat.y+seat.s[1]},face(seat));
    else ST.sit=false;
  }
  S.build();
  Object.assign(S.pan,pan);
  S.zoomTarget=zoom;
  selectFurniture(selectedKey);
  events.dispatchEvent(new Event("layoutchange"));
}

export function deleteFurniture() {
  const s=edit.selected;
  if (!editing() || !s) return;
  try {
    storeLayout(ST.f,s.o.layoutId,s.chair?{noChair:true}:{deleted:true},F[ST.f].source,MF);
    reloadFloor();
    events.dispatchEvent(new CustomEvent("editmessage",{detail:entryName(s)+" dihapus."}));
  } catch { events.dispatchEvent(new CustomEvent("editmessage",{detail:"Objek gagal dihapus."})); }
}

export function deleteOpening(id) {
  const items=F[ST.f].openings.items;
  if (!editing() || !items.some(o=>o.id===id)) return false;
  storeLayout(ST.f,"openings",{items:items.filter(o=>o.id!==id)});
  reloadFloor();
  return true;
}

export function undoEdit() {
  if (!editing()) return false;
  try {
    if (!undoLayout(ST.f)) return false;
    reloadFloor();
    events.dispatchEvent(new CustomEvent("editmessage",{detail:"Perubahan terakhir di lantai ini diurungkan."}));
    return true;
  } catch (e) {
    emitSelection();
    events.dispatchEvent(new CustomEvent("editmessage",{detail:e.message}));
    return false;
  }
}

export const plantTypes = {palem:"Palem",lidah_mertua:"Lidah mertua",monstera:"Monstera"};
export const manifest = () => MF;
export const addPlant = (name) => addItem(name, plantTypes[name]);
export function addItem(name, label) {
  if (!editing() || !Object.hasOwn(MF,name)) return;
  // Find a free tile near the center of the current view, including after a pan.
  const camera=S.cameras.main, center=camera.getWorldPoint(camera.width/2,camera.height/2);
  const [cx,cy]=gridPoint({worldX:center.x,worldY:center.y});
  const m=F[ST.f], tiles=[];
  for (let x=1;x<m.W;x++) for (let y=1;y<m.H;y++) tiles.push({x,y});
  tiles.sort((a,b)=>Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy));
  const pos=tiles.find(p=>valid({o:{k:name,...p},chair:false},{}));
  if (!pos) {events.dispatchEvent(new CustomEvent("editmessage",{detail:"Tidak ada ruang kosong di sekitar tampilan. Geser kamera lalu coba lagi."}));return;}
  try {
    const id=insertFurniture(ST.f,m.source,MF,name,pos.x,pos.y);
    reloadFloor(id);
    events.dispatchEvent(new CustomEvent("editmessage",{detail:(label||name.replaceAll("_"," "))+" ditambahkan. Seret untuk memindahkannya."}));
  } catch {events.dispatchEvent(new CustomEvent("editmessage",{detail:"Objek gagal ditambahkan."}));}
}
