export const decorKey = (floor) => "sireja.furnitur.v1." + floor;
export const mirrored = (object) =>
  object.properties?.some((p) => p.name === "cermin" && p.value === true);

export function furnitureLayer(map, floor, manifest) {
  const initial = map.layers.find((layer) => layer.name === "furnitur").objects;
  try {
    const saved = JSON.parse(localStorage.getItem(decorKey(floor)));
    if (
      Array.isArray(saved) &&
      saved.every(
        (o) =>
          o &&
          Object.hasOwn(manifest, o.name) &&
          Number.isFinite(o.x) &&
          Number.isFinite(o.y),
      )
    )
      return saved;
  } catch {}
  return initial;
}

export function orientations(key, manifest) {
  const suffix = key.match(/_(N|E|S|W|k[0-3]|x|y)$/);
  const base = suffix ? key.slice(0, suffix.index) : key;
  if (!suffix)
    return [
      [key, false, "Asli"],
      [key, true, "Cermin"],
    ];
  const directions = /^[NESW]$/.test(suffix[1])
    ? ["N", "E", "S", "W"]
    : suffix[1].startsWith("k")
      ? ["k0", "k1", "k2", "k3"]
      : ["x", "y"];
  const labels = {
    N: "Utara",
    E: "Timur",
    S: "Selatan",
    W: "Barat",
    x: "Sumbu X",
    y: "Sumbu Y",
  };
  return directions
    .filter((d) => manifest[base + "_" + d])
    .map((d, i) => [base + "_" + d, false, labels[d] || i * 90 + "°"]);
}
