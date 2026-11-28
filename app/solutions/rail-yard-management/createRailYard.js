import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rake, railTiming as timing } from "./railReplayTiming";

const mint = "#5fe0b0", cyan = "#79e7ff", amber = "#f9ad50", alert = "#ff6b57";
// Small deterministic random so the scene looks the same on every load.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const ease = (n) => {
  const t = T.MathUtils.clamp(n, 0, 1);
  return t * t * (3 - 2 * t);
};
const siding = (x) => 5 * ease((x + 26) / 18);
const headingAt = (path, x) => -Math.atan2(path(x + 0.1) - path(x - 0.1), 0.2);

export function createRailYard(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  const scene = new T.Scene();
  const textures = new Set();
  const canvasTexture = (source) => {
    const item = new T.CanvasTexture(source);
    item.colorSpace = T.SRGBColorSpace;
    textures.add(item);
    return item;
  };
  // Soft sky gradient behind the yard.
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
  scene.fog = new T.FogExp2("#dfe9e5", 0.0085);
  const camera = new T.PerspectiveCamera(37, 1, 0.1, 165);
  const sun = new T.DirectionalLight("#fff4e1", 2.8);
  sun.position.set(-12, 31, 19);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 33, bottom: -33 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.035;
  sun.shadow.radius = 3;
  scene.add(sun, new T.HemisphereLight("#f4fcff", "#9ca89c", 2));
  const palette = new Map();
  const chalk = "#e6e9e2", metal = "#879a96", graphite = "#32463f", ballast = "#88928c";
  function group(x, y, z) {
    const item = new T.Group();
    item.position.set(x, y, z);
    scene.add(item);
    return item;
  }

  function mesh(geometry, color, x, y, z, parent = scene, shadow = true) {
    if (!palette.has(color)) palette.set(color, new T.MeshStandardMaterial({ color, roughness: 0.85 }));
    const item = new T.Mesh(geometry, palette.get(color));
    item.position.set(x, y, z);
    item.castShadow = shadow;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  }
  const box = (x, y, z, w, h, d, color, parent, shadow) =>
    mesh(new T.BoxGeometry(w, h, d), color, x, y, z, parent, shadow);

  box(0, -0.35, -3, 135, 0.65, 68, "#b1c2b8");
  box(1, 0.015, 11.7, 57, 0.075, 7.2, "#9eada8");
  for (let i = 0; i < 22; i++) box(-22 + i * 2, 0.06, 10, 0.85, 0.01, 0.075, chalk, scene, false);
  for (const [x, z, w, h] of [[-35,-25,20,7],[-2,-28,23,9],[32,-31,24,11]]) {
    const hill = mesh(new T.SphereGeometry(1, 24, 12), "#a8bfb6", x, -3, z, scene, false);
    hill.scale.set(w, h, w * 0.65);
  }

  const flat = (color, opacity = 1) => new T.MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  function instanced(geometry, material, placements) {
    const items = new T.InstancedMesh(geometry, material, placements.length);
    const matrix = new T.Matrix4();
    const turn = new T.Quaternion();
    placements.forEach(([x, y, z, sx, sy, sz], index) => {
      items.setMatrixAt(index, matrix.compose(new T.Vector3(x, y, z), turn, new T.Vector3(sx, sy, sz)));
    });
    items.castShadow = true;
    items.receiveShadow = true;
    scene.add(items);
    return items;
  }
  // Tree belt around the yard edge.
  const random = seeded(214);
  const trees = [];
  for (let i = 0; i < 70; i++) {
    const x = -60 + random() * 120;
    const z = random() > 0.4 ? -19 - random() * 10 : 15 + random() * 9;
    if (z < 0 && x > -1 && x < 19) continue;
    if (z > 0 && Math.abs(x - 3) < 30) continue;
    trees.push([x, z, 0.9 + random() * 0.8]);
  }
  instanced(new T.CylinderGeometry(0.12, 0.16, 1, 8), new T.MeshStandardMaterial({ color: "#6d5b48", roughness: 0.9 }),
    trees.map(([x, z, s]) => [x, 0.1 + s * 0.5, z, s, s, s]));
  instanced(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: "#6f9a6b", roughness: 0.9, flatShading: true }),
    trees.map(([x, z, s]) => [x, 1.2 + s * 1.3, z, s * 1.05, s * 1.45, s * 1.05]));
  // Yard control cabin beside the turnout, with a lit window.
  box(-33, 1.2, 5.6, 3.6, 2.4, 2.6, "#e6e9e2");
  box(-33, 2.5, 5.6, 3.9, 0.2, 2.9, "#879a96");
  const cabinWindow = mesh(new T.BoxGeometry(2.6, 0.6, 0.03), "#3d5a5b", -33, 1.6, 4.29, scene, false);
  cabinWindow.material = new T.MeshStandardMaterial({ color: "#bfe9dd", emissive: "#bfe9dd", emissiveIntensity: 0.35, transparent: true, opacity: 0.7 });
  // Flood light masts.
  for (const [x, z] of [[-16, 9.5], [14, 9.8], [-2, -7.6], [30, -7.6]]) {
    box(x, 4, z, 0.18, 8, 0.18, "#879a96");
    box(x, 8.05, z, 1.2, 0.16, 0.55, "#32463f");
    mesh(new T.BoxGeometry(1, 0.04, 0.4), "#fff6d6", x, 7.95, z, scene, false).material = new T.MeshBasicMaterial({ color: "#fff6d6", toneMapped: false });
  }

  function track(from, to, path) {
    const count = Math.ceil((to - from) / 1.2);
    const sleepers = new T.InstancedMesh(
      new T.BoxGeometry(0.21, 0.12, 2.45),
      new T.MeshStandardMaterial({ color: graphite, roughness: 0.95 }),
      count,
    );
    const transform = new T.Object3D();
    const points = [];
    for (let i = 0; i <= count; i++) {
      const x = T.MathUtils.lerp(from, to, i / count);
      const z = path(x);
      points.push(new T.Vector3(x, 0.195, z));
      if (i < count) {
        transform.position.set(x, 0.095, z);
        transform.rotation.y = headingAt(path, x);
        transform.updateMatrix();
        sleepers.setMatrixAt(i, transform.matrix);
      }
    }
    sleepers.receiveShadow = true;
    scene.add(sleepers);
    for (const side of [-1, 1]) {
      const rail = new T.CatmullRomCurve3(points.map((point) => {
        const heading = headingAt(path, point.x);
        return point.clone().add(new T.Vector3(Math.sin(heading), 0, Math.cos(heading)).multiplyScalar(side * 0.72));
      }));
      mesh(new T.TubeGeometry(rail, count * 2, 0.055, 6, false), "#718783", 0, 0, 0, scene, false);
    }
  }
  box(0, 0.005, 0, 104, 0.1, 2.78, ballast, scene, false);
  box(18, 0.005, 5, 52, 0.1, 2.8, ballast, scene, false);
  box(0, 0.005, -5, 93, 0.1, 2.78, ballast, scene, false);
  track(-55, 52, () => 0);
  const turnoutBed = new T.InstancedMesh(
    new T.BoxGeometry(0.74, 0.1, 2.8),
    new T.MeshStandardMaterial({ color: ballast, roughness: 0.95 }),
    26,
  );
  const bedSegment = new T.Object3D();
  for (let i = 0; i < turnoutBed.count; i++) {
    const x = -25.3 + i * 0.69;
    bedSegment.position.set(x, 0.008, siding(x));
    bedSegment.rotation.y = headingAt(siding, x);
    bedSegment.updateMatrix();
    turnoutBed.setMatrixAt(i, bedSegment.matrix);
  }
  turnoutBed.receiveShadow = true;
  scene.add(turnoutBed);
  track(-25.3, 51, siding);
  track(-45, 47, () => -5);
  for (const z of [-10, -15]) {
    box(0, 0.005, z, 95, 0.1, 2.78, ballast, scene, false);
    track(-47, 47, () => z);
  }

  const routeCurve = new T.CatmullRomCurve3(Array.from({ length: 72 }, (_, i) => {
    const x = -34 + i * 0.95;
    return new T.Vector3(x, 0.27, x < -26 ? 0 : siding(x));
  }));
  const route = new T.Mesh(new T.TubeGeometry(routeCurve, 220, 0.09, 6, false),
    new T.MeshBasicMaterial({ color: mint, toneMapped: false, transparent: true, opacity: 0.9 }));
  route.geometry.setDrawRange(0, 0);
  scene.add(route);
  const routeIndexCount = route.geometry.index.count;
  const pointTips = [-1, 1].map((side) => {
    const point = box(0, 0.208, 0, 1, 0.064, 0.036, "#738b85");
    return { point, side };
  });
  box(-25.25, 0.14, 0.85, 0.12, 0.08, 0.56, "#d0a55b");
  box(-25.25, 0.21, 1.29, 0.53, 0.37, 0.4, graphite);
  const signalX = -27.75;
  box(signalX, 0.14, 1.95, 0.45, 0.28, 0.45, chalk);
  box(signalX, 1.29, 1.95, 0.10, 2.55, 0.10, graphite);
  box(signalX, 2.42, 1.95, 0.24, 0.61, 0.3, graphite);
  function signalLamp(y, color) {
    const lamp = mesh(new T.SphereGeometry(0.09, 12, 8), color, signalX - 0.11, y, 1.95, scene, false);
    lamp.material = new T.MeshBasicMaterial({ color, toneMapped: false });
    return lamp;
  }
  const stopLamp = signalLamp(2.55, "#ff5446");
  const clearLamp = signalLamp(2.31, "#60ee9b");

  box(9, 1.6, -20, 16, 3.2, 6.2, chalk);
  box(9, 3.26, -20, 16.35, 0.26, 6.65, metal);
  for (let x = 2; x < 17; x += 2.4) box(x, 2.1, -16.87, 1.65, 0.63, 0.08, graphite);
  const chuteX = 1.1;
  for (const z of [2.85, 7.15]) {
    box(chuteX, 2.9, z, 0.29, 5.8, 0.31, graphite);
    box(chuteX, 0.14, z, 0.64, 0.28, 0.63, chalk);
  }
  box(chuteX, 5.75, 5, 1.55, 0.24, 4.8, metal);
  mesh(new T.CylinderGeometry(1.09, 0.55, 1.45, 4), metal, chuteX, 5.15, 5).rotation.y = Math.PI / 4;
  box(chuteX, 4.43, 5, 0.84, 0.14, 0.84, graphite);
  box(chuteX, 4.15, 5, 0.71, 0.53, 0.71, metal);
  const chute = group(chuteX, 4.1, 5);
  box(0, 0, 0, 0.58, 1.25, 0.58, graphite, chute);
  box(0, -0.56, 0, 0.69, 0.15, 0.69, metal, chute);
  box(0, -0.642, 0, 0.51, 0.02, 0.51, "#1e2e2a", chute);
  const grainGeometry = new T.DodecahedronGeometry(0.057);
  const grainColors = ["#8c6d55", "#6c584a", "#9a7961", "#745950"];
  const particles = Array.from({ length: 24 }, (_, i) =>
    mesh(grainGeometry, grainColors[i % grainColors.length], chuteX, 3, 5, scene, false));

  for (const [x, z] of [[-28,2.7],[-4,7.8],[9,2.55],[19,7.5]]) {
    box(x, 1.86, z, 0.09, 3.72, 0.09, graphite);
    box(x, 3.66, z, 0.48, 0.22, 0.31, chalk);
    box(x, 3.65, z - 0.17, 0.16, 0.13, 0.045, graphite);
  }

  const locomotiveGear = new Map();
  function railcar(engine, body = metal, animate = false) {
    const car = group(0, 0, 0);
    const length = engine ? 5.35 : 4.88;
    box(0, 0.82, 0, length, 0.24, 1.91, graphite, car);
    for (const end of [-1, 1]) {
      const coupler = length / 2 + 0.236;
      box(end * coupler, 0.73, 0, 0.48, 0.095, 0.14, graphite, car);
      box(end * (coupler + 0.17), 0.73, 0, 0.18, 0.155, 0.23, graphite, car);
    }
    for (const x of animate ? [] : [-1.76, -1.15, 1.15, 1.76]) for (const side of [-1, 1]) {
      const wheel = mesh(new T.CylinderGeometry(0.31, 0.31, 0.16, 16), graphite, x, 0.56, side * 0.72, car);
      wheel.rotation.x = Math.PI / 2;
      const hub = mesh(new T.CylinderGeometry(0.14, 0.14, 0.03, 12), metal, x, 0.56, side * 0.81, car);
      hub.rotation.x = Math.PI / 2;
    }
    if (engine) {
      const glass = "#213d47", trim = "#d3ad66", frame = "#243330";
      box(-0.88, 1.59, 0, 3.12, 1.3, 1.3, body, car);
      box(-0.89, 2.27, 0, 3.16, 0.13, 1.41, frame, car);
      box(1.12, 1.96, 0, 1.07, 1.93, 1.72, chalk, car);
      box(1.1, 2.98, 0, 1.21, 0.14, 1.9, graphite, car);
      box(1.99, 1.44, 0, 0.65, 0.95, 1.29, body, car);
      box(2.36, 1.22, 0, 0.13, 0.44, 1.62, frame, car);
      box(2.67, 0.67, 0, 0.15, 0.41, 1.83, frame, car);
      box(0, 0.59, 0, 1.53, 0.26, 1.29, frame, car);
      for (const x of [-1.62, -1.1]) {
        mesh(new T.CylinderGeometry(0.21, 0.21, 0.065, 20), metal, x, 2.36, 0, car);
        mesh(new T.CylinderGeometry(0.15, 0.15, 0.07, 16), frame, x, 2.38, 0, car);
      }
      mesh(new T.CylinderGeometry(0.105, 0.105, 0.18, 12), frame, 0.16, 2.43, 0, car);
      mesh(new T.CylinderGeometry(0.114, 0.114, 0.035, 12), metal, 0.16, 2.535, 0, car);
      for (const side of [-1, 1]) {
        box(1.14, 2.43, side * 0.87, 0.68, 0.56, 0.04, glass, car);
        box(1.662, 2.43, side * 0.39, 0.035, 0.57, 0.68, glass, car);
        box(1.16, 1.76, side * 0.88, 0.51, 0.69, 0.02, metal, car);
        box(1.32, 1.88, side * 0.90, 0.10, 0.038, 0.028, frame, car);
        box(-1.62, 1.78, side * 0.661, 1.23, 0.49, 0.04, frame, car);
        for (let i = 0; i < 9; i++) box(-2.16 + i * 0.134, 1.78, side * 0.69, 0.042, 0.42, 0.027, metal, car);
        box(-0.18, 1.76, side * 0.66, 0.57, 0.54, 0.027, metal, car);
        box(-0.03, 1.83, side * 0.683, 0.14, 0.034, 0.021, frame, car);
        box(-0.54, 0.99, side * 0.86, 3.89, 0.07, 0.24, frame, car);
        box(-0.83, 1.06, side * 0.985, 3.07, 0.04, 0.04, trim, car);
        box(2.41, 1.26, side * 0.52, 0.05, 0.15, 0.24, "#fff1ce", car);
        for (const x of [-2.38, -1.53, -0.54, 0.62, 2.43]) box(x, 1.24, side * 0.93, 0.037, 0.46, 0.036, trim, car);
        box(-0.88, 1.46, side * 0.93, 3.03, 0.038, 0.035, trim, car);
        box(2.05, 1.46, side * 0.93, 0.79, 0.038, 0.035, trim, car);
        for (let i = 0; i < 3; i++) box(1.8, 0.49 + i * 0.13, side * 0.96, 0.31, 0.037, 0.20, metal, car);
        for (let i = 0; i < 3; i++) {
          const stripe = box(2.748, 0.68, side * (0.24 + i * 0.21), 0.018, 0.31, 0.075, trim, car);
          stripe.rotation.x = side * -0.49;
        }
      }
    } else {
      box(0, 1.04, 0, length, 0.21, 1.92, graphite, car);
      for (const side of [-1, 1]) {
        box(0, 1.55, side * 0.97, length, 0.92, 0.12, body, car);
        box(0, 2.03, side * 0.97, length + 0.09, 0.095, 0.16, chalk, car);
        for (let i = 0; i < 8; i++) box(-2.23 + i * 0.637, 1.56, side * 1.052, 0.078, 0.91, 0.07, chalk, car);
        box(side * 2.38, 1.55, 0, 0.13, 0.92, 1.93, body, car);
      }
    }
    const byMaterial = new Map();
    for (const part of [...car.children]) {
      part.updateMatrix();
      part.geometry.applyMatrix4(part.matrix);
      if (!byMaterial.has(part.material)) byMaterial.set(part.material, []);
      byMaterial.get(part.material).push(part.geometry);
      car.remove(part);
    }
    for (const [material, geometries] of byMaterial) {
      const combined = new T.Mesh(mergeGeometries(geometries), material);
      combined.castShadow = true;
      combined.receiveShadow = true;
      car.add(combined);
      geometries.forEach((geometry) => geometry.dispose());
    }
    if (animate) {
      const tireGeometry = new T.CylinderGeometry(0.31, 0.31, 0.16, 20);
      const hubGeometry = new T.CylinderGeometry(0.14, 0.14, 0.039, 14);
      const bogies = [-1.455, 1.455].map((offset) => {
        const pivot = new T.Group();
        pivot.position.x = offset;
        car.add(pivot);
        box(0, 0.63, 0, 1.16, 0.18, 1.32, graphite, pivot);
        const axles = [-0.305, 0.305].map((x) => {
          const axle = new T.Group();
          axle.position.set(x, 0.56, 0);
          pivot.add(axle);
          for (const side of [-1, 1]) {
            mesh(tireGeometry, graphite, 0, 0, side * 0.72, axle).rotation.x = Math.PI / 2;
            mesh(hubGeometry, metal, 0, 0, side * 0.813, axle).rotation.x = Math.PI / 2;
            box(0.065, 0.061, side * 0.835, 0.06, 0.045, 0.028, chalk, axle);
          }
          return axle;
        });
        return { offset, pivot, axles };
      });
      locomotiveGear.set(car, bogies);
    }
    return car;
  }
  const cars = [railcar(true, metal, true), railcar(false), railcar(false), railcar(false)];
  const draftLinks = cars.slice(1).map(() => box(0, 0.73, 0, 1, 0.08, 0.11, graphite));
  const yardRakes = [
    { z: 0, head: 26, count: 3, color: "#7d938f", travel: 8, starts: 26 },
    { z: -5, head: 10, count: 5, color: "#8b8672", travel: 0, starts: 0 },
    { z: -10, head: 17, count: 4, color: "#697d89", travel: 0, starts: 0 },
    { z: -15, head: 8, count: 5, color: "#8e726c", travel: 13, starts: 23 },
  ].map((rake) => ({
    ...rake,
    cars: Array.from({ length: rake.count }, (_, index) => railcar(index === 0, rake.color)),
  }));

  const cargo = new T.Group();
  cargo.position.y = 1.15;
  cars[1].add(cargo);
  const oreGeometry = new T.DodecahedronGeometry(1);
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 8; column++) {
      const index = row * 8 + column;
      const x = -1.78 + column * 0.51;
      const z = (row - 1) * 0.49;
      const crown = 1 - Math.hypot(x / 2.5, z / 1.5);
      const stone = mesh(oreGeometry, grainColors[index % grainColors.length], x, 0.18 + crown * 0.17, z, cargo);
      stone.rotation.y = index * 0.85;
      stone.scale.set(0.4, 0.29 + (index % 4) * 0.034, 0.3);
    }
  }

  const idCanvas = document.createElement("canvas");
  idCanvas.width = 256;
  idCanvas.height = 64;
  const ink = idCanvas.getContext("2d");
  ink.fillStyle = "#304940";
  ink.fillRect(0, 0, 256, 64);
  ink.fillStyle = "#f4f8ec";
  ink.font = "bold 37px monospace";
  ink.textAlign = "center";
  ink.fillText("WGN 218", 128, 45);
  const texture = new T.CanvasTexture(idCanvas);
  texture.colorSpace = T.SRGBColorSpace;
  const number = new T.Mesh(new T.PlaneGeometry(1.3, 0.325), new T.MeshBasicMaterial({ map: texture }));
  number.position.set(0, 1.68, 1.102);
  cars[1].add(number);

  const loader = group(7, 0, 11);
  const safetyLineZ = 8.24;
  for (let i = 0; i < 13; i++) box(3.8 + i * 0.5, 0.055, safetyLineZ, 0.29, 0.018, 0.105, "#edb551", scene, false);
  for (const x of [3.5, 10.15]) {
    box(x, 0.48, safetyLineZ, 0.11, 0.96, 0.11, "#edb551");
    box(x, 0.78, safetyLineZ, 0.115, 0.12, 0.115, graphite);
  }
  box(0, 0.47, 0, 1.6, 0.35, 2.3, graphite, loader);
  box(0, 0.94, 0, 1.38, 0.71, 1.75, "#a7a48e", loader);
  box(0, 1.48, 0.19, 0.93, 0.69, 0.79, graphite, loader);
  box(0, 1.85, 0.19, 1.04, 0.11, 0.92, chalk, loader);
  box(0, 0.34, -1.28, 1.71, 0.33, 0.61, metal, loader);
  for (const x of [-0.69, 0.69]) for (const z of [-0.76, 0.76]) {
    mesh(new T.CylinderGeometry(0.32, 0.32, 0.21, 12), graphite, x, 0.34, z, loader).rotation.z = Math.PI / 2;
  }

  // Exclusion zone painted between the safety line and the siding.
  const zone = new T.Mesh(new T.PlaneGeometry(6.7, 2.04), new T.MeshBasicMaterial({ color: amber, transparent: true, opacity: 0.14, depthWrite: false, toneMapped: false }));
  zone.rotation.x = -Math.PI / 2;
  zone.position.set(6.95, 0.07, 7.22);
  scene.add(zone);

  // Tracking overlays: corner brackets, a soft fill and a label that follows each object.
  const corners = [];
  for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) {
    corners.push(x * 0.58, y, z, x, y, z, x, y * 0.58, z, x, y, z, x, y, z * 0.58, x, y, z);
  }
  const brackets = new T.BufferGeometry();
  brackets.setAttribute("position", new T.Float32BufferAttribute(corners, 3));
  const unitBox = new T.BoxGeometry(1, 1, 1);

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
      show(position, size, text, color = mint, height = 0.03, turn = 0) {
        lines.visible = fill.visible = tag.visible = true;
        lines.position.copy(position);
        fill.position.copy(position);
        lines.rotation.y = fill.rotation.y = turn;
        lines.scale.copy(size);
        fill.scale.copy(size).multiplyScalar(1.001);
        lines.material.color.set(color);
        fill.material.color.set(color);
        tag.position.set(position.x, position.y + size.y / 2 + 0.08, position.z);
        tag.write(text, color, height);
      },
    };
  }
  const trackers = [tracker(), tracker(), tracker()];
  const at = new T.Vector3();
  const size = new T.Vector3();

  // Audit pins: one per recorded step, shown over the yard at the end.
  const records = [
    { x: -21, z: 2.2, h: 3, text: `01 ${rake.id} ROUTED`, color: mint },
    { x: -9, z: 7, h: 4.4, text: `02 ${rake.wagon} VERIFIED`, color: mint },
    { x: -1.5, z: 8.6, h: 2.4, text: "03 LOADED 100%", color: mint },
    { x: 10, z: 10.6, h: 5.2, text: "04 ALERT CLOSED", color: amber },
    { x: 26, z: 6.6, h: 3.4, text: "05 DEPARTED", color: mint },
  ];
  const pins = records.map(({ x, z, h, text, color }) => {
    const pin = group(x, 0, z);
    box(0, h / 2, 0, 0.06, h, 0.06, color, pin, false).material = flat(color);
    const head = mesh(new T.SphereGeometry(0.22, 16, 12), color, 0, h, 0, pin, false);
    head.material = flat(color);
    const base = new T.Mesh(new T.RingGeometry(0.4, 0.58, 32), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.12;
    pin.add(base);
    const tag = label();
    tag.write(text, color, 0.026);
    tag.position.set(x, h + 0.3, z);
    pin.visible = false;
    return { pin, head, tag };
  });

  const shots = [
    [0, [-20.5, 8.5, 16], [-31, 1.35, 0.4]],
    [0.75, [-21.3, 3.4, 5.35], [-25.85, 0.85, 0.62]],
    [2.3, [-22.6, 2.9, 4.85], [-26.2, 1.03, 0.85]],
    [3.5, [-22.1, 3.7, 6.8], [-26.8, 1.25, 0.3]],
    [6, [-24, 19, 24], [-13, 0.8, 2]],
    [10, [-9, 5, 13.4], [-9, 1.4, 4.2]],
    [14, [5, 6.8, 16], [1.3, 2.1, 5]],
    [19, [13, 8.3, 19], [5, 1.4, 8]],
    [22.7, [11.5, 7.35, 16.2], [5.65, 0.95, 8.55]],
    [23.5, [13.5, 9, 19.2], [5.65, 0.95, 8.25]],
    [timing.departed, [36, 13, 26], [28, 1, 4]],
    [timing.end, [3, 36, 60], [3, 0.5, 2]],
  ];
  let narrow = false;

  const focus = new T.Vector3();
  const closeEye = new T.Vector3();
  const labelCenter = new T.Vector3();
  const labelOffset = new T.Vector3(0, 1.68, 1.13);
  const yaw = new T.Vector3(0, 1, 0);
  const nose = new T.Vector3();
  const tail = new T.Vector3();
  function draw(time) {
    const exitTravel = 31 * ease((time - timing.departure) / (timing.departed - timing.departure));
    const arrival = 38 * ease((time - timing.signalClear) / (14 - timing.signalClear));
    const head = -31 + arrival + exitTravel;
    const throwProgress = ease((time - timing.switchStart) / (timing.signalClear - timing.switchStart));
    for (const { point, side } of pointTips) {
      const heelX = -23.7, tipX = -26.15;
      const heelZ = siding(heelX) + side * 0.64;
      const tipZ = side * 0.64 + T.MathUtils.lerp(-0.12, 0.12, throwProgress);
      point.position.set((heelX + tipX) / 2, 0.208, (heelZ + tipZ) / 2);
      point.rotation.y = -Math.atan2(heelZ - tipZ, heelX - tipX);
      point.scale.x = Math.hypot(heelX - tipX, heelZ - tipZ);
    }
    const green = time >= timing.signalClear && time < 5.4;
    stopLamp.material.color.set(green ? "#421f1d" : "#ff5446");
    clearLamp.material.color.set(green ? "#60ee9b" : "#173c2c");
    cars.forEach((car, index) => {
      const slack = 0.12 * (1 - ease((time - timing.signalClear - index * 0.2) / 1.35)
        + ease((time - 13.1) / 0.9) - ease((time - timing.departure - index * 0.2) / 1.05));
      const x = head - index * (5.9 - Math.max(0, slack));
      car.position.set(x, 0, siding(x));
      car.rotation.y = headingAt(siding, x);
      for (const { offset, pivot, axles } of locomotiveGear.get(car) ?? []) {
        pivot.rotation.y = headingAt(siding, x + offset) - car.rotation.y;
        axles.forEach((axle) => { axle.rotation.z = -(arrival + exitTravel) / 0.31; });
      }
    });
    draftLinks.forEach((link, index) => {
      const front = cars[index], back = cars[index + 1];
      tail.set(index === 0 ? -3.02 : -2.81, 0.73, 0).applyAxisAngle(yaw, front.rotation.y).add(front.position);
      nose.set(2.81, 0.73, 0).applyAxisAngle(yaw, back.rotation.y).add(back.position);
      link.position.copy(tail).lerp(nose, 0.5);
      link.rotation.y = -Math.atan2(tail.z - nose.z, tail.x - nose.x);
      link.scale.x = tail.distanceTo(nose) + 0.12;
    });
    yardRakes.forEach((rake) => {
      const advance = rake.travel * ease((time - rake.starts) / (30 - rake.starts));
      rake.cars.forEach((car, index) => car.position.set(rake.head + advance - index * 5.9, 0, rake.z));
    });
    const loading = time >= timing.loadingStart && time < timing.loaded;
    chute.position.y = 4.1 - 0.78 * (ease((time - 14) / (timing.loadingStart - 14))
      - ease((time - timing.chuteRaising) / (timing.chuteRaised - timing.chuteRaising)));
    cargo.visible = time >= timing.loadingStart;
    const fill = ease((time - timing.loadingStart) / (timing.loaded - timing.loadingStart));
    cargo.scale.y = Math.max(0.001, fill);
    particles.forEach((grain, i) => {
      grain.visible = loading;
      const phase = ((time - timing.loadingStart) * 2.5 + i / particles.length + 40) % 1;
      const height = T.MathUtils.lerp(chute.position.y - 0.65, 1.15 + fill * 0.59, phase ** 1.5);
      const spread = 0.13 + phase * 0.11;
      grain.position.set(chuteX + Math.sin(i * 2.4) * spread, height, 5 + Math.cos(i * 2.4) * spread);
      grain.rotation.set(i + phase * 5, phase * 4, i * 0.7 + phase * 3);
    });
    loader.position.z = 11.65 - 1.9 * (ease((time - 17.9) / 1.1)
      - ease((time - timing.loaderBacking) / (timing.loaderClear - timing.loaderBacking)));
    const verifying = time >= timing.wagonVerified && time < timing.chuteDown;
    labelCenter.copy(labelOffset).applyAxisAngle(yaw, cars[1].rotation.y).add(cars[1].position);

    // Route lights up along the siding as soon as the points are set.
    route.visible = time >= timing.signalClear && time < timing.wagonVerified;
    const drawn = ease((time - timing.signalClear) / 1.4);
    route.geometry.setDrawRange(0, Math.floor(routeIndexCount * drawn / 6) * 6);
    route.material.opacity = 0.55 + 0.35 * Math.sin(time * 5) ** 2;

    // Exclusion zone turns red while the loader is inside it.
    const breached = time >= timing.alert && time < timing.loaderClear;
    zone.material.color.set(breached ? alert : amber);
    zone.material.opacity = breached ? 0.25 + 0.2 * Math.sin(time * 9) ** 2 : 0.14;

    trackers.forEach((item) => item.hide());
    const lead = cars[0];
    if (time >= 0.2 && time < timing.onSiding) {
      at.copy(lead.position).y = 1.55;
      const matched = time >= timing.recordMatched;
      trackers[0].show(at, size.set(6, 2.9, 2.4), matched ? `${rake.id} RECORD MATCHED` : `RAKE ${rake.id} · ${rake.units} UNITS`, matched ? mint : cyan, 0.03, lead.rotation.y);
    }
    if (time >= timing.switchStart && time < 4.2) {
      const set = time >= timing.signalClear;
      trackers[1].show(at.set(-24.9, 0.3, 0.5), size.set(3.4, 0.45, 2.4), set ? `POINTS SET ${rake.siding.toUpperCase()}` : "POINTS MOVING", set ? mint : amber, 0.026);
    }
    if (time >= 0.3 && time < 5.4) {
      const clear = time >= timing.signalClear;
      trackers[2].show(at.set(signalX - 0.05, 2.45, 1.95), size.set(0.55, 0.85, 0.55), clear ? "SIGNAL CLEAR" : "SIGNAL STOP", clear ? mint : alert, 0.024);
    }
    if (verifying) {
      trackers[0].show(labelCenter, size.set(1.5, 0.5, 0.16), `${rake.wagon} · MANIFEST OK`, mint, 0.026, cars[1].rotation.y);
    }
    if (time >= timing.chuteDown && time < timing.alert) {
      at.copy(cars[1].position).y = 1.6;
      const percent = Math.round(fill * 20) * 5;
      trackers[0].show(at, size.set(5.3, 1.5, 2.2), time >= timing.loaded ? "WAGON FULL 100%" : `LOADING ${percent}%`, time >= timing.loaded ? mint : cyan, 0.028, cars[1].rotation.y);
    }
    if (time >= 18 && time < timing.authorised) {
      at.copy(loader.position).y = 1.05;
      const state = breached ? ["LOADER IN ZONE", alert] : time >= timing.loaderClear ? ["LOADER CLEAR", mint] : ["LOADER MOVING", amber];
      trackers[1].show(at, size.set(2, 2.1, 3.3), state[0], state[1], 0.028);
    }
    if (breached) {
      trackers[2].show(at.set(chuteX, chute.position.y, 5), size.set(0.9, 1.6, 0.9), "DEPARTURE HOLD", alert, 0.024);
    }
    if (time >= timing.authorised && time < timing.departed) {
      at.copy(lead.position).y = 1.55;
      trackers[0].show(at, size.set(6, 2.9, 2.4), "CLEARED TO DEPART", mint, 0.03, lead.rotation.y);
    }

    pins.forEach(({ pin, head, tag }, i) => {
      const start = timing.audit + 0.4 + i * 0.45;
      pin.visible = tag.visible = time >= start;
      pin.scale.set(1, Math.max(0.01, ease((time - start) / 0.5)), 1);
      head.scale.setScalar(1 + 0.1 * Math.sin(time * 4 + i));
    });

    const index = Math.min(shots.findLastIndex(([start]) => time >= start), shots.length - 2);
    const [start, eye, target] = shots[index];
    const [end, nextEye, nextTarget] = shots[index + 1];
    const mix = ease((time - start) / (end - start));
    camera.position.set(...eye.map((value, i) => T.MathUtils.lerp(value, nextEye[i], mix)));
    focus.set(...target.map((value, i) => T.MathUtils.lerp(value, nextTarget[i], mix)));
    // Portrait screens pull the camera back so the subject stays in frame.
    if (narrow) camera.position.sub(focus).multiplyScalar(1.45).add(focus);
    if (verifying) {
      const follow = ease((time - 10) / 0.5) * (1 - ease((time - 13) / 1));
      focus.lerp(labelCenter, follow);
      camera.position.lerp(closeEye.set(labelCenter.x + 1.7, 3.7, labelCenter.z + 4.3), follow);
    }
    camera.lookAt(focus);
    renderer.render(scene, camera);
  }

  return {
    draw,
    resize() {
      const { clientWidth, clientHeight } = canvas;
      camera.aspect = clientWidth / Math.max(1, clientHeight);
      narrow = camera.aspect < 1.2;
      camera.fov = narrow ? 44 : 37;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    },
    dispose() {
      const resources = new Set();
      scene.traverse((item) => {
        if (item.geometry) resources.add(item.geometry);
        [item.material].flat().forEach((entry) => entry && resources.add(entry));
        if (item.isInstancedMesh) item.dispose();
      });
      resources.forEach((resource) => resource.dispose());
      texture.dispose();
      textures.forEach((item) => item.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
