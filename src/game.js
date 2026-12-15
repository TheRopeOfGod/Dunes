import * as T from "three";
import { courier } from "./courier.js";
import { district } from "./world.js";
const $ = (id) => document.getElementById(id),
  canvas = document.querySelector("canvas"),
  R = new T.WebGLRenderer({ canvas, antialias: true }),
  s = new T.Scene(),
  cam = new T.PerspectiveCamera(54, 1, 0.05, 160),
  hero = courier(),
  P = hero.body.position,
  V = (...a) => new T.Vector3(...a),
  { sin, cos, hypot, abs, min, max, PI } = Math;
s.add(hero.body);
s.background = new T.Color(0xffe9c7);
s.fog = new T.FogExp2(0xffe4bc, 0.017);
R.shadowMap.enabled = true;
R.shadowMap.type = T.PCFSoftShadowMap;
const light = new T.DirectionalLight(0xffe1ae, 3.15);
light.castShadow = true;
light.shadow.mapSize.set(1536, 1536);
Object.assign(light.shadow.camera, {
  left: -25,
  right: 25,
  bottom: -25,
  top: 25,
  near: 0.1,
  far: 90,
});
light.shadow.normalBias = 0.023;
light.shadow.bias = -0.0002;
s.add(light, light.target, new T.HemisphereLight(0xfffaff, 0xe9b38d, 1.52));
const roofs = district(s),
  find = (x, z, r = 0) =>
    roofs.find((b) => abs(b.x - x) < b.w / 2 + r && abs(b.z - z) < b.d / 2 + r);
function resize() {
  cam.aspect = innerWidth / innerHeight;
  cam.fov = cam.aspect < 1 ? 68 : 54;
  cam.updateProjectionMatrix();
  R.setPixelRatio(min(devicePixelRatio, 1.4));
  R.setSize(innerWidth, innerHeight, false);
}
resize();
addEventListener("resize", resize);
const course = [
  [
    0,
    10,
    "The indigo workshop",
    "The first page lists grain taken from the bakers.",
  ],
  [
    20,
    -20,
    "The river warehouse",
    "The second page bears the collector’s seal.",
  ],
  [
    -20,
    0,
    "The western scriptorium",
    "The final page proves the figures were changed.",
  ],
  [0, -30, "Deliver the ledger", ""],
];
const stage = new T.Group();
s.add(stage);
function ornament(geo, color, x, y, z) {
  const m = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.23,
    }),
  );
  m.position.set(x, y, z);
  stage.add(m);
  return m;
}
const token = ornament(new T.OctahedronGeometry(0.255), 0xffbd3f, 0, 1.24, 0);
ornament(
  new T.TorusGeometry(0.92, 0.032, 8, 64),
  0xffda73,
  0,
  0.06,
  0,
).rotation.x = PI / 2;
let level = 0,
  elapsed = 0,
  running = false,
  done = false,
  climb = null,
  vy = 0,
  ground = true,
  yaw = 0,
  pitch = 0.3,
  stickX = 0,
  stickZ = 0,
  run = false,
  jump = false,
  msg = 0,
  ctx,
  sound = true;
const keys = new Set(),
  saveKey = "courier-rising-1";
function tone(f) {
  if (!sound || !ctx) return;
  let a = ctx.createOscillator(),
    g = ctx.createGain();
  a.frequency.value = f;
  a.connect(g);
  g.connect(ctx.destination);
  g.gain.setValueAtTime(0.055, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
  a.start();
  a.stop(ctx.currentTime + 0.61);
}
function say(t) {
  $("msg").textContent = t;
  msg = 3.1;
}
function target() {
  let [x, z, title] = course[level];
  stage.position.set(x, find(x, z).h, z);
  $("objective").textContent = title;
  $("seals").textContent = level + " / 3 pages";
  $("district").textContent =
    "Baghdad · " + (level === 3 ? "The court" : "The indigo seal");
}
function start() {
  let [x, z] = level ? course[level - 1] : [0, 20];
  P.set(x, find(x, z).h, z);
  hero.body.rotation.y = 0.17;
  vy = 0;
  climb = null;
  ground = true;
  target();
  yaw = Math.atan2(P.x - stage.position.x, P.z - stage.position.z);
}
try {
  let [a, b] = JSON.parse(localStorage.getItem(saveKey));
  if (Number.isInteger(a) && a > 0 && a < 4) {
    level = a;
    elapsed = b;
    $("play").textContent = "Continue";
    $("reset").hidden = false;
  }
} catch {}
start();
function begin() {
  if (!ctx && window.AudioContext) ctx = new AudioContext();
  ctx?.resume();
  if (done) {
    level = 0;
    elapsed = 0;
    start();
    done = false;
  }
  if (!climb) hero.body.rotation.y = yaw + PI;
  running = true;
  $("hud").hidden = false;
  $("intro").hidden = true;
  say("Follow the gold marker. Run into a wall to climb.");
  tone(330);
}
function menu() {
  running = false;
  keys.clear();
  release();
  $("hud").hidden = true;
  $("intro").hidden = false;
  $("title").textContent = done ? "Ledger delivered" : "Run paused";
  $("story").textContent = done
    ? "The guild reads the original figures aloud. The bakers reclaim their grain. Your time was " +
      clock() +
      "."
    : "Reach each gold seal. Jump between roofs, or climb back up from the alleys.";
  $("play").textContent = done ? "Run again" : "Resume";
  $("reset").hidden = done;
}
function restart() {
  try {
    localStorage.removeItem(saveKey);
  } catch {}
  level = 0;
  elapsed = 0;
  done = false;
  start();
  begin();
}
$("play").onclick = begin;
$("reset").onclick = restart;
$("pause").onclick = menu;
$("audio").onclick = () => {
  sound = !sound;
  $("audio").textContent = sound ? "♪" : "×";
  tone(440);
};
function clock() {
  return (
    Math.floor(elapsed / 60) +
    ":" +
    String(Math.floor(elapsed % 60)).padStart(2, "0")
  );
}
function input(e) {
  if (e.code === "Escape" && !e.repeat) {
    running ? menu() : begin();
    return;
  }
  if (!running) return;
  keys.add(e.code);
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) jump = true;
  }
}
addEventListener("keydown", input);
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("blur", () => {
  if (running) menu();
});
let drag;
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = e;
};
canvas.onpointermove = (e) => {
  if (drag?.pointerId !== e.pointerId) return;
  yaw -= (e.clientX - drag.clientX) * 0.006;
  pitch = max(0.04, min(1.05, pitch + (e.clientY - drag.clientY) * 0.005));
  drag = e;
};
canvas.onlostpointercapture = () => (drag = null);
const pad = $("pad");
function release() {
  stickX = stickZ = 0;
  $("stick").style.transform = "none";
  run = false;
  jump = false;
  drag = null;
}
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (!pad.hasPointerCapture(e.pointerId)) return;
  let b = pad.getBoundingClientRect(),
    x = e.clientX - b.left - 56,
    z = e.clientY - b.top - 56,
    d = max(38, hypot(x, z));
  stickX = x / d;
  stickZ = z / d;
  $("stick").style.transform =
    "translate(" + stickX * 38 + "px," + stickZ * 38 + "px)";
};
pad.onlostpointercapture = release;
$("leap").onpointerdown = () => (jump = true);
$("dash").onpointerdown = (e) => {
  run = true;
  e.target.setPointerCapture(e.pointerId);
};
$("dash").onlostpointercapture = () => (run = false);
const key = (a, b) => +(keys.has("Key" + a) || keys.has("Arrow" + b));
function step(dt) {
  elapsed += dt;
  msg -= dt;
  const f = key("W", "Up") - key("S", "Down") - stickZ,
    r = key("D", "Right") - key("A", "Left") + stickX,
    l = hypot(f, r),
    fast =
      run ||
      keys.has("ShiftLeft") ||
      keys.has("ShiftRight") ||
      hypot(stickX, stickZ) > 0.88;
  const dx = (cos(yaw) * r - sin(yaw) * f) / max(1, l),
    dz = (-cos(yaw) * f - sin(yaw) * r) / max(1, l);
  if (climb) {
    let c = climb,
      prev = P.y;
    c.time += dt;
    let h = min(1, c.time / c.duration),
      blend = min(1, max(0, (h - 0.8) * 5));
    P.lerpVectors(c.from, c.to, blend);
    P.y =
      c.from.y + (c.to.y - c.from.y) * min(1, h / 0.8) + 0.22 * sin(blend * PI);
    hero.animate(3, dt, abs(P.y - prev), 0);
    jump = false;
    if (h >= 1) {
      climb = null;
      ground = true;
      P.copy(c.to);
      tone(190);
    }
    return;
  }
  const speed = fast ? 6.75 : 3.1;
  if (l > 0.08) {
    let a = Math.atan2(dx, dz) - hero.body.rotation.y;
    hero.body.rotation.y += Math.atan2(sin(a), cos(a)) * min(1, dt * 17);
  }
  const prev = P.clone();
  for (let axis of ["x", "z"]) {
    let dir = axis === "x" ? dx : dz,
      v = P[axis] + dir * speed * dt;
    if (abs(v) > (axis === "x" ? 25 : 35) || abs(dir) < 0.01) continue;
    let b = find(axis === "x" ? v : P.x, axis === "z" ? v : P.z, 0.31);
    if (!b || b.h <= P.y + 0.02) {
      P[axis] = v;
      continue;
    }
    if ((fast || jump) && abs(dir) > 0.45) {
      let end = P.clone();
      end[axis] += 0.96 * Math.sign(dir);
      end.y = b.h;
      end.x = max(b.x - 3.4, min(b.x + 3.4, end.x));
      end.z = max(b.z - 3.4, min(b.z + 3.4, end.z));
      climb = {
        time: 0,
        from: P.clone(),
        to: end,
        duration: 0.35 + (b.h - P.y) / 2.75,
      };
      hero.body.rotation.y = Math.atan2(
        axis === "x" ? dir : 0,
        axis === "z" ? dir : 0,
      );
      vy = 0;
      jump = false;
      return;
    }
  }
  if (jump && ground) {
    ground = false;
    vy = 7.6;
    tone(220);
  }
  jump = false;
  let base = find(P.x, P.z, 0.31)?.h || 0;
  vy -= 19 * dt;
  P.y += vy * dt;
  ground = P.y <= base && vy <= 0;
  if (ground) {
    P.y = base;
    vy = 0;
  }
  const travel = hypot(P.x - prev.x, P.z - prev.z);
  hero.animate(
    !ground ? 4 : travel > 0.0001 ? (fast ? 2 : 1) : 0,
    dt,
    travel,
    vy,
  );
  if (ground && stage.position.distanceTo(P) < 1.17) {
    tone(523);
    setTimeout(() => tone(784), 130);
    say(course[level][3]);
    level++;
    if (level === 4) {
      done = true;
      try {
        localStorage.removeItem(saveKey);
      } catch {}
      menu();
      return;
    }
    try {
      localStorage.setItem(saveKey, JSON.stringify([level, elapsed]));
    } catch {}
    target();
  }
}
let last = performance.now(),
  t = 0;
function frame(now) {
  let dt = min(0.065, (now - last) / 1000);
  last = now;
  t += dt;
  if (running)
    while (dt > 0 && running) {
      let d = min(0.016, dt);
      step(d);
      dt -= d;
    }
  if (!running && !climb) hero.animate(0, dt, 0, 0);
  token.position.y = 1.2 + 0.15 * sin(t * 3);
  token.rotation.y = t * 1.6;
  light.position.copy(P).add(V(16, 25, 12));
  light.target.position.copy(P);
  if (!light.target.parent) s.add(light.target);
  const look = P.clone().add(V(0, 1.1, 0)),
    dist = cam.aspect < 1 ? 4.6 : 4.1;
  if (running) {
    let m = V(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch));
    let a = 0.38;
    for (; a < dist; a += 0.08) {
      let p = look.clone().addScaledVector(m, a),
        b = find(p.x, p.z, 0.12);
      if (b && p.y < b.h + 0.1) break;
    }
    cam.position.copy(look).addScaledVector(m, a - 0.08);
    cam.lookAt(look);
  } else {
    const h = 0.68 + 0.12 * sin(t * 0.4);
    cam.position.copy(P).add(V(sin(h) * 3.3, 1.46, cos(h) * 3.3));
    cam.lookAt(
      P.clone().add(
        V(
          cam.aspect < 1 ? 0 : -0.7,
          cam.aspect < 1 ? 0.52 : 1,
          cam.aspect < 1 ? 0 : 0.54,
        ),
      ),
    );
  }
  hero.body.visible = cam.position.distanceTo(look) > 0.74;
  cam.updateMatrixWorld();
  let p = stage.position.clone().add(V(0, 2, 0)),
    behind = p.clone().applyMatrix4(cam.matrixWorldInverse).z >= 0;
  p.project(cam);
  const clamp = (v, b) => min(b, max(-b, v));
  let pin = $("pin");
  pin.style.left = 50 + 44 * clamp(behind ? -p.x : p.x, 1) + "%";
  pin.style.top = 50 - 49 * clamp(behind ? -0.46 : p.y, 0.59) + "%";
  pin.firstChild.textContent = behind
    ? "↶"
    : abs(p.x) > 1
      ? p.x > 0
        ? "›"
        : "‹"
      : "◆";
  pin.lastChild.textContent = Math.ceil(stage.position.distanceTo(P)) + " m";
  $("clock").textContent = clock();
  $("msg").hidden = msg <= 0;
  R.render(s, cam);
  requestAnimationFrame(frame);
}
frame(last);
