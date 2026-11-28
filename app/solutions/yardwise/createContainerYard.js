import * as T from "three";
import { candidates, isFree, trackedContainer as box0, yardColumns, yardRows, yardTiming as timing } from "./yardReplayTiming";

const mint = "#5fe0b0", cyan = "#79e7ff", amber = "#f9ad50", alert = "#ff6b57";
// Small deterministic random so the scene looks the same on every load.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const ease = (n) => {
  const t = T.MathUtils.clamp(n, 0, 1);
  return t * t * (3 - 2 * t);
};

export function createContainerYard(canvas) {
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
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 170);
  const sun = new T.DirectionalLight("#fff6e7", 2.65);
  sun.position.set(-15, 28, 16);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -39, right: 39, top: 29, bottom: -29 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 3;
  scene.add(sun, new T.HemisphereLight("#f4ffff", "#8e9b90", 2.1));

  const white = "#e9ebe2", dark = "#324746", steel = "#829993", pavement = "#a5b3af";
  const materials = new Map();
  function mesh(geometry, color, x, y, z, parent = scene, shadow = true) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.84 }));
    const item = new T.Mesh(geometry, materials.get(color));
    item.position.set(x, y, z);
    item.castShadow = shadow;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  }
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const box = (x, y, z, w, h, d, color, parent, shadow) => {
    const item = mesh(unitBox, color, x, y, z, parent, shadow);
    item.scale.set(w, h, d);
    return item;
  };
  function group() {
    const item = new T.Group();
    scene.add(item);
    return item;
  }
  const flat = (color, opacity = 1) => new T.MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  function floorPlane(w, d, color, opacity, x, z, y = 0.065) {
    const item = new T.Mesh(new T.PlaneGeometry(w, d), flat(color, opacity));
    item.rotation.x = -Math.PI / 2;
    item.position.set(x, y, z);
    item.renderOrder = 2;
    scene.add(item);
    return item;
  }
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

  // Ground, paving and the transfer lane.
  box(0, -0.35, 0, 140, 0.65, 80, "#b5c8bd");
  box(0, 0, 0, 64, 0.07, 41, pavement);
  box(0, 0.033, 6, 63, 0.015, 5.7, "#939f9e", scene, false);
  for (let i = 0; i < 31; i++) {
    box(-30 + i * 2, 0.046, 8.53, 0.9, 0.009, 0.075, white, scene, false);
    box(-30 + i * 2, 0.046, 3.46, 0.9, 0.009, 0.075, white, scene, false);
  }
  for (const [x, z, width] of [[-43, -24, 20], [-16, -31, 24], [19, -35, 28], [42, -26, 17]]) {
    const hill = mesh(new T.SphereGeometry(1, 24, 12), "#aec4bd", x, -2.4, z, scene, false);
    hill.scale.set(width, 5.5, width * 0.57);
  }
  // Tree belt around the yard edge.
  const random = seeded(377);
  const trees = [];
  for (let i = 0; i < 80; i++) {
    const x = -62 + random() * 124;
    const z = random() > 0.45 ? -22 - random() * 10 : 21.5 + random() * 8;
    if (Math.abs(x) < 33 && z < 0 && z > -21) continue;
    trees.push([x, z, 0.9 + random() * 0.8]);
  }
  instanced(new T.CylinderGeometry(0.12, 0.16, 1, 8), new T.MeshStandardMaterial({ color: "#6d5b48", roughness: 0.9 }),
    trees.map(([x, z, s]) => [x, 0.1 + s * 0.5, z, s, s, s]));
  instanced(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: "#6f9a6b", roughness: 0.9, flatShading: true }),
    trees.map(([x, z, s]) => [x, 1.2 + s * 1.3, z, s * 1.05, s * 1.45, s * 1.05]));
  // Flood light masts.
  for (const [x, z] of [[-26, 10.5], [-4, 10.5], [16, 10.5], [-30, -11], [30, -2]]) {
    box(x, 4.5, z, 0.18, 9, 0.18, steel);
    box(x, 9.05, z, 1.2, 0.16, 0.55, dark);
    mesh(unitBox, "#fff6d6", x, 8.95, z, scene, false).scale.set(1, 0.04, 0.4);
  }

  // Gate: booth with camera, overhead gantry and barrier.
  const gateX = -18;
  box(gateX - 0.55, 1.2, 1.62, 3.3, 2.4, 2.25, white);
  box(gateX - 0.55, 2.47, 1.62, 3.6, 0.18, 2.52, steel);
  const boothWindow = box(gateX - 0.55, 1.64, 2.76, 2.2, 0.65, 0.04, dark);
  boothWindow.material = new T.MeshStandardMaterial({ color: "#bfe9dd", emissive: "#bfe9dd", emissiveIntensity: 0.35, transparent: true, opacity: 0.75 });
  for (const z of [3.3, 8.7]) box(gateX, 2.1, z, 0.14, 4.2, 0.14, steel);
  box(gateX, 4.18, 6, 0.2, 0.21, 5.5, steel);
  box(gateX, 3.95, 6.9, 0.37, 0.26, 0.23, dark);
  box(gateX, 3.95, 5.1, 0.37, 0.26, 0.23, dark);
  box(gateX + 1.1, 0.52, 3.42, 0.29, 1.04, 0.35, dark);
  const barrier = group();
  barrier.position.set(gateX + 1.1, 1, 3.42);
  box(0, 0, 2.4, 0.12, 0.09, 4.8, white, barrier);
  for (let i = 0; i < 8; i++) box(0.065, 0, 0.45 + i * 0.51, 0.016, 0.1, 0.16, dark, barrier);
  const gateLight = new T.Mesh(new T.SphereGeometry(0.1, 12, 8), flat(alert));
  gateLight.position.set(gateX + 0.98, 1.23, 3.42);
  scene.add(gateLight);
  for (let stripe = 0; stripe < 8; stripe++) box(gateX - 1.1, 0.048, 3.65 + stripe * 0.66, 0.18, 0.012, 0.38, amber, scene, false);
  // Camera beam from the gate gantry onto the trailer while the ID is read.
  const beam = new T.Mesh(new T.ConeGeometry(0.9, 2.6, 24, 1, true), flat(cyan, 0.1));
  beam.material.side = T.DoubleSide;
  beam.position.set(gateX - 1.6, 2.4, 6);
  beam.rotation.z = -0.7;
  scene.add(beam);

  const containerHalfHeight = 1.05;
  function container(color, parent) {
    box(0, 0, 0, 5.84, 2.03, 2.05, color, parent);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 16; i++) box(-2.7 + i * 0.36, 0, side * 1.04, 0.08, 1.87, 0.06, color, parent);
      box(0, side * 1.004, 0, 5.9, 0.092, 2.11, color, parent);
      for (const z of [-0.98, 0.98]) {
        box(side * 2.9, 0, z, 0.12, 2.02, 0.11, color, parent);
        for (const y of [-0.995, 0.995]) box(side * 2.9, y, z, 0.17, 0.11, 0.15, steel, parent);
      }
    }
    box(-2.945, 0, 0, 0.028, 1.86, 0.032, dark, parent);
    for (const z of [-0.74, -0.34, 0.34, 0.74]) {
      box(-2.96, 0, z, 0.042, 1.86, 0.045, steel, parent);
      for (const y of [-0.65, 0.66]) box(-2.965, y, z, 0.055, 0.08, 0.135, steel, parent);
      box(-2.985, -0.22, z + 0.07, 0.047, 0.055, 0.17, dark, parent);
    }
  }
  const colors = ["#7e9d99", "#998575", "#788c9b", "#a4ab8d", "#b07a62"];
  const stackParts = new Map();
  const labels = [];
  let nextContainerNumber = 249;
  const nextContainerId = () => `YW ${String(nextContainerNumber++).padStart(4, "0")}`;
  const slotPosition = (slot) => {
    const row = yardRows.find(([letter]) => letter === slot[0]);
    return { x: yardColumns[Number(slot.slice(2)) - 1], z: row[1] };
  };
  // Block of stacked containers. Free slots are left open for the planner.
  yardRows.forEach(([letter, z], row) => {
    yardColumns.forEach((x, column) => {
      if (isFree(`${letter}-0${column + 1}`)) return;
      const tiers = (row + column) % 3 === 0 ? 2 : 1;
      for (let level = 0; level < tiers; level++) {
        const stack = group();
        stack.position.set(x, 0.04 + containerHalfHeight + level * 2 * containerHalfHeight, z);
        container(colors[(row + column * 2 + level) % colors.length], stack);
        labels.push({ id: nextContainerId(), x, y: stack.position.y, z });
        stack.updateMatrixWorld(true);
        for (const part of stack.children) {
          if (!stackParts.has(part.material)) stackParts.set(part.material, []);
          stackParts.get(part.material).push(part.matrixWorld.clone());
        }
        scene.remove(stack);
      }
    });
  });
  for (const [material, transforms] of stackParts) {
    const containers = new T.InstancedMesh(unitBox, material, transforms.length);
    transforms.forEach((transform, index) => containers.setMatrixAt(index, transform));
    containers.castShadow = true;
    containers.receiveShadow = true;
    scene.add(containers);
  }
  // Painted slot outlines on every ground slot.
  yardRows.forEach(([, z]) => yardColumns.forEach((x) => {
    for (const side of [-1, 1]) {
      box(x, 0.05, z + side * 1.36, 6.25, 0.012, 0.07, white, scene, false);
      box(x + side * 3.1, 0.05, z, 0.07, 0.012, 2.77, white, scene, false);
    }
  }));

  // Planner tiles: each free slot lights up with its score.
  const tiles = candidates.map(({ slot }, index) => {
    const { x, z } = slotPosition(slot);
    return { tile: floorPlane(6.05, 2.6, index ? amber : mint, 0.3, x, z), x, z };
  });
  const bayX = slotPosition(box0.slot).x;
  for (let index = 0; index < 11; index++) {
    const stripe = box(bayX - 3 + index * 0.6, 0.05, 3.65, 0.16, 0.016, 0.34, amber, scene, false);
    stripe.rotation.y = 0.48;
  }
  // Route from the gate to the transfer point.
  const routeGeometry = new T.PlaneGeometry(1, 0.7);
  routeGeometry.translate(0.5, 0, 0);
  const route = new T.Mesh(routeGeometry, flat(cyan, 0.7));
  route.rotation.x = -Math.PI / 2;
  route.position.set(gateX + 1.5, 0.07, 6);
  route.renderOrder = 3;
  scene.add(route);
  const routeLength = bayX - gateX - 1.5;
  // Crane work zone painted under the gantry.
  const zone = floorPlane(7.4, 11.2, amber, 0.12, bayX, 3.77, 0.072);

  const truck = group();
  box(0, 0.55, 0, 6.1, 0.19, 1.78, dark, truck);
  box(3.14, 0.49, 0, 2.9, 0.16, 1.55, dark, truck);
  box(3.8, 0.96, 0, 1.68, 1.28, 1.86, white, truck);
  box(3.8, 1.62, 0, 1.64, 0.10, 1.84, steel, truck);
  box(4.65, 1.27, 0, 0.03, 0.42, 1.47, "#263e45", truck);
  box(4.68, 0.55, 0, 0.16, 0.17, 1.91, steel, truck);
  for (let grille = 0; grille < 5; grille++) box(4.667, 0.73 + grille * 0.047, 0, 0.038, 0.028, 0.67, dark, truck);
  const wheelGroups = [];
  const tireGeometry = new T.CylinderGeometry(0.34, 0.34, 0.2, 20);
  const rimGeometry = new T.CylinderGeometry(0.16, 0.16, 0.036, 16);
  for (const z of [-0.94, 0.94]) {
    box(3.68, 1.26, z, 0.84, 0.36, 0.035, "#263e45", truck);
    box(3.52, 0.95, z, 0.63, 0.045, 0.05, dark, truck);
    box(4.06, 1.32, z * 1.19, 0.16, 0.22, 0.08, dark, truck);
    box(4.06, 1.29, z * 1.08, 0.05, 0.05, 0.26, dark, truck);
    box(4.71, 0.76, z * 0.72, 0.04, 0.16, 0.25, "#fff3c7", truck);
    box(-3.045, 0.5, z * 0.85, 0.05, 0.13, 0.19, "#b75143", truck);
    for (const x of [-2.37, -1.7, 2.36, 4.02]) {
      const wheel = new T.Group();
      wheel.position.set(x, 0.34, z);
      truck.add(wheel);
      mesh(tireGeometry, dark, 0, 0, 0, wheel).rotation.x = Math.PI / 2;
      mesh(rimGeometry, steel, 0, 0, Math.sign(z) * 0.11, wheel).rotation.x = Math.PI / 2;
      for (let lug = 0; lug < 5; lug++) {
        const angle = lug * Math.PI * 0.4;
        box(Math.cos(angle) * 0.10, Math.sin(angle) * 0.10, Math.sign(z) * 0.132, 0.025, 0.025, 0.02, white, wheel);
      }
      wheelGroups.push(wheel);
    }
  }
  const movingBox = group();
  container("#668f8a", movingBox);
  labels.push({ id: box0.id, parent: movingBox });

  // Background cranes working other rows so the yard feels busy.
  const backgroundCranes = [
    { x: -20, from: -15.6, to: -10.9, start: 2.5, color: "#b6864b" },
    { x: -5, from: -11.9, to: -17.1, start: 5.8, color: "#927855" },
  ].map(({ x, from, to, start, color }, index) => {
    const center = (from + to) / 2;
    const beamHeight = 7.75 + index * 0.55;
    const zSpan = Math.abs(from - to) + 3.4;
    for (const side of [-1, 1]) {
      const legX = x + side * 3.95;
      box(legX, 0.043, center, 0.21, 0.019, zSpan + 0.6, steel, scene, false);
      for (const end of [-1, 1]) {
        const z = center + end * zSpan / 2;
        box(legX, 0.22, z, 0.82, 0.37, 0.96, dark);
        box(legX, beamHeight / 2, z, 0.46, beamHeight, 0.5, color);
      }
      box(legX, beamHeight, center, 0.49, 0.42, zSpan + 0.5, color);
    }
    for (const end of [-1, 1]) box(x, beamHeight, center + end * zSpan / 2, 8.42, 0.49, 0.55, color);
    for (const side of [-1, 1]) box(x + side * 0.72, beamHeight + 0.12, center, 0.24, 0.24, zSpan, dark);
    const carrier = box(x, beamHeight + 0.22, from, 1.87, 0.37, 1.0, dark);
    const grab = box(x, beamHeight - 0.6, from, 5.8, 0.16, 1.98, color);
    const ropes = [-1, 1].map((side) => box(x + side * 0.56, beamHeight - 0.3, from, 0.025, 1, 0.025, dark, scene, false));
    for (const z of [from, to]) {
      for (const side of [-1, 1]) box(x, 0.049, z + side * 1.19, 6.16, 0.012, 0.045, white, scene, false);
    }
    const load = group();
    container(colors[index + 1], load);
    labels.push({ id: nextContainerId(), parent: load });
    return { x, from, to, start, beamHeight, carrier, grab, ropes, load };
  });

  // Container ID plates painted on both sides of every box.
  const labelCanvas = document.createElement("canvas");
  const labelColumns = 4;
  const labelRows = Math.ceil(labels.length / labelColumns);
  labelCanvas.width = labelColumns * 256;
  labelCanvas.height = labelRows * 64;
  const ink = labelCanvas.getContext("2d");
  ink.fillStyle = "#28413c";
  ink.fillRect(0, 0, labelCanvas.width, labelCanvas.height);
  ink.fillStyle = "#f1f7ee";
  ink.textAlign = "center";
  ink.font = "bold 36px monospace";
  const texture = canvasTexture(labelCanvas);
  const labelMaterial = new T.MeshBasicMaterial({ map: texture });
  labels.forEach(({ id, parent, x = 0, y = 0, z = 0 }, index) => {
    const column = index % labelColumns;
    const row = Math.floor(index / labelColumns);
    ink.fillText(id, column * 256 + 128, row * 64 + 45);
    const geometry = new T.PlaneGeometry(1.5, 0.375);
    const uv = geometry.attributes.uv;
    for (let vertex = 0; vertex < uv.count; vertex++) {
      uv.setXY(vertex, (column + uv.getX(vertex)) / labelColumns, 1 - (row + 1 - uv.getY(vertex)) / labelRows);
    }
    for (const side of [-1, 1]) {
      const plate = new T.Mesh(geometry, labelMaterial);
      plate.position.set(x, y + 0.23, z + side * 1.081);
      plate.rotation.y = side === -1 ? Math.PI : 0;
      (parent ?? scene).add(plate);
    }
  });
  texture.needsUpdate = true;

  // Main gantry crane over slot A-03 and the transfer lane.
  for (const z of [-1.57, 9.11]) {
    for (const x of [bayX - 3.22, bayX + 3.22]) {
      box(x, 2.82, z, 0.35, 5.4, 0.4, "#d39a45");
      box(x, 0.28, z, 0.64, 0.52, 0.54, dark);
    }
    box(bayX, 5.37, z, 6.73, 0.36, 0.45, "#d39a45");
  }
  for (const x of [bayX - 0.64, bayX + 0.64]) box(x, 5.45, 3.77, 0.23, 0.22, 11.01, "#d39a45");
  box(bayX + 3.22, 4.3, 9.45, 0.9, 0.9, 0.7, white);
  const trolley = group();
  box(0, 0, 0, 1.63, 0.28, 0.86, dark, trolley);
  for (const x of [-0.64, 0.64]) for (const z of [-0.32, 0.32]) box(x, 0.13, z, 0.24, 0.16, 0.22, steel, trolley);
  const hoistLamp = new T.Mesh(new T.SphereGeometry(0.11, 12, 8), flat(mint));
  hoistLamp.position.set(0, 0.32, 0);
  trolley.add(hoistLamp);
  const spreader = group();
  box(0, 0, 0, 5.86, 0.15, 0.23, dark, spreader);
  for (const x of [-2.9, 2.9]) box(x, 0, 0, 0.17, 0.16, 2.10, amber, spreader);
  const lockMaterial = flat(amber);
  for (const x of [-2.9, 2.9]) for (const z of [-0.98, 0.98]) {
    const lock = box(x, -0.112, z, 0.13, 0.075, 0.13, amber, spreader, false);
    lock.material = lockMaterial;
  }
  const cables = [-1, 1].flatMap((side) => [-1, 1].map((end) => ({
    cable: box(bayX, 4.95, 6, 0.024, 1, 0.024, dark, scene, false),
    side,
    end,
  })));

  // Ground worker in hi-vis who walks into the crane zone.
  const worker = group();
  const legs = [-0.11, 0.11].map((x) => {
    const leg = new T.Group();
    leg.position.set(x, 0.86, 0);
    worker.add(leg);
    box(0, -0.42, 0, 0.15, 0.84, 0.18, "#2f3d4a", leg);
    return leg;
  });
  box(0, 1.18, 0, 0.44, 0.66, 0.26, "#f08a2b", worker);
  box(0, 1.2, 0.135, 0.42, 0.06, 0.01, "#e7f0e8", worker, false);
  const arms = [-0.29, 0.29].map((x) => {
    const arm = new T.Group();
    arm.position.set(x, 1.46, 0);
    worker.add(arm);
    box(0, -0.3, 0, 0.11, 0.6, 0.13, "#f08a2b", arm);
    return arm;
  });
  mesh(new T.SphereGeometry(0.13, 14, 10), "#c99573", 0, 1.64, 0, worker);
  mesh(new T.SphereGeometry(0.155, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), "#f2c230", 0, 1.69, 0, worker);
  worker.scale.setScalar(1.15);

  // Warehouse with three dock doors.
  box(20, 2.1, -14.35, 15.3, 4.2, 0.2, white);
  for (const x of [12.35, 27.65]) box(x, 2.1, -10.3, 0.2, 4.2, 8.1, white);
  for (const [x, width] of [[15.55, 6.4], [24.45, 6.4]]) box(x, 2.1, -6.25, width, 4.2, 0.2, white);
  box(20, 3.51, -6.25, 2.56, 1.38, 0.2, white);
  box(20, 4.25, -10.3, 15.66, 0.24, 8.43, steel);
  for (let i = 0; i < 6; i++) box(13.6 + i * 2.55, 4.42, -10.3, 1.2, 0.12, 6.4, "#9fb2ad");
  const dockX = 20;
  const doorTop = 2.74;
  const doorBottom = 0.045;
  const shutterSlats = [];
  for (const x of [15.4, 20, 24.6]) {
    const slatHeight = (doorTop - doorBottom) / 12;
    for (let i = 0; i < 12; i++) {
      const bottom = doorBottom + i * slatHeight;
      const slat = box(x, bottom + slatHeight / 2, -6.21, 2.44, slatHeight - 0.012, 0.09, i % 2 ? "#5d7470" : steel);
      if (x === dockX) shutterSlats.push({ slat, bottom, slatHeight });
    }
    box(x, 2.81, -6.11, 2.73, 0.26, 0.34, dark);
    for (const side of [-1, 1]) {
      box(x + side * 1.26, 1.40, -6.09, 0.10, 2.74, 0.19, dark);
      box(x + side * 1.39, 0.36, -5.86, 0.16, 0.61, 0.16, amber);
      box(x + side * 1.46, 0.056, -3.9, 0.065, 0.013, 4.3, white, scene, false);
    }
  }
  // Dim warehouse interior with racking visible through the open door.
  box(dockX, 2, -10.3, 14.8, 3.9, 7.6, "#3c4c49", scene, false).material = new T.MeshStandardMaterial({ color: "#3c4c49", side: T.BackSide });
  for (const x of [17.6, 22.4]) for (let level = 0; level < 3; level++) box(x, 0.5 + level * 1.05, -10.5, 1.2, 0.08, 6, steel, scene, false);
  box(dockX, 0.039, -6.73, 2.48, 0.009, 1.12, "#768985", scene, false);
  for (const x of [dockX - 0.58, dockX + 0.58]) box(x, 0.048, -6.65, 0.044, 0.011, 1.01, amber, scene, false);
  const receivingLamp = new T.Mesh(new T.SphereGeometry(0.09, 12, 8), flat(amber));
  receivingLamp.position.set(dockX + 0.98, 2.82, -5.92);
  scene.add(receivingLamp);
  const dockPad = floorPlane(2.5, 3.6, cyan, 0.16, dockX, -4.6);
  const forklift = group();
  const forks = new T.Group();
  forklift.add(forks);
  box(0, 0.53, 0, 0.86, 0.67, 1.31, "#d39a45", forklift);
  box(0, 1.43, 0.12, 0.93, 0.13, 0.86, dark, forklift);
  box(0, 0.88, 0.24, 0.44, 0.12, 0.37, dark, forklift);
  box(0, 1.035, 0.39, 0.44, 0.29, 0.085, dark, forklift);
  for (const x of [-0.39, 0.39]) {
    box(x, 0.95, -0.46, 0.09, 1.36, 0.11, dark, forklift);
    box(x, 1.11, 0.47, 0.059, 0.61, 0.07, dark, forklift);
    box(x * 0.58, 0, -0.91, 0.10, 0.062, 0.82, dark, forks);
    for (const z of [-0.43, 0.46]) mesh(new T.CylinderGeometry(0.21, 0.21, 0.13, 12), dark, x, 0.23, z, forklift).rotation.z = Math.PI / 2;
  }
  const pallet = group();
  for (const x of [-0.33, 0, 0.33]) box(x, 0.052, 0, 0.14, 0.095, 0.69, "#948370", pallet);
  box(0, 0.113, 0, 0.85, 0.065, 0.68, "#a19076", pallet);
  for (const x of [-0.19, 0.19]) for (const z of [-0.155, 0.155]) {
    box(x, 0.35, z, 0.365, 0.40, 0.296, "#b5a78d", pallet);
    box(x, 0.552, z, 0.055, 0.009, 0.285, "#dfc09a", pallet);
  }

  // Tracking overlays: corner brackets, a soft fill and a label that follows each object.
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
      show(position, size, text, color = mint, height = 0.03) {
        lines.visible = fill.visible = tag.visible = true;
        lines.position.copy(position);
        fill.position.copy(position);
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

  // Planner score tags over each free slot.
  const scoreTags = candidates.map(({ slot, score }, index) => {
    const tag = label();
    const { x, z } = slotPosition(slot);
    tag.position.set(x, 0.35, z);
    tag.write(`${slot} · ${score}${index ? "" : " BEST"}`, index ? amber : mint, index ? 0.024 : 0.03);
    return tag;
  });

  // Audit pins: one per recorded step, shown over the yard at the end.
  const records = [
    { x: gateX, z: 6, h: 3.4, text: `01 GATE IN ${box0.id}`, color: mint },
    { x: bayX + 2.2, z: 1.8, h: 3, text: "02 ZONE ALERT CLOSED", color: amber },
    { x: bayX, z: 0, h: 4.8, text: `03 PLACED ${box0.slot}`, color: mint },
    { x: dockX, z: -4.6, h: 5.6, text: `04 RECEIVED ${box0.cartons}/${box0.cartons}`, color: mint },
    { x: -6.6, z: -3.6, h: 6.2, text: "05 YARD 10/12 SLOTS", color: cyan },
  ];
  const pins = records.map(({ x, z, h, text, color }) => {
    const pin = group();
    pin.position.set(x, 0, z);
    const stem = box(0, h / 2, 0, 0.06, h, 0.06, color, pin, false);
    stem.material = flat(color);
    const head = new T.Mesh(new T.SphereGeometry(0.22, 16, 12), flat(color));
    head.position.y = h;
    pin.add(head);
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
    [0, [-31, 6, 17.5], [-24.5, 1.4, 6]],
    [1.6, [-25.6, 3.5, 13.2], [-21.4, 1.6, 6]],
    [4.4, [-21, 7, 17], [-15, 1.2, 5]],
    [6, [-4, 24, 21], [0.5, 0, -2.5]],
    [9, [-2.5, 20, 19.5], [1.5, 0, -1.5]],
    [10.5, [-1, 7.5, 16], [3.4, 2.2, 4.5]],
    [12, [11, 7, 15], [3.4, 2.8, 5]],
    [14.4, [15, 8.5, 12.5], [5.6, 2.2, 2.8]],
    [timing.resume, [14, 9, 12], [4.5, 2.6, 2]],
    [timing.lower, [11, 8, 10], [3.4, 1.8, 0.5]],
    [timing.release, [10, 10, 13], [5, 1, -0.5]],
    [24.2, [25.2, 5.7, 0.8], [20, 1.12, -5.25]],
    [timing.received, [24.6, 4.6, -1.05], [20, 1, -5.94]],
    [timing.audit, [22, 16, 18], [4, 0, -3]],
    [timing.end, [30, 30, 34], [0, 0, -3]],
  ];
  let narrow = false;
  const focus = new T.Vector3();
  const up = new T.Vector3(0, 1, 0);
  const upperAnchor = new T.Vector3();
  const lowerAnchor = new T.Vector3();
  const cableVector = new T.Vector3();

  function draw(time) {
    const truckX = -30 + 8 * ease(time / timing.readId)
      + (bayX + 22) * ease((time - timing.drive) / (timing.position - timing.drive))
      + 24 * ease((time - timing.truckOut) / 5);
    const lift = ease((time - timing.locked) / (timing.travel - timing.locked));
    // The trolley moves part way, holds while the zone is breached, then finishes.
    const transfer = 0.3 * ease((time - timing.travel) / 1.2) + 0.7 * ease((time - timing.resume) / (timing.lower - timing.resume - 0.2));
    const lower = ease((time - timing.lower) / (timing.placed - timing.lower));
    const containerZ = 6 * (1 - transfer);
    const loadedY = 0.04 + 0.645 + containerHalfHeight;
    const groundY = 0.035 + containerHalfHeight;
    const liftHeight = 1.65;
    const containerY = loadedY + liftHeight * lift - (loadedY + liftHeight - groundY) * lower;
    for (const crane of backgroundCranes) {
      const elapsed = time - crane.start;
      const hoist = ease((elapsed - 1.4) / 2.5) - ease((elapsed - 8.9) / 2.7);
      const traverse = ease((elapsed - 3.9) / 5);
      const z = T.MathUtils.lerp(crane.from, crane.to, traverse);
      const y = groundY + 3.6 * hoist;
      const attach = ease(elapsed / 1.4) * (1 - ease((elapsed - 11.6) / 1.65));
      const grabY = T.MathUtils.lerp(crane.beamHeight - 0.6, y + containerHalfHeight + 0.075, attach);
      crane.load.position.set(crane.x, y, z);
      crane.carrier.position.z = z;
      crane.grab.position.set(crane.x, grabY, z);
      for (const rope of crane.ropes) {
        rope.position.set(rope.position.x, (crane.beamHeight + grabY) / 2, z);
        rope.scale.y = crane.beamHeight - grabY;
      }
    }
    truck.position.set(truckX, 0.04, 6);
    wheelGroups.forEach((wheel) => { wheel.rotation.z = -(truckX + 30) / 0.34; });

    // Gate: camera beam while reading, barrier lifts after the booking match.
    beam.visible = time >= timing.readId - 0.4 && time < timing.gateOpen;
    beam.material.opacity = 0.05 + 0.06 * Math.sin(time * 8) ** 2;
    const gateOpen = ease((time - timing.gateOpen) / 1) * (1 - ease((time - 9) / 1.1));
    barrier.rotation.x = -Math.PI / 2 * gateOpen;
    gateLight.material.color.set(gateOpen >= 0.5 ? mint : alert);

    movingBox.position.set(time < timing.locked ? truckX : bayX, containerY, containerZ);
    const spreaderOffset = containerHalfHeight + 0.15;
    const spreaderY = time < timing.locked
      ? T.MathUtils.lerp(4.75, loadedY + spreaderOffset, ease((time - timing.position) / (timing.locked - timing.position - 0.3)))
      : T.MathUtils.lerp(containerY + spreaderOffset, 4.75, ease((time - timing.release) / 1.2));
    trolley.position.set(bayX, 5.2, containerZ);
    spreader.position.set(bayX, spreaderY, containerZ);
    lockMaterial.color.set(time >= timing.locked && time < timing.release ? mint : amber);
    cables.forEach(({ cable, side, end }) => {
      upperAnchor.set(bayX + end * 0.61, 5.07, containerZ + side * 0.26);
      lowerAnchor.set(bayX + end * 2.75, spreaderY + 0.08, containerZ + side * 0.81);
      cableVector.subVectors(upperAnchor, lowerAnchor);
      cable.position.copy(lowerAnchor).lerp(upperAnchor, 0.5);
      cable.scale.y = cableVector.length();
      cable.quaternion.setFromUnitVectors(up, cableVector.normalize());
    });

    // Worker walks in, stops, then walks back out.
    const stepIn = ease((time - 14.1) / 1.1);
    const stepOut = ease((time - 16.1) / 1.1);
    worker.position.set(bayX + 8.5 - 6.3 * stepIn + 6.3 * stepOut, 0.04, 1.8);
    worker.rotation.y = time < 15.6 ? -Math.PI / 2 : time < 16.1 ? -Math.PI / 2 + Math.PI * ease((time - 15.6) / 0.5) : Math.PI / 2;
    const walking = (time > 14.1 && time < 15.2) || (time > 16.1 && time < 17.2);
    const swing = walking ? Math.sin(time * 11) * 0.55 : 0;
    legs.forEach((leg, i) => { leg.rotation.x = i ? swing : -swing; });
    arms.forEach((arm, i) => { arm.rotation.x = i ? -swing * 0.7 : swing * 0.7; });
    const breached = time >= timing.alert && time < timing.clear;
    zone.visible = time >= timing.position && time < timing.release;
    zone.material.color.set(breached ? alert : amber);
    zone.material.opacity = breached ? 0.22 + 0.18 * Math.sin(time * 9) ** 2 : 0.12;
    hoistLamp.material.color.set(breached ? alert : time >= timing.locked && time < timing.release ? mint : amber);

    // Planner: route and slot scores.
    const planning = time >= timing.reserve && time < timing.position;
    route.visible = planning;
    route.scale.x = Math.max(0.001, routeLength * ease((time - timing.reserve - 0.3) / 1.4));
    route.material.opacity = 0.45 + 0.35 * Math.sin(time * 5) ** 2;
    tiles.forEach(({ tile }, index) => {
      tile.visible = index === 0 ? time >= timing.reserve && time < timing.dock : planning;
      tile.material.opacity = index === 0 ? (time >= timing.placed ? 0.35 : 0.28 + 0.2 * Math.sin(time * 6) ** 2) : 0.22;
    });
    tiles[0].tile.material.color.set(time >= timing.placed ? mint : planning ? mint : cyan);
    scoreTags.forEach((tag, index) => { tag.visible = planning && time >= timing.reserve + 0.4 + index * 0.45; });

    // Dock: door opens, forklift sets the pallet down, lamp turns green.
    const openDoor = (doorTop - doorBottom) * ease((time - timing.dock + 0.6) / 1.3);
    for (const { slat, bottom, slatHeight } of shutterSlats) {
      const raisedBottom = bottom + openDoor;
      const height = Math.min(slatHeight - 0.012, doorTop - raisedBottom);
      slat.visible = height > 0.001;
      if (slat.visible) {
        slat.position.y = raisedBottom + height / 2;
        slat.scale.y = height;
      }
    }
    receivingLamp.material.color.set(time >= timing.received ? mint : amber);
    dockPad.visible = time >= timing.dock && time < timing.audit;
    dockPad.material.color.set(time >= timing.received ? mint : cyan);
    const setDownStart = timing.received - 0.55;
    const forkAdvance = ease((time - timing.dock) / (setDownStart - timing.dock));
    const forkReverse = ease((time - timing.received) / 1.55);
    const forkZ = -0.4 - 5.15 * forkAdvance + 1.64 * forkReverse;
    forklift.position.set(dockX, 0.04, forkZ);
    const palletLowering = ease((time - setDownStart) / (timing.received - setDownStart));
    forks.position.y = T.MathUtils.lerp(0.215, 0.034, palletLowering);
    pallet.position.set(dockX, T.MathUtils.lerp(0.25, 0.04, palletLowering), time < timing.received ? forkZ - 1.02 : -6.57);

    trackers.forEach((item) => item.hide());
    const boxSize = size.set(6.1, 2.3, 2.3);
    if (time >= 0.3 && time < timing.reserve) {
      const matched = time >= timing.matched;
      const text = time < timing.readId ? "TRAILER ARRIVING" : matched ? `${box0.id} · ${box0.booking} OK` : `READING ${box0.id}`;
      trackers[0].show(movingBox.position, boxSize, text, matched ? mint : cyan);
    }
    if (time >= 0.3 && time < timing.drive + 1.2) {
      const open = time >= timing.gateOpen;
      trackers[1].show(at.set(gateX + 1.1, 1, 5.8), size.set(0.6, 0.6, 5.2), open ? "GATE OPEN" : "GATE HOLD", open ? mint : amber, 0.024);
    }
    if (planning) {
      trackers[0].show(movingBox.position, size.set(6.1, 2.3, 2.3), `${box0.id} → ${box0.slot}`, cyan, 0.028);
    }
    if (time >= timing.position && time < timing.alert) {
      const locked = time >= timing.locked;
      trackers[0].show(movingBox.position, size.set(6.1, 2.3, 2.3), locked ? "LOCKED 4/4 · LIFTING" : "SPREADER LOWERING", locked ? mint : cyan, 0.028);
    }
    if (time >= 14.1 && time < timing.resume) {
      at.copy(worker.position).y = 1.05;
      const state = breached ? ["PERSON IN ZONE", alert] : time >= timing.clear ? ["ZONE CLEAR", mint] : ["PERSON NEAR ZONE", amber];
      trackers[1].show(at, size.set(1, 2.2, 1), state[0], state[1], 0.026);
    }
    if (time >= timing.alert && time < timing.resume) {
      const clear = time >= timing.clear;
      trackers[0].show(movingBox.position, size.set(6.1, 2.3, 2.3), clear ? "RESUMING" : "HOIST PAUSED", clear ? mint : alert, 0.028);
    }
    if (time >= timing.resume && time < timing.placed) {
      trackers[0].show(movingBox.position, size.set(6.1, 2.3, 2.3), `→ ${box0.slot}`, cyan, 0.028);
    }
    if (time >= timing.placed && time < timing.dock) {
      trackers[0].show(movingBox.position, size.set(6.1, 2.3, 2.3), `${box0.slot} OCCUPIED`, mint, 0.03);
    }
    if (time >= timing.dock && time < timing.audit) {
      at.copy(pallet.position).y += 0.35;
      const received = time >= timing.received;
      const counted = Math.round(box0.cartons * ease((time - timing.dock - 0.4) / (timing.received - timing.dock - 0.8)));
      trackers[0].show(at, size.set(0.95, 0.72, 0.8), received ? `RECEIVED ${box0.dock} · ${box0.cartons}/${box0.cartons}` : `${box0.asn} · ${counted}/${box0.cartons}`, received ? mint : cyan, 0.026);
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
    const blend = ease((time - start) / (end - start));
    camera.position.set(...eye.map((value, i) => T.MathUtils.lerp(value, nextEye[i], blend)));
    focus.set(...target.map((value, i) => T.MathUtils.lerp(value, nextTarget[i], blend)));
    // Portrait screens pull the camera back so the subject stays in frame.
    if (narrow) camera.position.sub(focus).multiplyScalar(1.45).add(focus);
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
        if (item.isInstancedMesh) item.dispose();
      });
      resources.forEach((resource) => resource.dispose());
      textures.forEach((item) => item.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
