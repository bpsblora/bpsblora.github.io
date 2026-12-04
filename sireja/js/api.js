import { decorKey, furnitureLayer } from "./decor.js";
// Apps Script reads JSON from e.postData.contents. text/plain keeps this a simple CORS request.
export const ENDPOINT =
  "https://script.google.com/macros/s/AKfycbyqtT7AzRDzrxwwJ1aXJfUg2YYpyqOkvYd-oVDbOi4tZVV93u_gpBZKTdcXjZJtF_Ff/exec";
const cacheKey = "sireja.desks.v1";
const calendar = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
export const today = () => calendar.format(new Date());

async function request(options) {
  const response = await fetch(ENDPOINT, options);
  if (!response.ok) throw new Error("Server tidak dapat dihubungi");
  return response.json();
}

export function post(action, token, fields = {}) {
  return request({
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ a: action, token, ...fields }),
  });
}

let snapshot = { tgl: today(), desks: {} };
let revision = 0;
let pending = false;
let uncertain = false;
let notify = () => {};

function commit(data) {
  if (!data.desks || !data.tgl) throw new Error("Respons meja tidak lengkap");
  snapshot = { tgl: data.tgl, desks: data.desks };
  try {
    localStorage.setItem(cacheKey, JSON.stringify(snapshot));
  } catch {}
}

export const office = {
  subscribe(listener) {
    notify = listener;
  },
  get pending() {
    return pending || uncertain;
  },
  cached() {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey));
      if (cached?.tgl === today() && cached.desks) return (snapshot = cached);
    } catch {}
    return null;
  },
  async refresh() {
    if (pending) return;
    const version = ++revision;
    const result = await request({ cache: "no-store" });
    if (version !== revision || !result.ok) return;
    commit(result);
    uncertain = false;
    notify(snapshot);
  },
  async reserve(token, name, avatar, desk, locate) {
    if (this.pending) return;
    pending = true;
    revision++;
    const base = snapshot.tgl === today() ? snapshot.desks : {};
    notify({ desks: { ...base, [desk]: { n: name, a: avatar } } });
    let sent = false;
    try {
      const { latitude: lat, longitude: lng } = await locate();
      sent = true;
      const result = await post("reserve", token, { desk, lat, lng });
      if (result.ok) commit(result);
      else if (result.desks) commit({ tgl: today(), desks: result.desks });
      return result;
    } catch (error) {
      uncertain = sent;
      throw error;
    } finally {
      pending = false;
      if (!uncertain) notify(snapshot);
    }
  },
  async cancel(token) {
    if (this.pending) return;
    pending = true;
    revision++;
    try {
      const result = await post("cancel", token);
      if (result.ok) commit(result);
      return result;
    } catch (error) {
      uncertain = true;
      throw error;
    } finally {
      pending = false;
      notify(snapshot);
    }
  },
};

// Layout edits belong to this static site's browser. Apps Script only accepts employee actions.
let adminUnlocked =
  globalThis.sessionStorage?.getItem("sireja.layout.admin") === "1";
export function loginLayoutAdmin(username, password) {
  if (username === "admin" && password === "admin123") {
    adminUnlocked = true;
    sessionStorage.setItem("sireja.layout.admin", "1");
  }
  return username === "admin" && password === "admin123";
}
export const isLayoutAdmin = () => adminUnlocked;
export function readLayout(floor) {
  try {
    return JSON.parse(localStorage.getItem("sireja.layout.v1." + floor)) || {};
  } catch {
    return {};
  }
}
export function restoreLayout(floor, object) {
  const patch = readLayout(floor)[object.layoutId];
  if (patch) Object.assign(object, patch);
}
const history = { 1: [], 2: [] };
export const canUndoLayout = floor => history[floor].length > 0;

function writeEdit(floor, key, value) {
  const before = localStorage.getItem(key);
  const after = JSON.stringify(value);
  if (before === after) return;
  localStorage.setItem(key, after);
  const edits = history[floor];
  edits.push({ key, before, after });
  if (edits.length > 60) edits.shift();
}

export function undoLayout(floor) {
  if (!adminUnlocked || !canUndoLayout(floor)) return false;
  const edits = history[floor], { key, before, after } = edits.at(-1);
  if (localStorage.getItem(key) !== after) {
    edits.length = 0;
    throw Error("Tata letak sudah berubah di tab lain. Muat ulang denah.");
  }
  if (before === null) localStorage.removeItem(key);
  else localStorage.setItem(key, before);
  edits.pop();
  return true;
}

export function insertFurniture(floor, map, manifest, name, x, y) {
  if (!adminUnlocked || !Object.hasOwn(manifest, name)) throw Error("Furnitur tidak tersedia.");
  const objects = furnitureLayer(map, floor, manifest);
  const id = Math.max(map.nextobjectid - 1, ...objects.map(o => o.id)) + 1;
  const object = { id, name, type:"furnitur", point:true, visible:true, x:x*32, y:y*32, width:0, height:0, rotation:0 };
  writeEdit(floor, decorKey(floor), [...objects, object]);
  return "f:" + id;
}

export function storeLayout(floor, id, patch, map, manifest) {
  if (!adminUnlocked) throw Error("Masuk sebagai admin terlebih dahulu.");
  if (id.startsWith("f:")) {
    const objects = structuredClone(furnitureLayer(map, floor, manifest));
    const object = objects.find((o) => "f:" + o.id === id);
    if (!object) throw Error("Objek sudah dihapus.");
    if (patch.deleted) {
      writeEdit(floor, decorKey(floor), objects.filter(o => o !== object));
      return;
    }
    if (patch.x !== undefined) object.x = patch.x * 32;
    if (patch.y !== undefined) object.y = patch.y * 32;
    if (patch.k) object.name = patch.k;
    if (patch.turn !== undefined) object.turn = patch.turn;
    if (patch.props) object.props = patch.props;
    if (patch.mirror !== undefined) {
      object.properties = (object.properties || []).filter(
        (p) => p.name !== "cermin",
      );
      if (patch.mirror)
        object.properties.push({ name: "cermin", type: "bool", value: true });
    }
    writeEdit(floor, decorKey(floor), objects);
    return;
  }
  const layout = readLayout(floor);
  layout[id] = { ...layout[id], ...patch };
  writeEdit(floor, "sireja.layout.v1." + floor, layout);
}
