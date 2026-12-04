// ---- suara (disintesis, tanpa file audio) ----
const AU = { ctx: null, on: localStorage.getItem("sireja_snd") !== "0" };
function au() {
  if (!AU.ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) {
      AU.ctx = new C();
      AU.output=AU.ctx.createGain();
      AU.output.gain.value=AU.on ? .65 : 0;
      AU.output.connect(AU.ctx.destination);
    }
  }
  if (AU.ctx && AU.ctx.state === "suspended") AU.ctx.resume().catch(()=>{});
  return AU.ctx;
}
function tone(f, t0, d, v, ty) {
  const c = AU.ctx,
    o = c.createOscillator(),
    g = c.createGain();
  o.type = ty || "sine";
  o.frequency.value = f * (0.9 + Math.random() * 0.2);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(v, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
  o.connect(g);
  g.connect(AU.output);
  o.start(t0);
  o.stop(t0 + d + 0.02);
}
function stepSnd(kind) {
  if (!AU.on) return;
  const c = au();
  if (!c) return;
  const t = c.currentTime,
    n = Math.floor(c.sampleRate * 0.1),
    b = c.createBuffer(1, n, c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < n; i++)
    d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
  const s = c.createBufferSource();
  s.buffer = b;
  const f = c.createBiquadFilter(),
    g = c.createGain();
  f.type = "bandpass";
  f.frequency.value = (kind === "g" ? 380 : 1250) + Math.random() * 200;
  f.Q.value = kind === "g" ? 0.7 : 1.1;
  g.gain.value = kind === "g" ? 0.11 : 0.14;
  s.connect(f);
  f.connect(g);
  g.connect(AU.output);
  s.start(t);
  if (kind !== "g") tone(150 + Math.random() * 30, t, 0.06, 0.12);
}
function chime() {
  if (!AU.on) return;
  const c = au();
  if (!c) return;
  const t = c.currentTime;
  tone(660, t, 0.25, 0.14, "triangle");
  tone(880, t + 0.11, 0.3, 0.14, "triangle");
}
function whoosh() {
  if (!AU.on) return;
  const c = au();
  if (!c) return;
  const t = c.currentTime;
  tone(300, t, 0.3, 0.07, "sawtooth");
  const o = c.createOscillator(),
    g = c.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(220, t);
  o.frequency.exponentialRampToValueAtTime(700, t + 0.3);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.1, t + 0.1);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
  o.connect(g);
  g.connect(AU.output);
  o.start(t);
  o.stop(t + 0.36);
}
addEventListener("pointerdown", () => au(), { once: true });
addEventListener("keydown", () => au(), { once: true });

export function pop() {
  if (!AU.on) return;
  const ctx = au();
  if (ctx) tone(460, ctx.currentTime, 0.085, 0.09, "triangle");
}
export { AU, chime, stepSnd, whoosh };

export function toggleSound() {
  AU.on=!AU.on;
  localStorage.setItem("sireja_snd",AU.on?"1":"0");
  const ctx=au();
  if(ctx) AU.output.gain.setTargetAtTime(AU.on ? .65 : 0,ctx.currentTime,.012);
  if(AU.on) pop();
}
