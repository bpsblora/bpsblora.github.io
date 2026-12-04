import { isLayoutAdmin, readLayout } from "./api.js";
import { decorKey, furnitureLayer, mirrored, orientations } from "./decor.js";

const $ = (id) => document.getElementById(id);
const svg = $("scene"),
  ns = "http://www.w3.org/2000/svg";
const iso = (x, y) => [(x - y) * 32, (x + y) * 16];
const formatName = (k) =>
  k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
const layer = (map, name) => map.layers.find((l) => l.name === name).objects;
function shape(tag, attrs, parent = svg) {
  const el = document.createElementNS(ns, tag);
  for (const [name, value] of Object.entries(attrs))
    el.setAttribute(name, value);
  parent.append(el);
  return el;
}
let manifest,
  maps,
  floor = 1,
  selected = null,
  drag = null;
const drafts = {},
  dirty = new Set();
const history = {1:[],2:[]}, saved = {};
const objects = () => drafts[floor];
const active = () => objects().find((o) => o.id === selected);
function remember() {
  const stack=history[floor];
  stack.push({objects:structuredClone(objects()),selected});
  if(stack.length>60)stack.shift();
}
function undo() {
  if(drag)return;
  const last=history[floor].pop();
  if(!last)return;
  drafts[floor]=last.objects;
  selected=last.selected;
  if(JSON.stringify(objects())===saved[floor])dirty.delete(floor);
  else dirty.add(floor);
  refresh();
  status(dirty.has(floor)?"Perubahan diurungkan · belum disimpan":"Tata letak tersimpan dipulihkan");
}
function status(text) {
  $("status").textContent = text;
}
function mark() {
  dirty.add(floor);
  status("Perubahan lantai " + floor + " belum disimpan");
}
function options(select, entries, value) {
  select.replaceChildren(
    ...entries.map(([key, text]) => new Option(text, key)),
  );
  select.value = String(value);
}
function controls() {
  $("undo").disabled=!history[floor].length;
  const o = active();
  options(
    $("items"),
    [
      ["", "Pilih objek"],
      ...objects().map((i) => [i.id, formatName(i.name) + " · " + i.id]),
    ],
    o?.id ?? "",
  );
  $("properties").disabled = !o;
  if (!o) {
    $("angle").replaceChildren();
    $("x").value = $("y").value = "";
    return;
  }
  const dirs = orientations(o.name, manifest);
  options(
    $("angle"),
    dirs.map((d, i) => [i, d[2]]),
    dirs.findIndex(([key, flip]) => key === o.name && flip === !!mirrored(o)),
  );
  $("x").value = +(o.x / 32).toFixed(3);
  $("y").value = +(o.y / 32).toFixed(3);
}
function render() {
  const map = maps[floor];
  svg.replaceChildren();
  const points = (o) =>
    (o.polygon || o.polyline)
      .map((p) => iso((o.x + p.x) / 32, (o.y + p.y) / 32).join(","))
      .join(" ");
  const outline = layer(map, "lantai")[0];
  const vertices = outline.polygon.map((p) =>
    iso((outline.x + p.x) / 32, (outline.y + p.y) / 32),
  );
  const xs = vertices.map((p) => p[0]),
    ys = vertices.map((p) => p[1]);
  svg.setAttribute(
    "viewBox",
    [
      Math.min(...xs) - 80,
      Math.min(...ys) - 90,
      Math.max(...xs) - Math.min(...xs) + 160,
      Math.max(...ys) - Math.min(...ys) + 150,
    ].join(" "),
  );
  shape("polygon", {
    points: points(outline),
    fill: "#faf7ed",
    stroke: "#a0ac9a",
  });
  for (const room of layer(map, "ruang"))
    shape("polygon", {
      points: points(room),
      fill:
        room.properties?.find((p) => p.name === "warna")?.value || "#dddacb",
    });
  for (const wall of layer(map, "dinding"))
    shape("polyline", {
      points: points(wall),
      fill: "none",
      stroke: "#728079",
      "stroke-width": 4,
    });
  const layout=readLayout(floor);
  const desks = layer(map, "meja").flatMap((o) => {
    const id="desk:"+o.name, patch={...map.roomLayout?.[id],...layout[id]};
    return patch.deleted ? [] : [{
    ...o,
    x:patch.x===undefined?o.x:patch.x*32,
    y:patch.y===undefined?o.y:patch.y*32,
    name: patch.k || o.properties?.find((p) => p.name === "gambar")?.value,
    fixed: true,
  }];});
  const sprites = [...desks, ...objects()].sort(
    (a, b) => a.x + a.y - b.x - b.y,
  );
  for (const o of sprites) {
    const art = manifest[o.name];
    if (!art) continue;
    const [x, y] = iso(o.x / 32, o.y / 32);
    const group = shape("g", {
      transform:
        "translate(" +
        x +
        " " +
        y +
        ") scale(" +
        (mirrored(o) ? -1 : 1) +
        " 1)",
    });
    if (!o.fixed) group.dataset.id = o.id;
    if (!o.fixed && o.id === selected)
      shape(
        "ellipse",
        {
          cx: 0,
          cy: 0,
          rx: art.w * 0.6,
          ry: art.w * 0.27,
          fill: "#d9f1c9",
          stroke: "#28774e",
          "stroke-width": 3,
        },
        group,
      );
    shape(
      "image",
      {
        x: -art.ox,
        y: -art.oy,
        width: art.w,
        height: art.h,
        href: "assets/" + o.name + ".svg",
        opacity: o.fixed ? 0.68 : 1,
      },
      group,
    );
  }
}
function refresh() {
  controls();
  render();
}
function grid(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    svg.getScreenCTM().inverse(),
  );
  return [(p.y / 16 + p.x / 32) / 2, (p.y / 16 - p.x / 32) / 2];
}
function move(x, y) {
  const map = maps[floor],
    o = active();
  if (!o || !Number.isFinite(x) || !Number.isFinite(y)) return;
  const px=Math.round(Math.min(map.width - 0.5, Math.max(0.5, x)) * 8) * 4;
  const py=Math.round(Math.min(map.height - 0.5, Math.max(0.5, y)) * 8) * 4;
  if(o.x===px && o.y===py)return;
  if(!drag?.changed)remember();
  if(drag)drag.changed=true;
  o.x=px;o.y=py;
  mark();
  refresh();
}
svg.onpointerdown = (e) => {
  const id = e.target.closest("[data-id]")?.dataset.id;
  if (id === undefined) return;
  selected = Number(id);
  const [x, y] = grid(e);
  drag = {
    pointer: e.pointerId,
    dx: active().x / 32 - x,
    dy: active().y / 32 - y,
  };
  svg.setPointerCapture(e.pointerId);
  refresh();
};
svg.onpointermove = (e) => {
  if (drag?.pointer === e.pointerId) {
    const [x, y] = grid(e);
    move(x + drag.dx, y + drag.dy);
  }
};
svg.onlostpointercapture = () => {
  drag = null;
};
function bind() {
  $("undo").onclick=undo;
  window.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase()==="z" && !e.target.closest("input,textarea,[contenteditable=true]")){
      e.preventDefault();if(!e.repeat)undo();
    }
  });
  $("floor").onchange = (e) => {
    floor = Number(e.target.value);
    selected = null;
    refresh();
    status(dirty.has(floor) ? "Perubahan belum disimpan" : "Lantai " + floor);
  };
  $("items").onchange = (e) => {
    selected = Number(e.target.value) || null;
    refresh();
  };
  $("add").onclick = () => {
    remember();
    const map = maps[floor],
      id = Math.max(map.nextobjectid - 1, ...objects().map((o) => o.id)) + 1;
    objects().push({
      id,
      name: $("catalog").value,
      type: "furnitur",
      x: 16 * 32,
      y: 12 * 32,
      width: 0,
      height: 0,
      rotation: 0,
      visible: true,
      point: true,
    });
    selected = id;
    mark();
    refresh();
  };
  $("angle").onchange = (e) => {
    remember();
    const o = active(),
      [key, flip] = orientations(o.name, manifest)[Number(e.target.value)];
    o.name = key;
    o.properties = (o.properties || []).filter((p) => p.name !== "cermin");
    if (flip) o.properties.push({ name: "cermin", type: "bool", value: true });
    mark();
    refresh();
  };
  for (const key of ["x", "y"])
    $(key).onchange = () => move($("x").valueAsNumber, $("y").valueAsNumber);
  $("remove").onclick = () => {
    remember();
    drafts[floor] = objects().filter((o) => o.id !== selected);
    selected = null;
    mark();
    refresh();
  };
  $("save").onclick = () => {
    try {
      localStorage.setItem(decorKey(floor), JSON.stringify(objects()));
      saved[floor]=JSON.stringify(objects());
      dirty.delete(floor);
      status("Lantai " + floor + " tersimpan di browser ini");
    } catch {
      status("Penyimpanan browser gagal. Ekspor JSON untuk menyimpan hasil.");
    }
  };
  $("export").onclick = () => {
    const map = structuredClone(maps[floor]);
    map.layers.find((l) => l.name === "furnitur").objects = objects();
    map.roomLayout = { ...map.roomLayout };
    for (const [id, patch] of Object.entries(readLayout(floor)))
      map.roomLayout[id] = { ...map.roomLayout[id], ...patch };
    map.nextobjectid = Math.max(
      map.nextobjectid,
      ...objects().map((o) => o.id + 1),
    );
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(map, null, 1)], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "lantai" + floor + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  window.addEventListener("beforeunload", (e) => {
    if (dirty.size) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
}
if (!isLayoutAdmin()) location.replace("index.html?admin=decor");
else
  try {
    const get = async (url) => {
      const r = await fetch(url);
      if (!r.ok) throw Error(url);
      return r.json();
    };
    const [assets, first, second] = await Promise.all(
      ["assets/manifest.json", "maps/lantai1.json", "maps/lantai2.json"].map(
        get,
      ),
    );
    manifest = assets;
    maps = { 1: first, 2: second };
    for (const f of [1, 2]) {
      drafts[f] = structuredClone(furnitureLayer(maps[f], f, manifest));
      saved[f]=JSON.stringify(drafts[f]);
    }
    const catalog = [
      ...new Set(
        Object.keys(manifest).map((key) => orientations(key, manifest)[0][0]),
      ),
    ].sort();
    options(
      $("catalog"),
      catalog.map((key) => [key, formatName(key.replace(/_(N|k0|x)$/, ""))]),
      "lemari",
    );
    $("catalog").onchange = () => {
      $("sample").src = "assets/" + $("catalog").value + ".svg";
    };
    $("catalog").onchange();
    bind();
    refresh();
    status("Lantai 1");
  } catch {
    status("Peta gagal dimuat. Muat ulang halaman.");
  }
