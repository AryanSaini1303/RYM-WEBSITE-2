import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { events, inspection, stageAt, zoneAt, zones } from "./demoStory";

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const mix = (a, b, n) => a + (b - a) * n;
// Small deterministic random so the scene looks the same on every load.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

export function createPlant(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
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
  skyGradient.addColorStop(0, "#b9d4de");
  skyGradient.addColorStop(0.55, "#dde9e8");
  skyGradient.addColorStop(1, "#e9efe9");
  skyContext.fillStyle = skyGradient;
  skyContext.fillRect(0, 0, 2, 256);
  scene.background = canvasTexture(sky);
  scene.fog = new T.FogExp2("#dfe9e6", 0.0085);

  const camera = new T.PerspectiveCamera(37, 1, 0.1, 220);
  scene.add(new T.HemisphereLight("#f4fbff", "#97a89a", 1.9));
  const sun = new T.DirectionalLight("#fff4e2", 2.5);
  sun.position.set(-19, 33, 14);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.045;
  sun.shadow.radius = 3;
  scene.add(sun);

  const palette = {};
  const material = (color, roughness = 0.82, metalness = 0) =>
    palette[color + roughness + metalness] ??= new T.MeshStandardMaterial({ color, roughness, metalness });
  const mesh = (geometry, color, x, y, z, parent = scene, shadows = true) => {
    const item = new T.Mesh(geometry, typeof color === "string" ? material(color) : color);
    item.position.set(x, y, z);
    item.castShadow = shadows;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  };
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const box = (x, y, z, w, h, d, color, parent, shadows) => {
    const item = mesh(unitBox, color, x, y, z, parent, shadows);
    item.scale.set(w, h, d);
    return item;
  };
  const group = (x, y, z, parent = scene) => {
    const item = new T.Group();
    item.position.set(x, y, z);
    parent.add(item);
    return item;
  };
  const instanced = (geometry, color, placements, shadows = true) => {
    const items = new T.InstancedMesh(geometry, typeof color === "string" ? material(color) : color, placements.length);
    const matrix = new T.Matrix4();
    const quaternion = new T.Quaternion();
    placements.forEach(([x, y, z, sx = 1, sy = 1, sz = 1, ry = 0], index) => {
      quaternion.setFromAxisAngle(new T.Vector3(0, 1, 0), ry);
      items.setMatrixAt(index, matrix.compose(new T.Vector3(x, y, z), quaternion, new T.Vector3(sx, sy, sz)));
    });
    items.castShadow = shadows;
    items.receiveShadow = true;
    scene.add(items);
    return items;
  };

  const white = "#f1f0ea", steel = "#a4afb0", dark = "#46555a", road = "#8b9697", mint = "#5fe0b0";
  const teal = "#1f7a6a", amber = "#f9ad50", alert = "#ff6b57", safety = "#f2c230";

  // Ground, site pad and roads.
  box(0, -0.66, 0, 180, 0.3, 150, "#b5c8b0", scene, false);
  box(-3, -0.34, 3, 37, 0.65, 38, "#d3d8d1");
  box(-3, 0.0, 3, 36.2, 0.02, 37.2, "#c9cfc8", scene, false);
  box(-2, 0.025, 6, 34, 0.07, 24, road, scene, false);
  box(2, 0.025, 19, 6, 0.08, 4, road, scene, false);
  box(2, -0.36, 40, 6, 0.6, 38, road, scene, false);
  for (let i = 0; i < 9; i++) box(2, -0.05, 24 + i * 3.6, 0.12, 0.02, 1.6, "#eef0e6", scene, false);
  // Yellow safety edge lines along the yard road.
  for (const z of [-5.95, 17.95]) box(-2, 0.065, z, 34, 0.012, 0.09, safety, scene, false);
  for (const x of [-18.95, 14.95]) box(x, 0.065, 6, 0.09, 0.012, 24, safety, scene, false);

  // Rolling hills with survey-point dots on the horizon.
  for (const [x, z, w, h, d] of [[-31,-22,19,8,15],[-53,-29,22,11,17],[40,-30,22,9,14],[63,-37,27,11,17],[28,-52,17,8,13]]) {
    const hill = mesh(new T.SphereGeometry(1, 32, 16), "#a9c0a6", x, -2, z, scene, false);
    hill.scale.set(w, h, d);
    const points = [];
    for (const latitude of [0.27, 0.47, 0.66]) {
      for (let i = 0; i < 65; i++) {
        const angle = i / 65 * Math.PI * 2;
        points.push(new T.Vector3(x + Math.cos(angle) * w * Math.cos(latitude), h * Math.sin(latitude) - 1.97, z + Math.sin(angle) * d * Math.cos(latitude)));
      }
    }
    scene.add(new T.Points(new T.BufferGeometry().setFromPoints(points), new T.PointsMaterial({ color: "#86a08c", size: 0.16 })));
  }

  // Trees around the site edge.
  const random = seeded(218);
  const trees = [];
  for (let i = 0; i < 70; i++) {
    const angle = random() * Math.PI * 2;
    const x = -3 + Math.cos(angle) * (24 + random() * 16);
    const z = 3 + Math.sin(angle) * (23 + random() * 14);
    if (Math.abs(x - 2) < 5 && z > 18) continue;
    trees.push([x, z, 0.8 + random() * 0.7]);
  }
  instanced(new T.CylinderGeometry(0.12, 0.16, 1, 8), "#6d5b48", trees.map(([x, z, s]) => [x, 0.1 + s * 0.5, z, s, s, s]));
  const canopy = new T.IcosahedronGeometry(1, 1);
  instanced(canopy, new T.MeshStandardMaterial({ color: "#6f9a6b", roughness: 0.9, flatShading: true }),
    trees.filter((_, i) => i % 2).map(([x, z, s]) => [x, 1.2 + s * 1.3, z, s * 1.05, s * 1.35, s * 1.05]));
  instanced(canopy, new T.MeshStandardMaterial({ color: "#5c8a63", roughness: 0.9, flatShading: true }),
    trees.filter((_, i) => i % 2 === 0).map(([x, z, s]) => [x, 1.1 + s * 1.2, z, s * 0.9, s * 1.6, s * 0.9]));

  // Perimeter fence around the site pad, with a gap at the gate.
  const fencePosts = [];
  for (let x = -21.3; x <= 15.3; x += 1.6) {
    fencePosts.push([x, 0.55, -15.8]);
    if (Math.abs(x - 2) > 3.4) fencePosts.push([x, 0.55, 21.8]);
  }
  for (let z = -15.8; z <= 21.8; z += 1.6) fencePosts.push([-21.3, 0.55, z], [15.3, 0.55, z]);
  instanced(new T.CylinderGeometry(0.04, 0.04, 1.1, 6), "#7c8a8b", fencePosts);
  const fenceMaterial = new T.MeshStandardMaterial({ color: "#8f9c9c", roughness: 0.6, transparent: true, opacity: 0.55 });
  for (const y of [0.4, 1.0]) {
    box(-3, y, -15.8, 36.6, 0.03, 0.03, fenceMaterial, scene, false);
    box(-12.6, y, 21.8, 17.4, 0.03, 0.03, fenceMaterial, scene, false);
    box(10.4, y, 21.8, 9.8, 0.03, 0.03, fenceMaterial, scene, false);
    for (const x of [-21.3, 15.3]) box(x, y, 3, 0.03, 0.03, 37.6, fenceMaterial, scene, false);
  }

  // Factory hall: walls, sawtooth roof with skylights and rooftop solar.
  const roof = group(0, 0, 0);
  box(-2, 0.16, -5, 25, 0.3, 12, "#d9ddd6");
  for (const x of [-14.4, 10.4]) box(x, 2.15, -5, 0.22, 4, 12, white, roof);
  box(-2, 2.15, -10.9, 25, 4, 0.22, white, roof);
  box(-2, 2.15, 0.92, 25, 4, 0.22, white, roof);
  box(-2, 3.86, 1.05, 25.2, 0.42, 0.06, teal, roof);
  box(-2, 0.18, 1.05, 25.2, 0.36, 0.06, "#c3c9c2", roof);
  for (const x of [-14.53, 10.53]) box(x, 3.86, -5, 0.06, 0.42, 12.2, teal, roof);
  const glass = new T.MeshStandardMaterial({ color: "#7fa3b3", roughness: 0.15, metalness: 0.35 });
  for (let i = 0; i < 7; i++) box(0.9 + i * 1.28, 2.25, 1.05, 1.0, 0.9, 0.05, glass, roof, false);
  for (let i = 0; i < 6; i++) box(10.55, 2.25, -9.4 + i * 1.75, 0.05, 0.9, 1.25, glass, roof, false);

  const solarCanvas = document.createElement("canvas");
  solarCanvas.width = 256;
  solarCanvas.height = 512;
  const solarContext = solarCanvas.getContext("2d");
  solarContext.fillStyle = "#c9d3d8";
  solarContext.fillRect(0, 0, 256, 512);
  for (let column = 0; column < 4; column++) {
    for (let row = 0; row < 10; row++) {
      const gradient = solarContext.createLinearGradient(0, row * 51, 0, row * 51 + 48);
      gradient.addColorStop(0, "#2f5277");
      gradient.addColorStop(1, "#1d3550");
      solarContext.fillStyle = gradient;
      solarContext.fillRect(4 + column * 63, 4 + row * 51, 59, 46);
    }
  }
  const solarMaterial = new T.MeshStandardMaterial({ map: canvasTexture(solarCanvas), roughness: 0.3, metalness: 0.25 });
  const solarEdge = material("#c9d3d8", 0.5);
  const slope = Math.atan2(1.55, 5);
  for (let i = 0; i < 5; i++) {
    const profile = new T.Shape();
    profile.moveTo(0, 0); profile.lineTo(5, 0); profile.lineTo(5, 1.55); profile.closePath();
    mesh(new T.ExtrudeGeometry(profile, { depth: 12, bevelEnabled: false }), white, -14.5 + i * 5, 4.15, -11, roof);
    box(-9.5 + i * 5 - 0.05, 5.03, -5, 0.12, 0.72, 11.7, glass, roof);
    const panel = new T.Mesh(unitBox, [solarEdge, solarEdge, solarMaterial, solarEdge, solarEdge, solarEdge]);
    panel.position.set(-12 + i * 5, 4.98, -5);
    panel.rotation.z = slope;
    panel.scale.set(4.3, 0.06, 10.8);
    panel.castShadow = true;
    roof.add(panel);
  }
  // Rooftop vents.
  for (const [x, z] of [[-11, -9.6], [-1, -9.6], [9, -9.6]]) {
    mesh(new T.CylinderGeometry(0.28, 0.28, 0.5, 16), steel, x, 4.9, z, roof);
  }

  // Building sign.
  const signCanvas = document.createElement("canvas");
  signCanvas.width = 640;
  signCanvas.height = 128;
  const signContext = signCanvas.getContext("2d");
  signContext.fillStyle = "#16302c";
  signContext.fillRect(0, 0, 640, 128);
  signContext.fillStyle = mint;
  signContext.fillRect(0, 0, 14, 128);
  signContext.fillStyle = "#ffffff";
  signContext.font = "700 56px Outfit, system-ui, sans-serif";
  signContext.textBaseline = "middle";
  signContext.fillText("PLANT 01", 46, 52);
  signContext.fillStyle = "#a8ebd2";
  signContext.font = "600 26px 'JetBrains Mono', monospace";
  signContext.fillText("VISION MONITORED SITE", 48, 98);
  const sign = new T.Mesh(new T.PlaneGeometry(4.2, 0.84), new T.MeshBasicMaterial({ map: canvasTexture(signCanvas), toneMapped: false }));
  sign.position.set(5.2, 3.15, 1.09);
  roof.add(sign);

  // Loading docks with numbered doors, bollards and dock lights.
  for (let i = 0; i < 6; i++) {
    const x = -12.2 + i * 1.86;
    box(x, 1.05, 1.06, 1.48, 2, 0.17, "#3d5a62");
    for (let j = 0; j < 5; j++) box(x, 0.37 + j * 0.34, 1.16, 1.29, 0.035, 0.035, steel);
    box(x, 2.18, 1.1, 1.62, 0.2, 0.12, safety, roof);
    box(x, 0.1, 2.55, 1.65, 0.13, 2.8, "#e3e4dc");
    for (const side of [-0.7, 0.7]) box(x + side, 0.5, 1.4, 0.12, 0.8, 0.12, safety);
    box(x + 0.55, 2.55, 1.18, 0.16, 0.12, 0.14, i === 1 ? mint : "#ff8a57", roof, false);
  }

  // Container stacks along the west yard.
  const containerColors = ["#2f7f73", "#d5793f", "#3c6e9e", "#c84f43", "#5f8f7a", "#e0a43c"];
  [[-18.6, 8.5], [-18.6, 11.6], [-18.6, 14.7], [-15.9, 10], [-15.9, 13.1]].forEach(([x, z], index) => {
    const levels = index % 2 ? 1 : 2;
    for (let level = 0; level < levels; level++) {
      const color = containerColors[(index * 2 + level) % containerColors.length];
      box(x, 0.66 + level * 1.28, z, 2.4, 1.25, 2.9, color);
      for (let rib = 0; rib < 7; rib++) box(x + 1.21, 0.66 + level * 1.28, z - 1.2 + rib * 0.4, 0.03, 1.1, 0.06, color);
    }
  });

  // Yard light poles.
  for (const [x, z] of [[-17.5, 4], [-6, 17.5], [13.5, 2], [13.5, 15]]) {
    box(x, 2.6, z, 0.12, 5.2, 0.12, "#6f7d7f");
    box(x, 5.2, z, 0.7, 0.12, 0.3, "#6f7d7f");
    box(x, 5.12, z, 0.55, 0.04, 0.22, new T.MeshBasicMaterial({ color: "#fff6d8" }), scene, false);
  }

  // Walkway, lane markings and the marked pedestrian boundary.
  for (let i = 0; i < 9; i++) box(3.35, 0.077, 2.7 + i * 1.9, 0.085, 0.017, 0.86, white, scene, false);
  box(8, 0.066, 7, 3.3, 0.012, 5.4, "#7fb49b", scene, false);
  for (let i = 0; i < 7; i++) box(8, 0.08, 5.1 + i * 0.53, 2.7, 0.02, 0.23, white, scene, false);
  const boundaryMaterial = new T.MeshBasicMaterial({ color: safety, toneMapped: false });
  const boundaryGlow = new T.MeshBasicMaterial({ color: alert, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 7; i++) box(9.14, 0.1, 5.1 + i * 0.53, 0.07, 0.02, 0.26, boundaryMaterial, scene, false);
  box(9.14, 0.09, 6.7, 0.5, 0.01, 3.8, boundaryGlow, scene, false);
  for (const x of [6.25, 9.75]) {
    box(x, 0.65, 7, 0.085, 0.085, 5.2, safety);
    for (const z of [4.4, 6.6, 9.6]) box(x, 0.4, z, 0.15, 0.8, 0.15, dark);
  }

  // Gatehouse and barrier.
  box(5.1, 1.1, 15, 1.7, 2.2, 2.3, white);
  box(5.1, 2.26, 15, 1.95, 0.12, 2.55, teal);
  box(5.1, 1.5, 16.16, 1.26, 0.7, 0.045, glass);
  box(4.24, 1.5, 15, 0.045, 0.7, 1.6, glass);
  const barrier = group(-0.4, 0.96, 15);
  box(-0.4, 0.52, 15, 0.33, 1.04, 0.35, safety);
  box(1.86, 0, 0, 3.72, 0.1, 0.11, white, barrier);
  for (let i = 0; i < 6; i++) box(0.5 + i * 0.54, 0.004, 0.061, 0.13, 0.102, 0.02, alert, barrier);

  // Production line inside the hall.
  const belt = "#34464b", guard = "#2f6b61";
  box(-2, 0.74, -4, 20, 0.31, 1.25, dark);
  box(-2, 0.888, -4, 20, 0.045, 1.16, belt);
  box(-2, 0.89, -4.64, 20.1, 0.13, 0.08, safety);
  box(-3.65, 0.89, -3.36, 16.65, 0.13, 0.08, safety);
  box(7.04, 0.89, -3.36, 2.02, 0.13, 0.08, safety);
  for (const z of [-4.64, -3.36]) {
    for (const x of [-10, -6, -2, 2, 6]) {
      box(x, 0.49, z, 0.12, 0.47, 0.13, dark);
      box(x, 0.33, z, 0.26, 0.04, 0.24, steel);
    }
  }
  for (const x of [-8, -4]) {
    for (const z of [-5.05, -2.95]) box(x, 1.43, z, 0.36, 2.85, 0.36, steel);
    box(x, 2.92, -4, 0.9, 0.37, 2.47, guard);
  }
  // Floor walkway markings inside the hall.
  for (const z of [-6.2, -1.8]) box(-2, 0.32, z, 22, 0.01, 0.08, safety, scene, false);
  // A rear-mounted cantilever keeps the camera's sightline to the part clear.
  box(1, 1.53, -5.03, 0.24, 2.46, 0.31, guard);
  box(1, 2.73, -4.53, 0.28, 0.24, 1.32, guard);
  box(1, 2.52, -4, 0.86, 0.29, 0.55, dark);
  mesh(new T.CylinderGeometry(0.13, 0.17, 0.12, 20), "#253e47", 1, 2.32, -4);
  for (const x of [0.69, 1.31]) box(x, 2.364, -4, 0.045, 0.024, 0.35, new T.MeshBasicMaterial({ color: mint, toneMapped: false }), scene, false);
  const statusMaterial = new T.MeshBasicMaterial({ color: mint, toneMapped: false });
  mesh(new T.SphereGeometry(0.065, 12, 8), statusMaterial, 1, 2.57, -3.714, scene, false);
  // Laser curtain from the inspection head down to the belt.
  const laserMaterial = new T.MeshBasicMaterial({ color: mint, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false, toneMapped: false });
  const laser = new T.Mesh(new T.PlaneGeometry(1, 1), laserMaterial);
  scene.add(laser);

  // The side transfer sits flush with the main belt.
  box(5.35, 0.74, -2.65, 1.34, 0.31, 1.48, guard);
  for (let i = 0; i < 7; i++) {
    const roller = mesh(new T.CylinderGeometry(0.055, 0.055, 1.14, 12), steel, 5.35, 0.855, -3.29 + i * 0.216);
    roller.rotation.z = Math.PI / 2;
  }
  for (const x of [4.69, 6.01]) {
    box(x, 0.91, -2.65, 0.1, 0.15, 1.48, amber);
    box(x, 0.49, -2.12, 0.11, 0.47, 0.13, dark);
  }
  box(5.35, 0.953, -1.91, 1.34, 0.16, 0.1, guard);
  for (let i = 0; i < 6; i++) {
    const stripe = box(4.77 + i * 0.23, 0.314, -1.45, 0.12, 0.009, 0.3, amber, scene, false);
    stripe.rotation.y = -Math.PI / 5;
  }
  box(-8, 1.46, -4, 0.7, 1.45, 0.85, dark);
  const weld = box(-4, 1.28, -4.8, 0.31, 1.2, 0.29, dark);
  weld.rotation.z = -0.5;
  const sparkMaterial = new T.MeshBasicMaterial({ color: "#ffd27a", toneMapped: false });
  const sparks = Array.from({ length: 8 }, () => mesh(new T.SphereGeometry(0.025, 6, 4), sparkMaterial, -4, 0.95, -4.5, scene, false));
  for (let i = 0; i < 4; i++) box(6.6, 0.24 + i * 0.23, -5.75, 1.2, 0.2, 0.95, "#b98c5a");
  // Upstream parts waiting on the belt.
  const queueGeometry = new RoundedBoxGeometry(0.8, 0.13, 0.6, 2, 0.03);
  const queue = [-9.6, -7, -5.6, -4.4].map((x) => mesh(queueGeometry, "#8ba9ad", x, 0.98, -4));

  const part = group(-2.2, 0.911, -4);
  const profile = new T.Shape();
  const outline = [[-0.43, -0.32], [0.07, -0.32], [0.14, -0.19], [0.23, -0.32], [0.43, -0.32], [0.43, 0.32], [-0.43, 0.32]];
  profile.moveTo(...outline[0]);
  outline.slice(1).forEach(([x, y]) => profile.lineTo(x, y));
  profile.closePath();
  const bore = new T.Path();
  bore.absarc(-0.17, 0.015, 0.088, 0, Math.PI * 2, true);
  profile.holes.push(bore);
  const partGeometry = new T.ExtrudeGeometry(profile, { depth: 0.13, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.009, bevelSegments: 1, curveSegments: 12 });
  partGeometry.rotateX(-Math.PI / 2);
  mesh(partGeometry, material("#9db6ba", 0.35, 0.6), 0, 0.009, 0, part);
  const scanMaterial = new T.MeshBasicMaterial({ color: mint, toneMapped: false });
  const scanSegments = Array.from({ length: 2 }, () => {
    const segment = new T.Mesh(unitBox, scanMaterial);
    segment.scale.set(1, 0.006, 0.016);
    segment.position.y = 0.154;
    part.add(segment);
    return segment;
  });
  const defect = new T.Line(
    new T.BufferGeometry().setFromPoints(outline.slice(1, 4).map(([x, y]) => new T.Vector3(x, 0.158, -y))),
    new T.LineBasicMaterial({ color: amber, toneMapped: false }),
  );
  part.add(defect);
  const defectMarker = new T.Mesh(new T.RingGeometry(0.157, 0.174, 32), new T.MeshBasicMaterial({ color: amber, side: T.DoubleSide, toneMapped: false }));
  defectMarker.rotation.x = -Math.PI / 2;
  defectMarker.position.set(0.15, 0.175, 0.28);
  part.add(defectMarker);

  // Camera poles, each with a blinking record light.
  const recordMaterial = new T.MeshBasicMaterial({ color: "#ff4b3e", toneMapped: false });
  const cameraMounts = [[-1.15, 14], [-0.35, 6], [10.3, 7], [-13.6, 1.65], [1, -5.85], [7.7, -6.4]];
  const lens = new T.Vector3();
  const hotspots = zones.map(({ point: [x,,z] }, index) => {
    const [mountX, mountZ] = cameraMounts[index];
    const p = group(mountX, 0, mountZ);
    const height = index >= 4 ? 2.55 : 3.3;
    box(0, height / 2, 0, 0.095, height, 0.095, dark, p);
    box(0, 0.12, 0, 0.32, 0.24, 0.32, steel, p);
    const housing = new T.Group();
    housing.position.y = height;
    p.add(housing);
    housing.lookAt(x, 0.9, z);
    box(0, 0, 0.12, 0.29, 0.24, 0.48, white, housing);
    box(0, 0.14, 0.14, 0.36, 0.03, 0.56, dark, housing);
    box(0, 0, 0.37, 0.19, 0.16, 0.04, "#1c2b2e", housing);
    mesh(new T.SphereGeometry(0.03, 8, 6), recordMaterial, 0.1, 0.07, 0.36, housing, false);
    const ring = mesh(new T.TorusGeometry(0.38, 0.05, 8, 24), new T.MeshBasicMaterial({ color: mint, toneMapped: false }), 0, height, 0, p, false);
    return { p, ring, housing, target: new T.Vector3(x, 0, z) };
  });

  // Field of view cone from the active camera, plus a pulsing ground ring.
  const coneGeometry = new T.ConeGeometry(1, 1, 36, 1, true);
  coneGeometry.translate(0, -0.5, 0);
  coneGeometry.rotateX(-Math.PI / 2);
  const viewCone = new T.Mesh(coneGeometry, new T.MeshBasicMaterial({ color: mint, transparent: true, opacity: 0.1, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
  scene.add(viewCone);
  const coverage = new T.Mesh(new T.CircleGeometry(2.6, 40), new T.MeshBasicMaterial({ color: mint, opacity: 0.18, transparent: true, depthWrite: false, toneMapped: false }));
  coverage.rotation.x = -Math.PI / 2;
  const pulse = new T.Mesh(new T.RingGeometry(0.92, 1, 48), new T.MeshBasicMaterial({ color: mint, transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
  pulse.rotation.x = -Math.PI / 2;
  scene.add(coverage, pulse);

  const truck = group(0, 0, 0);
  const trailer = group(0, 0, 0);
  const forklift = group(0, 0, 0);
  const worker = group(0, 0, 0);
  const cabGlass = material("#2b4547", 0.2, 0.3), bodywork = "#2c7d6f", tireColor = "#2a3434";
  const rounded = (x, y, z, w, h, d, radius, color, parent) =>
    mesh(new RoundedBoxGeometry(w, h, d, 2, radius), color, x, y, z, parent);
  box(0, 0.37, 0.3, 1.22, 0.2, 2.05, dark, truck);
  rounded(0, 0.82, -0.19, 1.46, 1.02, 1.39, 0.08, bodywork, truck);
  rounded(0, 1.3, -0.13, 1.39, 0.32, 1.25, 0.105, white, truck);
  const windshield = rounded(0, 1.15, -0.88, 1.19, 0.34, 0.036, 0.014, cabGlass, truck);
  windshield.rotation.x = 0.1;
  box(0, 1.15, -0.909, 0.024, 0.29, 0.01, "#637a73", truck);
  box(0, 0.7, -0.887, 0.74, 0.29, 0.04, dark, truck);
  for (let slat = 0; slat < 5; slat++) box(0, 0.588 + slat * 0.054, -0.912, 0.67, 0.012, 0.015, steel, truck);
  rounded(0, 0.375, -0.866, 1.48, 0.23, 0.19, 0.041, steel, truck);
  const headlight = new T.MeshBasicMaterial({ color: "#fff3c9", toneMapped: false });
  for (const side of [-1, 1]) {
    rounded(side * 0.736, 1.13, -0.37, 0.025, 0.29, 0.54, 0.012, cabGlass, truck);
    box(side * 0.748, 0.85, -0.38, 0.019, 0.042, 0.13, dark, truck);
    box(side * 0.807, 1.11, -0.68, 0.18, 0.044, 0.049, dark, truck);
    rounded(side * 0.897, 1.16, -0.68, 0.105, 0.22, 0.089, 0.033, dark, truck);
    rounded(side * 0.567, 0.589, -0.911, 0.24, 0.14, 0.033, 0.015, headlight, truck);
    box(side * 0.63, 0.43, 0.17, 0.28, 0.097, 0.69, steel, truck);
    rounded(side * 0.575, 0.38, 0.58, 0.32, 0.28, 0.51, 0.07, "#aab6ad", truck);
  }
  box(0, 0.48, 0.93, 0.5, 0.088, 0.47, dark, truck);
  const plateCanvas = document.createElement("canvas");
  plateCanvas.width = 160;
  plateCanvas.height = 48;
  const plateContext = plateCanvas.getContext("2d");
  plateContext.fillStyle = "#f8f8f4";
  plateContext.fillRect(0, 0, 160, 48);
  plateContext.fillStyle = "#22312e";
  plateContext.font = "bold 29px monospace";
  plateContext.textAlign = "center";
  plateContext.fillText("SIM 218", 80, 34);
  const plate = new T.Mesh(new T.PlaneGeometry(0.46, 0.16), new T.MeshBasicMaterial({ map: canvasTexture(plateCanvas) }));
  plate.position.set(0, 0.418, -0.972);
  plate.rotation.y = Math.PI;
  truck.add(plate);
  rounded(0, 1.215, 0, 1.53, 1.0, 3.4, 0.04, "#eef0ea", trailer);
  box(0, 0.65, 0, 1.46, 0.13, 3.4, dark, trailer);
  for (const side of [-1, 1]) {
    box(side * 0.771, 1.629, 0, 0.032, 0.055, 3.37, steel, trailer);
    box(side * 0.771, 0.779, 0, 0.032, 0.054, 3.37, steel, trailer);
    box(side * 0.778, 1.05, 0, 0.02, 0.16, 3.38, teal, trailer);
    for (let rib = 0; rib < 16; rib++) box(side * 0.772, 1.2, -1.46 + rib * 0.195, 0.025, 0.769, 0.04, "#d1d8cf", trailer);
    box(side * 0.355, 1.214, 1.709, 0.052, 0.92, 0.022, steel, trailer);
    box(side * 0.55, 0.571, 1.724, 0.19, 0.109, 0.029, "#c4473b", trailer);
    box(side * 0.555, 0.466, -1.03, 0.12, 0.29, 0.13, steel, trailer);
  }
  box(0, 0.47, 1.669, 1.38, 0.144, 0.14, dark, trailer);

  // Forklift in safety yellow with a rotating beacon.
  const forkliftBody = "#f0b429";
  rounded(0, 0.47, 0.126, 0.87, 0.63, 1.02, 0.09, forkliftBody, forklift);
  rounded(0, 0.62, 0.62, 0.8, 0.5, 0.22, 0.06, "#3a4446", forklift);
  box(0, 0.77, 0.127, 0.37, 0.12, 0.31, "#24302f", forklift);
  box(0, 0.9, 0.273, 0.37, 0.27, 0.085, "#24302f", forklift);
  for (const x of [-0.396, 0.396]) {
    box(x, 1.024, -0.223, 0.058, 0.62, 0.07, dark, forklift);
    box(x, 1.054, 0.479, 0.058, 0.58, 0.07, dark, forklift);
  }
  rounded(0, 1.38, 0.13, 0.91, 0.096, 0.87, 0.023, dark, forklift);
  const beaconMaterial = new T.MeshBasicMaterial({ color: "#ff9a2e", toneMapped: false });
  const beacon = mesh(new T.CylinderGeometry(0.07, 0.08, 0.12, 12), beaconMaterial, 0, 1.49, 0.3, forklift, false);
  box(0, 0.59, -0.578, 0.66, 0.12, 0.07, steel, forklift);
  for (const x of [-0.36, 0.36]) {
    box(x, 0.95, -0.46, 0.11, 1.03, 0.11, dark, forklift);
    box(x, 0.17, -0.87, 0.14, 0.09, 0.7, "#5b6669", forklift);
  }
  // A loaded pallet on the forks.
  box(0, 0.27, -0.9, 0.8, 0.1, 0.72, "#b98c5a", forklift);
  box(0, 0.52, -0.9, 0.7, 0.4, 0.62, "#d9c39a", forklift);
  const wheelRadius = 0.22;
  const tire = new T.LatheGeometry([
    [0, -0.078], [0.174, -0.078], [0.208, -0.064], [wheelRadius, -0.042],
    [wheelRadius, 0.042], [0.208, 0.064], [0.174, 0.078], [0, 0.078],
  ].map(([radius, height]) => new T.Vector2(radius, height)), 32);
  const rim = new T.CylinderGeometry(0.126, 0.126, 0.022, 24);
  const hub = new T.CylinderGeometry(0.055, 0.055, 0.016, 16);
  const wheelSets = new Map();
  for (const [vehicle, x, axles] of [[truck, 0.75, [-0.61, 0.74]], [trailer, 0.77, [0.77, 1.24]], [forklift, 0.44, [-0.43, 0.43]]]) {
    const wheels = [];
    wheelSets.set(vehicle, wheels);
    for (const side of [-1, 1]) for (const z of axles) {
      const wheel = new T.Group();
      wheel.position.set(x * side, wheelRadius, z);
      vehicle.add(wheel);
      mesh(tire, tireColor, 0, 0, 0, wheel).rotation.z = Math.PI / 2;
      mesh(rim, steel, side * 0.079, 0, 0, wheel, false).rotation.z = Math.PI / 2;
      mesh(hub, dark, side * 0.093, 0, 0, wheel, false).rotation.z = Math.PI / 2;
      wheels.push(wheel);
    }
  }
  for (const z of [0.77, 1.24]) {
    box(0, wheelRadius, z, 1.44, 0.09, 0.09, dark, trailer);
    box(0, 0.43, z, 1.15, 0.4, 0.14, dark, trailer);
  }

  // A second truck parked at dock 2 makes the yard feel busy.
  const parkedTruck = truck.clone();
  const parkedTrailer = trailer.clone();
  parkedTruck.remove(parkedTruck.children.find((child) => child.material === plate.material));
  const parkedCab = material("#3c6e9e");
  parkedTruck.traverse((item) => { if (item.material === material(bodywork)) item.material = parkedCab; });
  parkedTrailer.rotation.y = parkedTruck.rotation.y = Math.PI;
  parkedTrailer.position.set(-10.34, 0.058, 3.35);
  parkedTruck.position.set(-10.34, 0.058, 3.35 - 2.58 * -1);
  scene.add(parkedTruck, parkedTrailer);

  // Worker in a hi-vis vest and yellow helmet.
  box(0, 0.83, 0, 0.34, 0.57, 0.23, "#ff8a3d", worker);
  for (const y of [0.72, 0.92]) box(0, y, 0, 0.35, 0.04, 0.24, "#f4f6f2", worker);
  const limbs = [-1, 1].map((side) => {
    const leg = new T.Group();
    leg.position.set(side * 0.095, 0.59, 0);
    worker.add(leg);
    box(0, -0.24, 0, 0.12, 0.49, 0.15, "#2f4a6b", leg);
    box(0, -0.52, -0.045, 0.13, 0.12, 0.22, "#1e2a2c", leg);
    const arm = new T.Group();
    arm.position.set(side * 0.22, 1.01, 0);
    worker.add(arm);
    box(0, -0.16, 0, 0.08, 0.34, 0.09, "#ff8a3d", arm);
    return { leg, arm };
  });
  mesh(new T.SphereGeometry(0.106, 14, 10), "#b88a6c", 0, 1.22, 0, worker);
  const helmet = material("#ffd23f", 0.45);
  mesh(new T.SphereGeometry(0.145, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), helmet, 0, 1.27, 0, worker);
  box(0, 1.27, -0.07, 0.28, 0.035, 0.29, helmet, worker);

  // Detection overlays: corner brackets, a soft fill and a label for each tracked object.
  const corners = [];
  for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) {
    corners.push(x * 0.58, y, z, x, y, z, x, y * 0.58, z, x, y, z, x, y, z * 0.58, x, y, z);
  }
  const brackets = new T.BufferGeometry();
  brackets.setAttribute("position", new T.Float32BufferAttribute(corners, 3));

  function label() {
    const material = new T.SpriteMaterial({ depthTest: false, depthWrite: false, transparent: true, sizeAttenuation: false, toneMapped: false });
    const sprite = new T.Sprite(material);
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
      if (material.map) {
        textures.delete(material.map);
        material.map.dispose();
      }
      material.map = canvasTexture(source);
      material.needsUpdate = true;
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
      show(position, size, text, color = mint, height) {
        lines.visible = fill.visible = tag.visible = true;
        lines.position.copy(position);
        fill.position.copy(position);
        lines.scale.copy(size);
        fill.scale.copy(size).multiplyScalar(1.001);
        lines.material.color.set(color);
        fill.material.color.set(color);
        tag.position.set(position.x, position.y + size.y / 2 + 0.06, position.z);
        tag.write(text, color, height);
      },
    };
  }
  const trackers = [tracker(), tracker(), tracker()];
  const at = new T.Vector3();
  const size = new T.Vector3();

  // Audit pins appear over every recorded event at the end of the walkthrough.
  const pins = events.map((event, index) => {
    const [x,, z] = zones[event.zone].point;
    const color = event.status === "Exception" ? alert : event.status === "Pending review" ? amber : mint;
    const pin = group(x, 0, z);
    const stem = box(0, 1.1, 0, 0.05, 2.2, 0.05, new T.MeshBasicMaterial({ color, toneMapped: false }), pin, false);
    const head = mesh(new T.SphereGeometry(0.2, 16, 12), new T.MeshBasicMaterial({ color, toneMapped: false }), 0, 2.25, 0, pin, false);
    const base = new T.Mesh(new T.RingGeometry(0.35, 0.5, 32), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.12;
    pin.add(base);
    const tag = label();
    tag.write(`${String(index + 1).padStart(2, "0")} ${event.title.toUpperCase()}`, color, 0.026);
    tag.position.set(x, 2.55, z);
    pin.visible = false;
    return { pin, stem, head, tag };
  });

  const aim = new T.Vector3();
  const setCamera = (position, target) => {
    camera.position.set(...position);
    aim.set(...target);
    camera.lookAt(aim);
  };

  function draw(time) {
    const stage = stageAt(time);
    const crossingAlert = time >= 10.85 && time < inspection.start;
    const activeZone = zoneAt(time);
    const activeIndex = zones.indexOf(activeZone);
    const [x,,z] = activeZone.point;
    roof.visible = time < inspection.start || time >= inspection.end - 0.5;
    coverage.position.set(x, 0.091, z);
    coverage.visible = stage < 2;
    coverage.material.color.set(crossingAlert ? alert : mint);
    const wave = (time * 0.8) % 1;
    pulse.visible = stage < 2;
    pulse.position.set(x, 0.1, z);
    pulse.scale.setScalar(0.6 + wave * 2.4);
    pulse.material.opacity = 0.55 * (1 - wave);
    pulse.material.color.copy(coverage.material.color);
    hotspots.forEach(({ p, ring }, index) => {
      p.visible = index < 4 || (index === 5 && !roof.visible);
      ring.visible = stage < 2 && activeIndex === index;
      ring.scale.setScalar(1 + 0.12 * Math.sin(time * 6));
    });
    recordMaterial.color.set(Math.sin(time * 5) > 0 ? "#ff4b3e" : "#5a2420");
    beaconMaterial.color.set(Math.sin(time * 9) > 0 ? "#ff9a2e" : "#7a4a1a");
    // Weld sparks flicker at the weld cell.
    sparks.forEach((spark, index) => {
      const life = (time * 2.2 + index / sparks.length) % 1;
      const angle = index * 2.4;
      spark.position.set(-4 + Math.cos(angle) * life * 0.45, 0.98 + life * 0.35 - life * life * 0.7, -4.45 + Math.sin(angle) * life * 0.3);
      spark.visible = life < 0.8;
    });

    // Field of view cone from the active camera to its coverage zone.
    const active = hotspots[activeIndex];
    viewCone.visible = stage < 2 && active.p.visible;
    if (viewCone.visible) {
      active.housing.getWorldPosition(lens);
      const reach = lens.distanceTo(active.target);
      viewCone.position.copy(lens);
      viewCone.lookAt(active.target);
      viewCone.scale.set(2.2, 2.2, reach);
      viewCone.material.color.copy(coverage.material.color);
    }

    // The barrier opens before the tractor moves. The rear clears it before closing.
    const truckTravel = 10.3 * ease((time - 0.85) / 5.8) - 0.62 * ease((time - 7.7) / 2.3);
    const forkliftTravel = 4.4 * ease((time - 7.25) / 2.65);
    truck.position.set(2, 0.058, 20 - truckTravel);
    trailer.position.set(2, 0.058, truck.position.z + 2.58);
    forklift.position.set(4.65, 0.058, 8.8 - forkliftTravel);
    barrier.rotation.z = 1.52 * ease(time / 0.85) * (1 - ease((time - 6.25) / 0.7));
    for (const [vehicle, wheels] of wheelSets) {
      const distance = vehicle === forklift ? forkliftTravel : truckTravel;
      wheels.forEach((wheel) => { wheel.rotation.x = -distance / wheelRadius; });
    }

    // Walk within the protected lane, then step across the marked line after the lift stops.
    const forward = ease((time - 7.35) / 2.45);
    const side = ease((time - 9.95) / 1.3);
    worker.position.set(8 + 1.43 * side, 0.058, 8.8 - 2.52 * forward);
    worker.rotation.y = -Math.PI / 2 * ease((time - 9.55) / 0.48);
    const stride = (2.52 * forward + 1.43 * side) * (2 * Math.PI / 0.84);
    const gait = Math.max(Math.sin(Math.PI * clamp((time - 7.35) / 2.45)), Math.sin(Math.PI * clamp((time - 9.95) / 1.3)));
    limbs.forEach(({ leg, arm }, index) => {
      leg.rotation.x = Math.sin(stride + index * Math.PI) * 0.48 * gait;
      arm.rotation.x = -leg.rotation.x * 0.7;
    });
    const flash = crossingAlert && Math.sin(time * 10) > 0;
    boundaryMaterial.color.set(flash ? alert : safety);
    boundaryGlow.opacity = crossingAlert ? 0.25 + 0.2 * Math.sin(time * 10) : 0;

    // The inspection sample stops under the arch until the simulated review clears it.
    const inspected = ease((time - inspection.start) / (inspection.scanStart - inspection.start));
    const released = ease((time - inspection.review) / 1.25);
    const transferred = ease((time - inspection.review - 1.25) / 0.75);
    const scanning = time >= inspection.scanStart && time < inspection.flag;
    const flagged = time >= inspection.flag;
    part.position.x = mix(-2.2, 1, inspected) + 4.35 * released;
    part.position.z = mix(-4, -2.24, transferred);
    queue.forEach((item, index) => {
      item.position.x = [-9.6, -7, -5.6, -4.4][index] + 1.1 * ease((time - inspection.review) / 1.5);
    });
    scanSegments.forEach((segment) => { segment.visible = scanning; });
    laser.visible = scanning;
    if (scanning) {
      const scanZ = mix(-0.32, 0.32, clamp((time - inspection.scanStart) / (inspection.flag - inspection.scanStart)));
      laser.position.set(1, 1.72, part.position.z + scanZ);
      laser.scale.set(0.86, 1.2, 1);
      const boreOffset = scanZ + 0.015;
      let gapLeft = 0.43;
      let gapRight = 0.43;
      if (Math.abs(boreOffset) < 0.088) {
        const halfGap = Math.sqrt(0.088 ** 2 - boreOffset ** 2);
        gapLeft = -0.17 - halfGap;
        gapRight = -0.17 + halfGap;
      } else if (scanZ > 0.19) {
        const notch = (scanZ - 0.19) / 0.13;
        gapLeft = mix(0.14, 0.07, notch);
        gapRight = mix(0.14, 0.23, notch);
      }
      for (const [index, from, to] of [[0, -0.43, gapLeft], [1, gapRight, 0.43]]) {
        const segment = scanSegments[index];
        segment.visible = to > from;
        segment.position.x = (from + to) / 2;
        segment.position.z = scanZ;
        segment.scale.x = to - from;
      }
    }
    defect.visible = flagged;
    defectMarker.visible = flagged && time < inspection.audit;
    defectMarker.scale.setScalar(1 + 0.15 * Math.sin(time * 7));
    statusMaterial.color.set(flagged && time < inspection.review ? amber : mint);

    // Detection boxes and labels.
    trackers.forEach((item) => item.hide());
    if (stage === 0) {
      if (time >= 1.2 && time < 6.6) {
        trackers[0].show(
          at.set(2, 0.98, truck.position.z + 1.66), size.set(1.85, 1.9, 5.5),
          time < 3.45 ? "VEHICLE 0.93" : "TRUCK T-218 0.98",
        );
      }
      if (time >= 3.45 && time < 6) {
        at.copy(plate.position).add(truck.position);
        at.z -= 0.025;
        trackers[1].show(at, size.set(0.52, 0.195, 0.08), "PLATE SIM 218", mint, 0.026);
      }
    } else if (stage === 1) {
      if (time >= 7.8) {
        at.copy(forklift.position);
        at.y = 0.75;
        at.z -= 0.2;
        trackers[0].show(at, size.set(1.3, 1.6, 2.3), forkliftTravel > 4.35 ? "FORKLIFT STOPPED" : "FORKLIFT 0.97");
      }
      if (time >= 8) {
        at.copy(worker.position);
        at.y += 0.7;
        trackers[1].show(at, size.set(0.63, 1.53, 0.55), crossingAlert ? "BOUNDARY ALERT" : "PERSON  HELMET ✓", crossingAlert ? alert : mint);
      }
    } else if (time >= inspection.start + 0.6 && time < inspection.audit) {
      at.copy(part.position);
      at.y += 0.08;
      const text = time < inspection.scanStart ? "P-064 IN POSITION" : !flagged ? "P-064 SCANNING" : time < inspection.review ? "EDGE DEFECT 0.91" : "P-064 TO REWORK";
      trackers[2].show(at, size.set(1.0, 0.26, 0.78), text, flagged && time < inspection.review ? amber : mint, 0.026);
    }

    pins.forEach(({ pin, tag, head }, index) => {
      const shown = time >= inspection.audit + 0.6 + index * 0.45;
      const grow = ease((time - inspection.audit - 0.6 - index * 0.45) / 0.5);
      pin.visible = tag.visible = shown;
      pin.scale.set(1, Math.max(0.01, grow), 1);
      head.scale.setScalar(1 + 0.1 * Math.sin(time * 4 + index));
    });

    if (stage === 0) {
      const n = ease(time / 6.4);
      setCamera(
        [mix(30, 5.15, n), mix(26, 3.6, n), mix(39, truck.position.z - 6.15, n)],
        [mix(-2, 2, n), mix(0.7, 0.55, n), mix(2, truck.position.z - 0.85, n)],
      );
    } else if (stage === 1) {
      const n = ease((time - 7) / 7);
      setCamera([mix(12, 11, n), mix(8.1, 6.2, n), mix(15.5, 13.2, n)], [mix(6, 7.2, n), 0.7, 6.2]);
    } else {
      const close = ease((time - inspection.start) / (inspection.flag - inspection.start));
      const pull = ease((time - inspection.audit) / (inspection.end - inspection.audit));
      const focusX = mix(part.position.x, 0.85, (1 - close) * 0.45);
      setCamera(
        [mix(focusX + 0.38, 30, pull), mix(mix(4.65, 2.85, close), 26, pull), mix(part.position.z + mix(5.1, 2.23, close), 39, pull)],
        [mix(focusX, -2, pull), mix(mix(1.23, 1.26, close), 0.7, pull), mix(part.position.z, 2, pull)],
      );
    }
    hotspots.forEach(({ ring }) => ring.quaternion.copy(camera.quaternion));
    renderer.render(scene, camera);
  }

  return {
    draw,
    resize() {
      const { clientWidth, clientHeight } = canvas;
      camera.aspect = clientWidth / Math.max(1, clientHeight);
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
