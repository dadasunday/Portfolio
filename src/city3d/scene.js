import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Kit } from "./kit";
import { PLOTS, analyticsStudio, careerCenter, contactGate, hospital, meridianHouse, skillsTower } from "./buildings";

Kit.prototype.THREE = THREE;

const HOME = { target: [0, 1.3, 0.4], from: [15.5, 29, 46] };
const VIEWS = { // where to look, and where from, for each place
  meridian: { target: [-9.9, 2.5, -7.6], from: [15.5, 8.5, 13] },
  analytics: { target: [10.2, 1.7, -4.2], from: [-5, 6.5, 13] },
  hospital: { target: [9.6, 1.4, 8], from: [-5, 6.5, 12.5] },
  skills: { target: [0.4, 4, -9.8], from: [5, 6.5, 18] },
  career: { target: [-9.4, 1.6, 8], from: [5.5, 6.5, 12.5] },
  contact: { target: [0, 1.2, 10.8], from: [4, 4.5, 11] },
};
const LABEL_HEIGHT = { meridian: 5.2, analytics: 5.9, hospital: 4, skills: 8.7, career: 4.8, contact: 4.1 };
const RING = 5.35;
const FLOOR_VALUE = 250000; // one floor of a data tower is $250K of sales

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const mix = (a, b, t) => a + (b - a) * t;

// Steady "random" numbers, so the city looks the same on every visit.
function random(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d");
  const fade = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, "rgba(255,255,255,1)"); fade.addColorStop(0.3, "rgba(255,255,255,.42)"); fade.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = fade;
  context.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

// Red-orange when the margin rate fell, teal when it rose, sand when it hardly moved.
export function towerColor(change) {
  const strength = Math.min(Math.abs(change) / 0.015, 1) ** 0.7;
  return `#${new THREE.Color("#DCCDB8").lerp(new THREE.Color(change < 0 ? "#D6452F" : "#2E9C8E"), strength).getHexString()}`;
}

export function createCity(canvas, { lines, skillColors, roleCount, onPick, onFrame }) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, phone ? 1.6 : 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 1, 200);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, enablePan: false, minPolarAngle: 0.35, maxPolarAngle: 1.38, minDistance: 11, rotateSpeed: 0.6, zoomSpeed: 0.7 });

  const matte = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
  const windows = [];
  const pickable = [];
  const rand = random(7);

  // ── Ground ──
  const ground = new Kit();
  ground.soft(34, 0.7, 29, "#A9CBB0", 0, -0.7, 0, 0.3);
  ground.soft(34.3, 1.1, 29.3, "#B98B72", 0, -1.75, 0, 0.35);
  ground.soft(33.2, 0.4, 28.2, "#8E6655", 0, -2.05, 0, 0.18);
  // Paths from the ring road to every door
  const paths = { meridian: [-10.4, 1.4], analytics: [10.2, -1.4], hospital: [8.6, 10.2], skills: [0.4, -7.2], career: [-9.4, 10.2], contact: [0, 10.3] };
  Object.values(paths).forEach(([x, z]) => {
    const length = Math.hypot(x, z) - RING;
    const angle = Math.atan2(x, z);
    const middle = RING + length / 2;
    ground.box(1.15, 0.05, length + 0.6, "#EADBC8", Math.sin(angle) * middle, 0, Math.cos(angle) * middle, { ry: angle });
  });
  const flat = { rx: -Math.PI / 2 };
  ground.add(new THREE.RingGeometry(RING - 0.95, RING + 0.95, 96), "#EADBC8", 0, 0.062, 0, flat);
  ground.add(new THREE.RingGeometry(RING - 0.7, RING + 0.7, 96), "#6F7C82", 0, 0.072, 0, flat);
  for (let i = 0; i < 36; i += 1) { const a = (i / 36) * Math.PI * 2; ground.box(0.05, 0.012, 0.36, "#F6EBDD", Math.cos(a) * RING, 0.072, Math.sin(a) * RING, { ry: -a }); }
  // Plaza and fountain
  ground.tube(3.9, 3.9, 0.12, "#F3E6D5", 0, 0, 0, 72); ground.tube(3.05, 3.05, 0.03, "#E3CDB6", 0, 0.12, 0, 72); ground.tube(2.85, 2.85, 0.03, "#F7ECDD", 0, 0.13, 0, 72);
  ground.tube(1.5, 1.6, 0.38, "#E7D3BF", 0, 0.14, 0, 48); ground.tube(0.18, 0.28, 0.95, "#E7D3BF", 0, 0.3, 0, 20); ground.tube(0.72, 0.3, 0.2, "#E7D3BF", 0, 1.15, 0, 32);
  // Pond
  const pond = new THREE.CircleGeometry(1, 56); pond.scale(2, 2.7, 1); ground.add(pond, "#E4D2B4", 14, 0.012, 2.4, flat);
  // The data district's own paving
  ground.soft(9.4, 0.12, 5, "#E9DDCF", -10.4, 0, -8.3, 0.05);
  const groundMesh = ground.build(matte);
  scene.add(groundMesh);

  const water = new THREE.MeshStandardMaterial({ color: "#6DB7C4", roughness: 0.16, metalness: 0.1, transparent: true, opacity: 0.94 });
  const pool = (rx, rz, x, y, z) => { const mesh = new THREE.Mesh(new THREE.CircleGeometry(1, 48), water); mesh.rotation.x = -Math.PI / 2; mesh.scale.set(rx, rz, 1); mesh.position.set(x, y, z); mesh.receiveShadow = true; scene.add(mesh); };
  pool(1.38, 1.38, 0, 0.5, 0); pool(0.62, 0.62, 0, 1.36, 0); pool(1.8, 2.5, 14, 0.03, 2.4);

  // ── Buildings ──
  const draw = { meridian: meridianHouse, analytics: analyticsStudio, hospital, skills: (k) => skillsTower(k, skillColors), career: (k) => careerCenter(k, roleCount), contact: contactGate };
  Object.entries(draw).forEach(([id, build]) => {
    const kit = new Kit(...PLOTS[id], windows);
    build(kit);
    const mesh = kit.build(matte);
    mesh.userData.place = id;
    pickable.push(mesh);
    scene.add(mesh);
  });

  // ── Data towers: height is sales, colour is the change in margin rate ──
  const towers = [...lines].sort((a, b) => b.sales - a.sales).map((line, index) => {
    const floors = Math.max(1, Math.round(line.sales / FLOOR_VALUE));
    const kit = new Kit();
    kit.soft(1.44, 0.1, 1.44, "#CDBCA9", 0, 0, 0, 0.04);
    for (let i = 0; i < floors; i += 1) { kit.box(1.12, 0.13, 1.12, "#FFFFFF", 0, 0.1 + i * 0.175, 0); kit.box(1, 0.045, 1, "#9C9C9C", 0, 0.23 + i * 0.175, 0); }
    const color = towerColor(line.now - line.before);
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, color, roughness: 0.45, emissive: color, emissiveIntensity: 0 });
    const mesh = kit.build(material);
    mesh.position.set(-13.75 + (index % 4) * 2.24, 0.11, index < 4 ? -9.45 : -7.2);
    mesh.userData.place = "meridian";
    pickable.push(mesh);
    scene.add(mesh);
    return { line, mesh, material, height: 0.1 + floors * 0.175, grow: 0, delay: 0.25 + index * 0.09, warning: line.name === "Tours" };
  });

  // ── Trees ──
  const spots = [];
  const taken = [...Object.values(PLOTS).map(([x, z]) => [x, z, 3.7]), [-10.4, -8.3, 5.2], [14, 2.4, 2.9], [0, 0, 6.8], ...Object.values(paths).flatMap(([x, z]) => [0.3, 0.5, 0.7, 0.9].map((t) => [x * t, z * t, 1.2]))];
  for (let i = 0; i < 900 && spots.length < 92; i += 1) {
    const x = (rand() - 0.5) * 32; const z = (rand() - 0.5) * 27;
    if (taken.every(([tx, tz, r]) => Math.hypot(x - tx, z - tz) > r) && spots.every(([sx, sz]) => Math.hypot(x - sx, z - sz) > 1)) spots.push([x, z, 0.62 + rand() * 0.55]);
  }
  const leafColors = ["#5E977C", "#6FA889", "#86B892", "#D9A15F", "#E3B98A"];
  const trees = new Kit();
  spots.forEach(([x, z, s], i) => {
    const color = leafColors[i % 11 === 0 ? 3 : i % 13 === 0 ? 4 : i % 3];
    trees.tube(0.07 * s, 0.1 * s, 0.7 * s, "#8A6650", x, 0, z, 7);
    if (i % 4 === 1) [0, 1, 2].forEach((n) => trees.add(new THREE.ConeGeometry((0.62 - n * 0.14) * s, 0.75 * s, 9), color, x, (0.95 + n * 0.42) * s, z));
    else { trees.ball(0.56 * s, color, x, 1.12 * s, z, 1); trees.ball(0.38 * s, color, x + 0.3 * s, 0.92 * s, z + 0.16 * s, 1); trees.ball(0.34 * s, color, x - 0.28 * s, 1.35 * s, z - 0.08 * s, 1); }
  });
  scene.add(trees.build(matte));

  // ── Lamps ──
  const lamps = [];
  for (let i = 0; i < 12; i += 1) { const a = ((i + 0.5) / 12) * Math.PI * 2; lamps.push([Math.cos(a) * 3.55, Math.sin(a) * 3.55]); }
  Object.values(paths).forEach(([x, z]) => { const l = Math.hypot(x, z); [0.72, 0.95].forEach((t, i) => { const side = i ? 0.8 : -0.8; if (l * t > 6.6) lamps.push([x * t + (z / l) * side, z * t - (x / l) * side]); }); });
  [-14.7, -10.4, -6.1].forEach((x) => lamps.push([x, -5.95]));
  const lampKit = new Kit();
  lamps.forEach(([x, z]) => { lampKit.tube(0.03, 0.045, 1.15, "#46565A", x, 0.1, z, 8); lampKit.tube(0.13, 0.06, 0.07, "#46565A", x, 1.38, z, 10); });
  scene.add(lampKit.build(matte));
  const bulbMaterial = new THREE.MeshBasicMaterial({ color: "#FFF4DA" });
  const bulbs = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.1, 2), bulbMaterial, lamps.length);
  const glowMap = glowTexture();
  const additive = { map: glowMap, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false };
  const poolMaterial = new THREE.MeshBasicMaterial({ ...additive, color: "#FFB765" });
  const lightPools = new THREE.InstancedMesh(new THREE.PlaneGeometry(4.6, 4.6).rotateX(-Math.PI / 2), poolMaterial, lamps.length);
  const matrix = new THREE.Matrix4();
  lamps.forEach(([x, z], i) => { bulbs.setMatrixAt(i, matrix.makeTranslation(x, 1.3, z)); lightPools.setMatrixAt(i, matrix.makeTranslation(x, 0.2, z)); });
  const haloMaterial = new THREE.PointsMaterial({ ...additive, color: "#FFC673", size: 2.6, sizeAttenuation: true });
  const halos = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(lamps.flatMap(([x, z]) => [x, 1.3, z]), 3)), haloMaterial);
  scene.add(bulbs, lightPools, halos);

  // ── Windows: each one switches on at its own moment as night falls ──
  const glass = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 0.05), new THREE.MeshBasicMaterial({ color: "#FFFFFF" }), windows.length);
  const turn = new THREE.Quaternion(); const up = new THREE.Vector3(0, 1, 0);
  windows.forEach((w, i) => {
    glass.setMatrixAt(i, matrix.compose(new THREE.Vector3(w.x, w.y, w.z), turn.setFromAxisAngle(up, w.angle), new THREE.Vector3(w.w, w.h, 1)));
    w.start = 0.35 + rand() * 0.55; w.dark = rand() < 0.2; w.tint = rand();
  });
  scene.add(glass);
  const dayGlass = [new THREE.Color("#7FB4BF"), new THREE.Color("#A8D0D2")]; const nightGlass = new THREE.Color("#25374F"); const lit = [new THREE.Color("#FFC86E"), new THREE.Color("#FFE2A6")];
  const shade = new THREE.Color(); const warm = new THREE.Color();
  function paintWindows(night) {
    windows.forEach((w, i) => {
      shade.copy(dayGlass[0]).lerp(dayGlass[1], w.tint).lerp(nightGlass, night);
      if (!w.dark && night > w.start) shade.copy(warm.copy(lit[0]).lerp(lit[1], w.tint));
      glass.setColorAt(i, shade);
    });
    glass.instanceColor.needsUpdate = true;
  }

  // ── Things that move ──
  const cars = ["#E07A5F", "#F2CC8F", "#5C9FC4", "#FFFFFF"].map((color, i) => {
    const kit = new Kit();
    kit.soft(0.42, 0.2, 0.86, color, 0, 0.1, 0, 0.07); kit.soft(0.36, 0.17, 0.44, "#35505C", 0, 0.28, -0.04, 0.05); kit.box(0.34, 0.03, 0.36, color, 0, 0.44, -0.04);
    [-0.2, 0.2].forEach((x) => [-0.27, 0.27].forEach((z) => kit.tube(0.09, 0.09, 0.06, "#2D383D", x, 0.06, z, 12, { rz: Math.PI / 2 })));
    [-0.13, 0.13].forEach((x) => kit.box(0.08, 0.05, 0.02, "#FFF4CF", x, 0.18, 0.43));
    const mesh = kit.build(matte);
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.9).rotateX(-Math.PI / 2), poolMaterial);
    beam.position.set(0, 0.03, 1.1); mesh.add(beam);
    scene.add(mesh);
    return { mesh, way: i % 2 ? 1 : -1, offset: i * 1.7, speed: 0.17 + (i % 3) * 0.025 };
  });

  const coats = ["#C87961", "#527F8D", "#9B7FA6", "#D2A15C", "#5F9A8B", "#C97E8F", "#6F86B5", "#7B8D71"]; const skins = ["#8A573B", "#E8B48F", "#C68863", "#5F3B28"];
  const routes = Object.values(paths);
  const people = coats.map((coat, i) => {
    const kit = new Kit();
    kit.add(new THREE.CapsuleGeometry(0.1, 0.2, 4, 10), coat, 0, 0.36, 0); kit.box(0.07, 0.2, 0.08, "#3B4650", -0.05, 0.02, 0); kit.box(0.07, 0.2, 0.08, "#3B4650", 0.05, 0.02, 0); kit.ball(0.095, skins[i % 4], 0, 0.64, 0, 2); kit.ball(0.1, ["#2F2A2A", "#6B4A36"][i % 2], 0, 0.68, -0.025, 1);
    const mesh = kit.build(matte); scene.add(mesh);
    return { mesh, route: routes[i % routes.length], phase: rand() * 2, speed: 0.05 + rand() * 0.025, side: i % 2 ? 0.28 : -0.28 };
  });

  // Sunday, waiting by the fountain: shaved head, short beard, navy suit and blue tie.
  const host = new Kit();
  host.box(0.15, 0.5, 0.17, "#1B2740", -0.1, 0, 0); host.box(0.15, 0.5, 0.17, "#1B2740", 0.1, 0, 0); host.soft(0.17, 0.08, 0.27, "#3A2A22", -0.1, 0, 0.04, 0.03); host.soft(0.17, 0.08, 0.27, "#3A2A22", 0.1, 0, 0.04, 0.03);
  host.soft(0.46, 0.58, 0.27, "#24365A", 0, 0.48, 0, 0.09); host.box(0.15, 0.3, 0.02, "#EAF2FB", 0, 0.74, 0.133); host.box(0.055, 0.28, 0.02, "#5F93E6", 0, 0.73, 0.147);
  host.soft(0.12, 0.5, 0.15, "#1D2B47", -0.29, 0.52, 0, 0.05); host.ball(0.065, "#7A4B32", -0.29, 0.5, 0.02, 2);
  host.soft(0.12, 0.46, 0.15, "#1D2B47", 0.37, 0.92, 0, 0.05, { rz: -0.6 }); host.ball(0.07, "#8A573B", 0.53, 1.38, 0, 2);
  host.ball(0.188, "#2A1B15", 0, 1.17, 0.022, 3); host.ball(0.205, "#8A573B", 0, 1.28, 0, 3); host.ball(0.045, "#8A573B", -0.2, 1.26, 0, 1); host.ball(0.045, "#8A573B", 0.2, 1.26, 0, 1);
  [-0.07, 0.07].forEach((x) => host.ball(0.022, "#1A1210", x, 1.31, 0.19, 1));
  const hostMesh = host.build(matte); hostMesh.position.set(0.5, 0.16, 2.25); hostMesh.rotation.y = 0.3; hostMesh.scale.setScalar(1.15); scene.add(hostMesh);

  const planeKit = new Kit();
  planeKit.add(new THREE.CapsuleGeometry(0.17, 1.15, 6, 14), "#FFFFFF", 0, 0, 0, { rx: Math.PI / 2 }); planeKit.soft(2.1, 0.05, 0.36, "#4F9488", 0, -0.03, 0.05, 0.02); planeKit.soft(0.8, 0.04, 0.2, "#4F9488", 0, 0.08, -0.62, 0.02); planeKit.soft(0.04, 0.38, 0.26, "#E07A5F", 0, 0.1, -0.62, 0.02);
  const plane = planeKit.build(matte, { receive: false }); scene.add(plane);
  const boatKit = new Kit(); boatKit.soft(0.4, 0.18, 0.95, "#C4553F", 0, 0, 0, 0.08); boatKit.box(0.03, 0.95, 0.03, "#6E5A52", 0, 0.1, 0.05);
  const sail = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.45, 0), new THREE.Vector2(0, 0.78)]), { depth: 0.02, bevelEnabled: false }); boatKit.add(sail, "#FFF8EE", 0, 0.24, 0.03, { ry: Math.PI / 2 });
  const boat = boatKit.build(matte); scene.add(boat);
  const drops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 1), new THREE.MeshStandardMaterial({ color: "#C9EBF1", roughness: 0.2, transparent: true, opacity: 0.8 }), 40); scene.add(drops);

  // ── Light ──
  const sky = new THREE.HemisphereLight("#FFF6EA", "#C9B8A6", 2.3);
  const sun = new THREE.DirectionalLight("#FFE4C4", 3.1);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1536 : 2048); sun.shadow.radius = 3; sun.shadow.normalBias = 0.07; sun.shadow.bias = -0.0012;
  Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 19, bottom: -19, near: 5, far: 80 });
  const lampLights = [["#FFB45E", 26, 0, 3, 0, 13], ["#FF9A6A", 24, -10.4, 3.5, -4.4, 11], ["#FFC683", 12, 9.6, 2.4, 11.4, 8], ["#FFC683", 12, -9.4, 2.4, 11.4, 8], ["#8FC7FF", 12, 10.2, 3, -0.6, 9]].map(([color, power, x, y, z, reach]) => { const light = new THREE.PointLight(color, 0, reach, 1.6); light.position.set(x, y, z); light.userData.power = power; scene.add(light); return light; });
  scene.add(sky, sun, sun.target);
  const tone = { skyDay: new THREE.Color("#FFF6EA"), skyNight: new THREE.Color("#5870B8"), lowDay: new THREE.Color("#C9B8A6"), lowNight: new THREE.Color("#20263F"), sunDay: new THREE.Color("#FFE4C4"), sunset: new THREE.Color("#FF8C5A"), moon: new THREE.Color("#93AEFF") };

  let night = 0; let nightGoal = 0;
  function setLight(value) {
    sky.color.copy(tone.skyDay).lerp(tone.skyNight, value); sky.groundColor.copy(tone.lowDay).lerp(tone.lowNight, value); sky.intensity = mix(2.3, 0.8, value);
    // The sun sinks to the west, then the moon takes over from the east.
    const setting = Math.min(value * 2, 1); const rising = Math.max(value * 2 - 1, 0);
    if (value < 0.5) { sun.position.set(mix(-17, -29, setting), mix(27, 5, setting), mix(15, 6, setting)); sun.color.copy(tone.sunDay).lerp(tone.sunset, setting); sun.intensity = 3.1 * (1 - setting ** 2.2); }
    else { sun.position.set(mix(24, 15, rising), mix(10, 27, rising), 12); sun.color.copy(tone.moon); sun.intensity = 1.15 * rising; }
    const glow = THREE.MathUtils.smoothstep(value, 0.35, 0.9);
    lampLights.forEach((light) => { light.intensity = light.userData.power * glow; });
    haloMaterial.opacity = glow; poolMaterial.opacity = glow * 0.6; halos.visible = lightPools.visible = glow > 0;
    bulbMaterial.color.set(glow > 0.3 ? "#FFE9B5" : "#FFF4DA"); water.color.set("#6DB7C4").lerp(shade.set("#2C5A8A"), value);
    paintWindows(value);
  }
  setLight(0);

  // ── Camera ──
  let focus = null; let trip = null; let shift = 0; let shiftGoal = 0; const size = { w: 1, h: 1 };
  const homeScale = () => Math.max(1, 1.42 / camera.aspect);
  function pose(id) {
    const view = id ? VIEWS[id] : HOME;
    const scale = id ? Math.max(1, Math.min(id === "meridian" ? 2.7 : 2, 1.25 / camera.aspect)) : homeScale();
    const target = new THREE.Vector3(...view.target); const from = new THREE.Vector3(...view.from).multiplyScalar(scale);
    return { target, position: id ? target.clone().add(from) : from.add(target) };
  }
  function flyTo(id, instant = false) {
    focus = id; const to = pose(id); shiftGoal = id ? 1 : 0;
    controls.maxDistance = 58 * homeScale(); controls.autoRotate = false;
    if (instant || still) { trip = null; shift = shiftGoal; camera.position.copy(to.position); controls.target.copy(to.target); controls.enabled = true; return; }
    controls.enabled = false;
    trip = { t: 0, from: camera.position.clone(), look: controls.target.clone(), ...to };
  }
  function resize() {
    size.w = canvas.clientWidth || 1; size.h = canvas.clientHeight || 1;
    renderer.setSize(size.w, size.h, false); camera.aspect = size.w / size.h; camera.updateProjectionMatrix();
    if (!trip) flyTo(focus, true);
  }

  // ── Picking ──
  const ray = new THREE.Raycaster(); const pointer = new THREE.Vector2(); let down = null; let hoverAt = 0;
  function placeAt(event) {
    const box = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(pickable, false)[0]?.object.userData.place;
  }
  const onDown = (event) => { down = [event.clientX, event.clientY]; };
  const onUp = (event) => { if (down && Math.hypot(event.clientX - down[0], event.clientY - down[1]) < 6 && !trip) { const id = placeAt(event); if (id) onPick(id); } down = null; };
  const onMove = (event) => { if (event.pointerType !== "mouse" || down || event.timeStamp - hoverAt < 70) return; hoverAt = event.timeStamp; canvas.style.cursor = placeAt(event) ? "pointer" : "grab"; };
  canvas.addEventListener("pointerdown", onDown); canvas.addEventListener("pointerup", onUp); canvas.addEventListener("pointermove", onMove);

  // ── Every frame ──
  const spot = new THREE.Vector3();
  function onScreen(x, y, z) { spot.set(x, y, z).project(camera); return { x: ((spot.x + 1) / 2) * size.w, y: ((1 - spot.y) / 2) * size.h, visible: spot.z < 1 }; }
  function labels() {
    const places = Object.fromEntries(Object.entries(PLOTS).map(([id, [x, z]]) => [id, onScreen(x, LABEL_HEIGHT[id], z)]));
    // A tower's label waits until the tower has grown, so it never covers the building in front.
    const bars = Object.fromEntries(towers.map((tower) => { const point = onScreen(tower.mesh.position.x, 0.2 + tower.height * tower.grow, tower.mesh.position.z); point.visible &&= tower.grow > 0.9; return [tower.line.name, point]; }));
    onFrame({ places, bars, host: onScreen(0.5, 2, 2.25) });
  }

  let frame; let last; let time = still ? 9 : 0; let frames = 0; let slow = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const step = Math.min((now - (last ?? now)) / 1000, 0.05); last = now; frames += 1;
    slow = step > 0.027 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() * 0.8)); renderer.setSize(size.w, size.h, false); slow = 0; }
    else if (slow > 90 && sun.castShadow) { sun.castShadow = false; slow = 0; }
    if (!still) time += step;
    if (night !== nightGoal) { night = still ? nightGoal : nightGoal > night ? Math.min(nightGoal, night + step / 2.4) : Math.max(nightGoal, night - step / 2.4); setLight(night); }
    towers.forEach((tower) => {
      tower.grow = still ? 1 : 1 - (1 - THREE.MathUtils.clamp((time - tower.delay) / 1.1, 0, 1)) ** 4; tower.mesh.scale.y = Math.max(tower.grow, 0.001);
      tower.material.emissiveIntensity = night * 0.42 + (tower.warning ? (0.12 + night * 0.3) * (0.5 + 0.5 * Math.sin(time * 2.6)) : 0);
    });
    cars.forEach((car) => { const a = car.offset + time * car.speed * car.way; const r = RING + car.way * 0.35; car.mesh.position.set(Math.cos(a) * r, 0.07, Math.sin(a) * r); car.mesh.rotation.y = -a + (car.way > 0 ? 0 : Math.PI); });
    people.forEach((person) => {
      const [x, z] = person.route; const l = Math.hypot(x, z); const p = (person.phase + time * person.speed) % 2; const out = p < 1; const d = mix(2.6, l - 0.3, out ? p : 2 - p); const s = out ? person.side : -person.side;
      person.mesh.position.set((x / l) * d + (z / l) * s, 0.14 + Math.abs(Math.sin(time * 7 + person.phase * 9)) * 0.035, (z / l) * d - (x / l) * s); person.mesh.rotation.y = Math.atan2(x, z) + (out ? 0 : Math.PI);
    });
    const pa = time * 0.16 + 2.4; plane.position.set(-6 + Math.cos(pa) * 10.5, 9.4 + Math.sin(pa * 2) * 0.35, -3.5 + Math.sin(pa) * 7); plane.rotation.set(0, Math.atan2(-Math.sin(pa) * 10.5, Math.cos(pa) * 7), -0.22);
    boat.position.set(14 + Math.sin(time * 0.2) * 0.75, 0.03 + Math.sin(time * 1.4) * 0.02, 2.4 + Math.cos(time * 0.2) * 1.4); boat.rotation.y = Math.atan2(Math.cos(time * 0.2) * 0.75, -Math.sin(time * 0.2) * 1.4);
    for (let i = 0; i < 40; i += 1) { const p = (time * 0.75 + i / 40) % 1; const a = i * 2.4; const r = 0.1 + p * 0.95; drops.setMatrixAt(i, matrix.makeTranslation(Math.cos(a) * r, 1.4 + 1.9 * p - 2.85 * p * p, Math.sin(a) * r)); } drops.instanceMatrix.needsUpdate = true;
    hostMesh.position.y = 0.16 + Math.sin(time * 1.8) * 0.012;

    if (trip) {
      trip.t = Math.min(trip.t + step / 1.5, 1); const k = ease(trip.t);
      camera.position.lerpVectors(trip.from, trip.position, k); camera.position.y += Math.sin(k * Math.PI) * 2; controls.target.lerpVectors(trip.look, trip.target, k); camera.lookAt(controls.target);
      if (trip.t === 1) { trip = null; controls.enabled = true; }
    } else controls.update();
    shift += (shiftGoal - shift) * (still ? 1 : Math.min(step * 4, 1));
    const wide = size.w > 700; // keep the building clear of the information panel
    camera.setViewOffset(size.w, size.h, wide ? shift * Math.min(size.w * 0.19, 240) : 0, wide ? 0 : shift * size.h * 0.24, size.w, size.h);
    renderer.render(scene, camera); labels();
  }
  const onHide = () => { cancelAnimationFrame(frame); last = undefined; if (!document.hidden) frame = requestAnimationFrame(tick); };
  document.addEventListener("visibilitychange", onHide);
  const watcher = new ResizeObserver(resize); watcher.observe(canvas);
  resize(); frame = requestAnimationFrame(tick);

  return {
    flyTo,
    setNight(value) { nightGoal = value ? 1 : 0; },
    stats: () => ({ frames, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, windows: windows.length }),
    dispose() {
      cancelAnimationFrame(frame); watcher.disconnect(); controls.dispose(); document.removeEventListener("visibilitychange", onHide);
      canvas.removeEventListener("pointerdown", onDown); canvas.removeEventListener("pointerup", onUp); canvas.removeEventListener("pointermove", onMove);
      scene.traverse((item) => { item.geometry?.dispose(); item.material?.dispose?.(); }); glowMap.dispose(); renderer.dispose();
    },
  };
}
