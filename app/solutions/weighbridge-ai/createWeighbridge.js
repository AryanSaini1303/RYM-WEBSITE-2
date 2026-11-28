import * as T from "three";
import { exitAuthorised, formatKg, load, mineral, timing } from "./weighbridgeStory";

const clamp = (value) => Math.max(0, Math.min(1, value));
const ease = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
const mix = (a, b, n) => a + (b - a) * n;
// Small deterministic random so the scene looks the same on every load.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const mint = "#5fe0b0", cyan = "#79e7ff", amber = "#f9ad50", alert = "#ff6b57";
const deckHalf = 5.2;
const axlePositions = [-1.67, 1.45];
// Share of the gross weight carried by each axle (rear, front).
const axleShare = [0.64, 0.36];

export function createWeighbridge(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  const scene = new T.Scene();
  const textures = new Set();
  const canvasTexture = (source) => {
    const texture = new T.CanvasTexture(source);
    texture.colorSpace = T.SRGBColorSpace;
    textures.add(texture);
    return texture;
  };

  // Soft sky gradient behind the site.
  const sky = document.createElement("canvas");
  sky.width = 2;
  sky.height = 256;
  const skyContext = sky.getContext("2d");
  const skyGradient = skyContext.createLinearGradient(0, 0, 0, 256);
  skyGradient.addColorStop(0, "#b7d2dc");
  skyGradient.addColorStop(0.55, "#dce8e6");
  skyGradient.addColorStop(1, "#e8eee7");
  skyContext.fillStyle = skyGradient;
  skyContext.fillRect(0, 0, 2, 256);
  scene.background = canvasTexture(sky);
  scene.fog = new T.FogExp2("#dfe9e5", 0.0105);

  const camera = new T.PerspectiveCamera(36, 1, 0.1, 220);
  const sun = new T.DirectionalLight("#fff4de", 2.5);
  sun.position.set(-12, 26, 15);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 24, bottom: -24 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 3;
  scene.add(sun, new T.HemisphereLight("#f4fbff", "#8f9e92", 1.9));

  const palette = {};
  const material = (color, roughness = 0.84, metalness = 0) =>
    palette[color + roughness + metalness] ??= new T.MeshStandardMaterial({ color, roughness, metalness });
  function mesh(geometry, color, x, y, z, parent = scene, shadows = true) {
    const item = new T.Mesh(geometry, typeof color === "string" ? material(color) : color);
    item.position.set(x, y, z);
    item.castShadow = shadows;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  }
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const box = (x, y, z, w, h, d, color, parent, shadows) => {
    const item = mesh(unitBox, color, x, y, z, parent, shadows);
    item.scale.set(w, h, d);
    return item;
  };
  function group(x, y, z, parent = scene) {
    const item = new T.Group();
    item.position.set(x, y, z);
    parent.add(item);
    return item;
  }
  const glow = (color, intensity = 0) => new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4 });
  const flat = (color, opacity = 1) => new T.MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  function instanced(geometry, color, placements, shadows = true) {
    const items = new T.InstancedMesh(geometry, typeof color === "string" ? material(color) : color, placements.length);
    const matrix = new T.Matrix4();
    const quaternion = new T.Quaternion();
    const up = new T.Vector3(0, 1, 0);
    placements.forEach(([x, y, z, sx = 1, sy = 1, sz = 1, ry = 0], index) => {
      quaternion.setFromAxisAngle(up, ry);
      items.setMatrixAt(index, matrix.compose(new T.Vector3(x, y, z), quaternion, new T.Vector3(sx, sy, sz)));
    });
    items.castShadow = shadows;
    items.receiveShadow = true;
    scene.add(items);
    return items;
  }

  const concrete = "#e4e9e3", steel = "#79908b", tar = "#93a5a1", dark = "#334843", safety = "#e8bc68", white = "#f2f4ee";

  // Ground, haul road and markings.
  box(0, -0.32, 0, 150, 0.58, 110, "#b9cab8", scene, false);
  box(0, -0.02, -4.6, 44, 0.04, 6.2, "#cdd5cd", scene, false);
  box(0, 0, 0, 72, 0.12, 7, tar, scene, false);
  for (let i = 0; i < 9; i++) {
    const x = -34 + i * 3.2;
    if (x < -7) box(x, 0.065, 0, 1.6, 0.01, 0.12, white, scene, false);
  }
  for (let i = 0; i < 6; i++) box(13 + i * 3.2, 0.065, 0, 1.6, 0.01, 0.12, white, scene, false);
  // Stop line and "slow" chevrons before the deck.
  box(-5.75, 0.066, 0, 0.32, 0.01, 3.2, white, scene, false);
  for (const x of [-15.5, -14.6]) {
    for (const side of [-1, 1]) {
      const chevron = box(x, 0.066, side * 0.42, 0.14, 0.01, 0.95, white, scene, false);
      chevron.rotation.y = side * 0.75;
    }
  }

  // Weighbridge deck with load cells and junction boxes.
  box(0, 0.008, 0, 10.6, 0.112, 3.38, dark);
  box(0, 0.068, 0, 10.4, 0.04, 3.25, steel);
  for (let i = 0; i < 23; i++) box(-5.05 + i * 0.46, 0.09, 0, 0.018, 0.004, 3.05, "#667d77", scene, false);
  for (const edge of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const bar = box(edge * (6.65 + i * 0.25), 0.067, -2.08, 0.16, 0.012, 0.4, concrete, scene, false);
      bar.rotation.y = 0.55;
    }
  }
  const deckEdges = [];
  for (const side of [-1, 1]) {
    deckEdges.push(box(0, 0.1, side * 1.61, 10.4, 0.025, 0.065, glow(mint, 0.15), scene, false));
    box(0, 0.073, side * 2.38, 46, 0.018, 0.07, concrete, scene, false);
    for (const x of [-4, -1.3, 1.3, 4]) box(x, 0.28, side * 1.81, 0.12, 0.42, 0.12, concrete);
  }
  const loadCells = [];
  for (const x of [-4.7, -1.6, 1.6, 4.7]) for (const side of [-1, 1]) {
    box(x, 0.06, side * 1.82, 0.28, 0.12, 0.2, dark, scene, false);
    loadCells.push(mesh(new T.CylinderGeometry(0.06, 0.06, 0.03, 16), glow(mint, 0), x, 0.135, side * 1.82, scene, false));
  }
  box(-0.9, 0.36, -2.25, 0.36, 0.5, 0.2, "#d7ddd6");
  box(-0.9, 0.04, -2.9, 0.08, 0.04, 1.2, dark, scene, false);

  // Distant hills.
  for (const [x, z, size] of [[-30, -26, 15], [-8, -32, 20], [18, -34, 22], [40, -28, 16]]) {
    const hill = mesh(new T.SphereGeometry(1, 24, 12), "#adc2b2", x, -2, z, scene, false);
    hill.scale.set(size, 6, size * 0.6);
  }

  // Ore stockpiles and a radial stacker behind the fence.
  const pileGeometry = new T.ConeGeometry(1, 1, 9, 2);
  for (const [x, z, r, h, color] of [[-21, -15, 6.2, 3.8, "#8c5a48"], [-11.5, -17.5, 5, 3, "#7a5246"], [-28, -21, 5.5, 3.4, "#94634f"], [16, -16, 4.6, 2.8, "#6e5a52"]]) {
    const pile = mesh(pileGeometry, new T.MeshStandardMaterial({ color, roughness: 1, flatShading: true }), x, h / 2 - 0.05, z);
    pile.scale.set(r, h, r * 0.8);
    pile.rotation.y = x;
  }
  const stacker = group(-21, 0, -15);
  const boom = box(-4.2, 2.6, 2.6, 8.8, 0.18, 0.5, steel, stacker);
  boom.rotation.set(0, 0.55, 0.36);
  box(-7.4, 0.9, 4.6, 0.25, 1.8, 0.25, dark, stacker);
  box(-7.4, 0.3, 4.6, 1.2, 0.6, 1, safety, stacker);

  // Trees around the site edge.
  const random = seeded(418);
  const trees = [];
  for (let i = 0; i < 64; i++) {
    const x = -46 + random() * 92;
    const z = random() > 0.35 ? -11 - random() * 14 : 8 + random() * 10;
    if (z < 0 && Math.abs(x + 18) < 14) continue;
    trees.push([x, z, 0.8 + random() * 0.7]);
  }
  instanced(new T.CylinderGeometry(0.12, 0.16, 1, 8), "#6d5b48", trees.map(([x, z, s]) => [x, 0.1 + s * 0.5, z, s, s, s]));
  const canopy = new T.IcosahedronGeometry(1, 1);
  instanced(canopy, new T.MeshStandardMaterial({ color: "#6f9a6b", roughness: 0.9, flatShading: true }),
    trees.filter((_, i) => i % 2).map(([x, z, s]) => [x, 1.2 + s * 1.3, z, s * 1.05, s * 1.35, s * 1.05]));
  instanced(canopy, new T.MeshStandardMaterial({ color: "#5c8a63", roughness: 0.9, flatShading: true }),
    trees.filter((_, i) => i % 2 === 0).map(([x, z, s]) => [x, 1.1 + s * 1.2, z, s * 0.9, s * 1.6, s * 0.9]));

  // Scale house with a lit operator window and roof unit.
  box(1.1, 1.17, -4.8, 4.8, 2.34, 2.7, concrete);
  box(1.1, 2.44, -4.8, 5.05, 0.22, 2.96, steel);
  box(2.6, 2.7, -5.2, 0.9, 0.32, 0.7, "#c6cec8");
  box(1.1, 1.58, -3.43, 3.4, 0.68, 0.055, "#3d5a5b");
  const windowGlow = box(1.1, 1.58, -3.45, 3.3, 0.6, 0.02, glow("#bfe9dd", 0.25), scene, false);
  windowGlow.material.transparent = true;
  windowGlow.material.opacity = 0.55;
  for (const x of [-0.57, 0.55, 1.66, 2.79]) box(x, 1.58, -3.39, 0.05, 0.7, 0.07, steel);
  box(1.1, 1.1, -3.34, 3.62, 0.12, 0.26, concrete);
  box(-1.0, 0.95, -3.44, 0.7, 1.9, 0.05, "#5d7672");
  // Perimeter fence.
  const fencePosts = [];
  for (let i = 0; i < 31; i++) fencePosts.push([-17 + i * 1.18, 0.67, -7.6]);
  instanced(unitBox, steel, fencePosts.map(([x, y, z]) => [x, y, z, 0.07, 1.28, 0.09]));
  for (const y of [0.32, 0.85, 1.24]) box(0.7, y, -7.6, 35.4, 0.036, 0.04, steel);

  // Light masts.
  for (const [x, z] of [[-13, -6.2], [12, -6.2]]) {
    box(x, 3.2, z, 0.16, 6.4, 0.16, steel);
    box(x, 6.45, z + 0.3, 1.1, 0.14, 0.5, dark);
    box(x, 6.36, z + 0.3, 0.9, 0.04, 0.36, glow("#fff6d6", 0.6), scene, false);
  }

  // Lane cameras (plate, deck and exit).
  for (const x of [-11, 1, 8.3]) {
    box(x, 1.1, 2.84, 0.1, 2.2, 0.1, steel);
    box(x, 2.18, 2.7, 0.24, 0.18, 0.42, concrete);
    box(x, 2.18, 2.46, 0.17, 0.13, 0.05, dark);
    mesh(new T.SphereGeometry(0.03, 8, 6), flat(alert), x + 0.08, 2.3, 2.48, scene, false);
  }

  // Signal and exit barrier.
  box(6.65, 1.25, 2.83, 0.095, 2.5, 0.095, steel);
  box(6.65, 2.43, 2.83, 0.24, 0.59, 0.24, dark);
  const signal = mesh(new T.SphereGeometry(0.084, 12, 8), glow(mint), 6.65, 2.36, 2.965);
  const stopSignal = mesh(new T.SphereGeometry(0.084, 12, 8), glow("#d05c41", 1.4), 6.65, 2.55, 2.965);
  box(8.3, 0.56, -2.29, 0.32, 1.12, 0.35, dark);
  const barrier = group(8.3, 1.05, -2.29);
  box(0, 0, 2.29, 0.12, 0.1, 4.58, concrete, barrier);
  for (let i = 0; i < 8; i++) box(0.065, 0, 0.43 + i * 0.53, 0.018, 0.1, 0.16, "#a95c44", barrier);

  // Spectral load scanner gantry, mounted upstream of the deck.
  const scanStop = -8.5;
  const bedCenter = -0.85;
  const sensorX = scanStop + bedCenter;
  // Single rear pole keeps the camera's view of the load clear.
  box(sensorX, 1.99, -2.77, 0.22, 3.98, 0.25, dark);
  box(sensorX, 0.12, -2.77, 0.45, 0.24, 0.47, concrete);
  box(sensorX, 3.94, -1.38, 0.2, 0.2, 2.98, steel);
  box(sensorX, 3.76, 0, 0.57, 0.24, 0.38, dark);
  const lens = box(sensorX, 3.625, 0, 0.37, 0.06, 0.16, glow(cyan, 0.2), scene, false);
  for (const z of [-1.45, 1.45]) {
    box(scanStop - 0.2, 0.067, z, 5.9, 0.013, 0.07, safety, scene, false);
    box(scanStop + 2.82, 0.067, z * 0.78, 0.11, 0.013, 0.45, safety, scene, false);
  }

  // Overhead weight display board beside the deck.
  const boardCanvas = document.createElement("canvas");
  boardCanvas.width = 640;
  boardCanvas.height = 200;
  const board = boardCanvas.getContext("2d");
  const boardTexture = canvasTexture(boardCanvas);
  const boardGroup = group(-3.15, 0, -3.25);
  boardGroup.rotation.y = 0.18;
  for (const x of [-1.15, 1.15]) box(x, 1.25, 0, 0.1, 2.5, 0.1, steel, boardGroup);
  box(0, 2.95, -0.03, 2.75, 0.95, 0.1, dark, boardGroup);
  const screen = new T.Mesh(new T.PlaneGeometry(2.6, 0.81), new T.MeshBasicMaterial({ map: boardTexture, toneMapped: false }));
  screen.position.set(0, 2.95, 0.026);
  boardGroup.add(screen);
  let boardKey;
  function writeBoard(kg, status, color) {
    const text = formatKg(kg);
    if (boardKey === text + status) return;
    boardKey = text + status;
    board.fillStyle = "#0d1f1c";
    board.fillRect(0, 0, 640, 200);
    board.font = "600 26px 'JetBrains Mono', ui-monospace, monospace";
    board.fillStyle = "#8fb8ab";
    board.textBaseline = "top";
    board.fillText("GROSS · KG", 30, 22);
    board.fillText(load.plate, 30, 158);
    board.fillStyle = color;
    board.beginPath();
    board.roundRect(452, 16, 162, 40, 10);
    board.fill();
    board.fillStyle = "#0d1f1c";
    board.textAlign = "center";
    board.fillText(status, 533, 24);
    board.textAlign = "right";
    board.fillStyle = color;
    board.font = "700 104px 'JetBrains Mono', ui-monospace, monospace";
    board.fillText(text, 612, 60);
    board.textAlign = "left";
    boardTexture.needsUpdate = true;
  }

  // Haul trucks: the one being weighed and one queued behind it.
  const oreGeometry = new T.DodecahedronGeometry(1);
  const oreColors = ["#503e38", "#765044", "#654c46", "#51484a", "#985e48"];
  const tireGeometry = new T.CylinderGeometry(0.39, 0.39, 0.22, 24);
  const rimGeometry = new T.CylinderGeometry(0.19, 0.19, 0.022, 20);
  const plateGeometry = new T.PlaneGeometry(0.68, 0.18);
  function buildTruck(x, cab, plateText) {
    const truck = group(x, 0.06, 0);
    box(0, 0.48, 0, 4.8, 0.24, 1.65, dark, truck);
    box(1.66, 0.99, 0, 1.65, 1.38, 1.75, cab, truck);
    box(2.5, 1.32, 0, 0.05, 0.44, 1.43, dark, truck);
    box(-0.83, 0.67, 0, 3.18, 0.28, 1.86, dark, truck);
    for (const bx of [-2.38, 0.72]) box(bx, 1.18, 0, 0.08, 0.86, 1.86, steel, truck);
    for (const side of [-1, 1]) {
      const z = side * 0.944;
      box(-0.83, 1.18, side * 0.9, 3.18, 0.86, 0.075, steel, truck);
      box(1.61, 1.33, side * 0.88, 1.1, 0.39, 0.034, "#455b60", truck);
      box(1.43, 0.87, side * 0.885, 0.82, 0.58, 0.034, "#c8d3cf", truck);
      box(1.14, 1.04, side * 0.913, 0.16, 0.036, 0.03, dark, truck);
      box(2.12, 1.32, side * 1.015, 0.07, 0.07, 0.27, dark, truck);
      box(2.16, 1.35, side * 1.13, 0.14, 0.24, 0.09, dark, truck);
      box(1.44, 0.42, z, 0.85, 0.095, 0.24, steel, truck);
      for (const bx of [-2.31, -1.73, -1.15, -0.57, 0.01, 0.59]) box(bx, 1.04, z, 0.064, 0.94, 0.055, concrete, truck);
      box(-0.87, 1.61, z, 3.12, 0.085, 0.1, concrete, truck);
      box(2.51, 0.86, side * 0.65, 0.035, 0.19, 0.29, "#f6ead0", truck);
      box(-2.45, 0.78, side * 0.65, 0.045, 0.14, 0.27, "#97594e", truck);
    }
    box(1.66, 1.72, 0, 0.5, 0.06, 0.3, amber, truck);
    for (let i = 0; i < 4; i++) box(2.507, 0.8 + i * 0.065, 0, 0.025, 0.025, 0.77, dark, truck);
    box(2.52, 0.52, 0, 0.155, 0.2, 1.79, steel, truck);
    box(-2.46, 0.53, 0, 0.15, 0.16, 1.83, dark, truck);
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 8; column++) {
        const index = row * 8 + column;
        const ox = -2.02 + column * 0.34 + Math.sin(index * 2) * 0.045;
        const oz = -0.53 + row * 0.35 + Math.cos(index * 3) * 0.045;
        // Bound the rotated stone by its largest radius and leave clearance at each inner wall.
        const wallClearance = Math.min(ox + 2.34, 0.68 - ox, 0.8625 - Math.abs(oz));
        const size = Math.min(0.24 + (index * 7 % 11) * 0.013, (wallClearance - 0.02) / 1.45);
        const pileHeight = 1.42 - 0.21 * (Math.abs(oz) / 0.58) ** 2;
        const stone = mesh(oreGeometry, oreColors[index % oreColors.length], ox, pileHeight, oz, truck);
        stone.scale.set(size * 1.3, size * 1.45, size);
        stone.rotation.set(index * 0.6, index * 1.1, index * 0.26);
      }
    }
    const wheels = [];
    for (const ax of axlePositions) for (const side of [-1, 1]) {
      const wheel = new T.Group();
      wheel.position.set(ax, 0.39, side * 0.87);
      truck.add(wheel);
      const tire = mesh(tireGeometry, "#293432", 0, 0, 0, wheel);
      tire.rotation.x = Math.PI / 2;
      const rim = mesh(rimGeometry, steel, 0, 0, side * 0.114, wheel);
      rim.rotation.x = Math.PI / 2;
      for (let lug = 0; lug < 6; lug++) {
        const angle = lug * Math.PI / 3;
        box(Math.cos(angle) * 0.11, Math.sin(angle) * 0.11, side * 0.13, 0.032, 0.032, 0.018, concrete, wheel);
      }
      wheels.push(wheel);
    }
    const plateCanvas = document.createElement("canvas");
    plateCanvas.width = 180;
    plateCanvas.height = 48;
    const ink = plateCanvas.getContext("2d");
    ink.fillStyle = "#f7fbf7";
    ink.fillRect(0, 0, 180, 48);
    ink.fillStyle = "#243831";
    ink.textAlign = "center";
    ink.font = "bold 32px monospace";
    ink.fillText(plateText, 90, 35);
    const plate = new T.Mesh(plateGeometry, new T.MeshBasicMaterial({ map: canvasTexture(plateCanvas) }));
    plate.rotation.y = Math.PI / 2;
    plate.position.set(2.535, 0.65, 0);
    truck.add(plate);
    return { truck, wheels, plate };
  }
  const { truck, wheels, plate } = buildTruck(-13, concrete, load.plate);
  const queued = buildTruck(-22, "#e2c06e", "SIM 307");

  // Scanner beam, sweep line and spectral grid on the exposed load.
  const beamGeometry = new T.BufferGeometry();
  const beamPositions = new T.Float32BufferAttribute(new Float32Array(12), 3);
  beamGeometry.setAttribute("position", beamPositions);
  beamGeometry.setIndex([0, 1, 2, 0, 2, 3]);
  const beam = new T.Mesh(beamGeometry, new T.MeshBasicMaterial({ color: cyan, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
  beam.frustumCulled = false;
  scene.add(beam);
  const sweepLine = box(0, 0, 0, 0.05, 0.03, 1.8, flat(cyan), truck, false);
  const scanned = box(0, 0, 0, 1, 0.012, 1.68, flat(cyan, 0.2), truck, false);
  scanned.renderOrder = 4;

  // Detection overlays: corner brackets, a soft fill and a label for each tracked object.
  const corners = [];
  for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) {
    corners.push(x * 0.58, y, z, x, y, z, x, y * 0.58, z, x, y, z, x, y, z * 0.58, x, y, z);
  }
  const brackets = new T.BufferGeometry();
  brackets.setAttribute("position", new T.Float32BufferAttribute(corners, 3));

  function label() {
    const spriteMaterial = new T.SpriteMaterial({ depthTest: false, depthWrite: false, transparent: true, sizeAttenuation: false, toneMapped: false });
    const sprite = new T.Sprite(spriteMaterial);
    sprite.center.set(0.5, 0);
    sprite.renderOrder = 30;
    sprite.visible = false;
    scene.add(sprite);
    let key;
    sprite.write = (text, color, height = 0.03) => {
      if (key === text + color + height) return;
      key = text + color + height;
      const source = document.createElement("canvas");
      const context = source.getContext("2d");
      const font = "700 34px 'JetBrains Mono', ui-monospace, monospace";
      context.font = font;
      const width = Math.ceil(context.measureText(text).width) + 64;
      source.width = width;
      source.height = 64;
      context.font = font;
      context.fillStyle = color;
      context.beginPath();
      context.roundRect(0, 0, width, 64, 14);
      context.fill();
      context.fillStyle = "#0d221e";
      context.beginPath();
      context.arc(26, 32, 7, 0, Math.PI * 2);
      context.fill();
      context.textBaseline = "middle";
      context.fillText(text, 44, 34);
      if (spriteMaterial.map) {
        textures.delete(spriteMaterial.map);
        spriteMaterial.map.dispose();
      }
      spriteMaterial.map = canvasTexture(source);
      spriteMaterial.needsUpdate = true;
      sprite.scale.set(height * width / 64, height, 1);
    };
    return sprite;
  }

  function tracker() {
    const lines = new T.LineSegments(brackets, new T.LineBasicMaterial({ color: mint, toneMapped: false, depthTest: false, transparent: true }));
    lines.renderOrder = 25;
    const fill = new T.Mesh(unitBox, new T.MeshBasicMaterial({ color: mint, transparent: true, opacity: 0.08, depthWrite: false, toneMapped: false }));
    const tag = label();
    scene.add(lines, fill);
    return {
      hide() { lines.visible = fill.visible = tag.visible = false; },
      show(position, size, text, color = mint, height, tagOffset = 0.06) {
        lines.visible = fill.visible = tag.visible = true;
        lines.position.copy(position);
        fill.position.copy(position);
        lines.scale.copy(size);
        fill.scale.copy(size).multiplyScalar(1.001);
        lines.material.color.set(color);
        fill.material.color.set(color);
        tag.position.set(position.x, position.y + size.y / 2 + tagOffset, position.z);
        tag.write(text, color, height);
      },
    };
  }
  const trackers = [tracker(), tracker(), tracker()];
  const at = new T.Vector3();
  const size = new T.Vector3();

  // Audit pins appear over each recorded check at the end of the replay.
  const gross = formatKg(load.grossKg);
  const records = [
    { x: -14.2, z: 0.4, text: `01 PLATE ${load.plate}`, color: mint },
    { x: sensorX, z: 0.6, text: `02 ${(mineral ?? "REVIEW").toUpperCase()} ${load.sample}`, color: mineral ? mint : amber },
    { x: 0, z: 0.4, text: `03 GROSS ${gross} KG`, color: mint },
    { x: 8.3, z: 0.8, text: exitAuthorised ? "04 EXIT AUTHORISED" : "04 VEHICLE HELD", color: exitAuthorised ? mint : alert },
  ];
  const pins = records.map(({ x, z, text, color }) => {
    const pin = group(x, 0, z);
    const stem = box(0, 1.1, 0, 0.05, 2.2, 0.05, flat(color), pin, false);
    const head = mesh(new T.SphereGeometry(0.2, 16, 12), flat(color), 0, 2.25, 0, pin, false);
    const base = new T.Mesh(new T.RingGeometry(0.35, 0.5, 32), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.14;
    pin.add(base);
    const tag = label();
    tag.write(text, color, 0.026);
    tag.position.set(x, 2.55, z);
    pin.visible = false;
    return { pin, stem, head, tag };
  });

  const shots = [
    { time: 0, eye: [-6.2, 6.4, 11.6], focus: [-12.4, 1, 0] },
    { time: timing.plate - 0.6, eye: [-4.4, 3.1, 5.2], focus: [-8.4, 1.05, 0] },
    { time: timing.scan, eye: [scanStop - 1.4, 6.6, 4.9], focus: [scanStop - 0.62, 1.7, 0] },
    { time: timing.mineral, eye: [scanStop - 1.55, 6.25, 4.5], focus: [scanStop - 0.45, 1.75, 0] },
    { time: timing.departScanner, eye: [scanStop - 0.4, 6.2, 10.2], focus: [scanStop + 2.2, 1, 0] },
    { time: timing.axleCheck, eye: [-3.4, 5.1, 10.6], focus: [-3.6, 1, -0.4] },
    { time: timing.stopped, eye: [0.4, 5.6, 10.6], focus: [-0.6, 1.45, -1] },
    { time: timing.weight, eye: [-0.4, 5.9, 9.8], focus: [-0.9, 1.5, -1] },
    { time: timing.permit, eye: [5.4, 6, 10.2], focus: [3, 1, 0] },
    { time: timing.exit, eye: [9.6, 6.1, 11.2], focus: [4.6, 1, 0] },
    { time: timing.audit, eye: [3.5, 14.5, 22], focus: [-1.5, 0.6, -1] },
    { time: timing.end, eye: [5, 18, 27], focus: [-1, 0.6, -1] },
  ];
  let narrow = false;
  const eye = new T.Vector3();
  const focus = new T.Vector3();

  function deckReading(x, time) {
    const onDeck = axlePositions.map((axle, i) => axleShare[i] * clamp((deckHalf + 0.2 - Math.abs(x + axle)) / 0.4));
    const share = onDeck[0] + onDeck[1];
    if (share === 0) return { kg: 0, status: "ZERO", color: "#8fb8ab" };
    if (time >= timing.weight && time < timing.exit + 0.8) return { kg: load.grossKg, status: "STABLE", color: mint };
    let kg = load.grossKg * share;
    if (time >= timing.stopped && time < timing.weight) {
      const settle = time - timing.stopped;
      kg += 900 * Math.exp(-1.6 * settle) * Math.sin(settle * 8.5);
    }
    return { kg: Math.max(0, Math.round(kg / 20) * 20), status: "MOTION", color: amber };
  }

  function draw(time) {
    const approach = (13 + scanStop) * ease(time / timing.scan);
    const toDeck = -scanStop * ease((time - timing.departScanner) / (timing.stopped - timing.departScanner));
    const exitStart = timing.exit + 0.8;
    const canExit = exitAuthorised && time >= timing.exit;
    const exit = canExit ? 15 * ease((time - exitStart) / (timing.end - exitStart)) : 0;
    const x = -13 + approach + toDeck + exit;
    const deckRise = (axle) => 0.028 * ease((deckHalf + 0.1 - Math.abs(x + axle)) / 0.2);
    const [rearRise, frontRise] = axlePositions.map(deckRise);
    truck.position.set(x, 0.06 + (rearRise + frontRise) / 2, 0);
    truck.rotation.z = Math.atan2(frontRise - rearRise, axlePositions[1] - axlePositions[0]);
    wheels.forEach((wheel) => { wheel.rotation.z = -(approach + toDeck + exit) / 0.39; });

    // The queued truck creeps up to the stop line once the lane clears.
    const queueMove = 9 * ease((time - exitStart) / (timing.end - exitStart));
    queued.truck.position.x = -22 + queueMove;
    queued.wheels.forEach((wheel) => { wheel.rotation.z = -queueMove / 0.39; });

    signal.material.emissiveIntensity = canExit ? 1.4 : 0;
    stopSignal.material.emissiveIntensity = canExit ? 0 : 1.4;
    barrier.rotation.x = canExit ? -Math.PI / 2 * ease((time - timing.exit) / (exitStart - timing.exit)) : 0;

    // Live scale reading on the board, deck edge and load cells.
    const reading = deckReading(x, time);
    writeBoard(reading.kg, reading.status, reading.color);
    const weighing = reading.kg > 0;
    const pulse = 0.5 + 0.5 * Math.sin(time * 6);
    loadCells.forEach((cell, i) => {
      cell.material.color.set(weighing ? reading.color : "#5d7672");
      cell.material.emissive.set(weighing ? reading.color : "#000000");
      cell.material.emissiveIntensity = weighing ? 0.6 + 0.8 * (reading.status === "STABLE" ? 1 : (pulse + i * 0.1) % 1) : 0;
    });
    deckEdges.forEach((edge) => {
      edge.material.color.set(weighing ? reading.color : mint);
      edge.material.emissive.set(weighing ? reading.color : mint);
      edge.material.emissiveIntensity = weighing ? 0.9 : 0.15;
    });

    // Spectral scanner sweep.
    const scanning = time >= timing.scan && time < timing.mineral;
    const sweep = ease((time - timing.scan - 0.3) / (timing.mineral - timing.scan - 0.6));
    const sweepX = T.MathUtils.lerp(-2.3, 0.62, sweep);
    lens.material.emissiveIntensity = scanning ? 1.6 + pulse : 0.2;
    beam.visible = sweepLine.visible = scanning;
    scanned.visible = time >= timing.scan && time < timing.departScanner;
    if (scanned.visible) {
      const reach = time < timing.mineral ? sweep : 1;
      const width = Math.max(0.01, 2.92 * reach);
      scanned.scale.x = width;
      scanned.position.set(-2.3 + width / 2, 1.62, 0);
      scanned.material.color.set(time < timing.mineral ? cyan : mint);
    }
    if (scanning) {
      sweepLine.position.set(sweepX, 1.64, 0);
      const worldX = x + sweepX;
      beamPositions.setXYZ(0, sensorX, 3.6, -0.12);
      beamPositions.setXYZ(1, worldX, 1.66, -0.86);
      beamPositions.setXYZ(2, worldX, 1.66, 0.86);
      beamPositions.setXYZ(3, sensorX, 3.6, 0.12);
      beamPositions.needsUpdate = true;
    }

    // Detection boxes and labels.
    trackers.forEach((item) => item.hide());
    if (time >= 1 && time < timing.scan - 0.3) {
      at.set(x + 0.03, truck.position.y + 1.02, 0);
      trackers[0].show(at, size.set(5.15, 1.95, 2.15), time < timing.plate ? "VEHICLE 0.94" : `HAUL TRUCK ${load.plate}`);
    }
    if (time >= timing.plate && time < timing.scan) {
      at.set(x + 2.56, truck.position.y + 0.65, 0);
      trackers[1].show(at, size.set(0.08, 0.26, 0.8), `PLATE ${load.plate} 0.99`, mint, 0.026);
    }
    if (time >= timing.scan && time < timing.departScanner) {
      at.set(x + bedCenter, truck.position.y + 1.5, 0);
      const found = time >= timing.mineral;
      trackers[2].show(at, size.set(3.1, 0.55, 1.8),
        !found ? `SCANNING ${load.sample}` : mineral ? `${mineral.toUpperCase()} MATCH` : "REVIEW NEEDED",
        !found ? cyan : mineral ? mint : amber, 0.028);
    }
    if (time >= timing.axleCheck && time < timing.weight) {
      axlePositions.forEach((axle, i) => {
        const axleX = x + axle;
        const inside = Math.abs(axleX) + 0.39 <= deckHalf;
        at.set(axleX, 0.45, 0);
        trackers[i].show(at, size.set(0.95, 0.9, 2.2), `AXLE ${i + 1} ${inside ? "ON DECK" : "OFF DECK"}`, inside ? mint : amber, 0.024, -0.02);
      });
    }
    if (time >= timing.stopped && time < timing.exit) {
      at.set(x + 0.03, truck.position.y + 1.02, 0);
      const stable = time >= timing.weight;
      if (time >= timing.weight) {
        trackers[2].show(at, size.set(5.15, 1.95, 2.15),
          time < timing.permit ? `GROSS ${gross} KG` : exitAuthorised ? "PERMIT MATCHED" : "PERMIT MISMATCH",
          time < timing.permit || exitAuthorised ? mint : alert);
      } else {
        trackers[2].show(at, size.set(5.15, 1.95, 2.15), stable ? "" : "SETTLING…", amber);
      }
    }
    if (time >= timing.exit && time < timing.audit) {
      at.set(8.3, 1.05, 0);
      trackers[0].show(at, size.set(0.5, 0.6, 4.7), exitAuthorised ? "BARRIER OPEN" : "BARRIER HELD", exitAuthorised ? mint : alert, 0.026);
    }

    pins.forEach(({ pin, tag, head }, index) => {
      const start = timing.audit + 0.5 + index * 0.45;
      const grow = ease((time - start) / 0.5);
      pin.visible = tag.visible = time >= start;
      pin.scale.set(1, Math.max(0.01, grow), 1);
      head.scale.setScalar(1 + 0.1 * Math.sin(time * 4 + index));
    });

    const step = Math.min(shots.findLastIndex((shot) => time >= shot.time), shots.length - 2);
    const from = shots[step], to = shots[step + 1];
    const blend = ease((time - from.time) / (to.time - from.time));
    focus.set(...from.focus.map((value, i) => mix(value, to.focus[i], blend)));
    eye.set(...from.eye.map((value, i) => mix(value, to.eye[i], blend)));
    // Portrait screens pull the camera back so the subject stays in frame.
    if (narrow) eye.sub(focus).multiplyScalar(1.45).add(focus);
    camera.position.copy(eye);
    camera.lookAt(focus);
    renderer.render(scene, camera);
  }

  return {
    draw,
    resize() {
      const { clientWidth, clientHeight } = canvas;
      camera.aspect = clientWidth / Math.max(1, clientHeight);
      narrow = camera.aspect < 1.2;
      camera.fov = narrow ? 44 : 36;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    },
    dispose() {
      const resources = new Set();
      scene.traverse((item) => {
        if (item.geometry) resources.add(item.geometry);
        [item.material].flat().forEach((entry) => entry && resources.add(entry));
      });
      resources.forEach((resource) => resource.dispose());
      textures.forEach((texture) => texture.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
