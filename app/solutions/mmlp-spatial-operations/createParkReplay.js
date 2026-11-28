import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { holdingBays, parkRecord as rec, parkTiming as timing } from "./parkReplayStory";

const mint = "#5fe0b0", cyan = "#79e7ff", amber = "#f9ad50", alert = "#ff6b57";
// Small deterministic random so the scene looks the same on every load.
const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const ease = (n) => {
  const x = T.MathUtils.clamp(n, 0, 1);
  return x * x * (3 - 2 * x);
};

export function createParkReplay(canvas) {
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
  // Soft daytime sky.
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
  scene.fog = new T.FogExp2("#dfe9e5", 0.0062);
  const camera = new T.PerspectiveCamera(37, 1, 0.1, 430);
  const sun = new T.DirectionalLight("#fff6e7", 2.65);
  sun.position.set(-18, 35, 22);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 40, bottom: -40 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 3;
  scene.add(sun, new T.HemisphereLight("#f4ffff", "#8e9b90", 2.1));

  const white = "#e9ebe2", dark = "#324746", steel = "#829993", asphalt = "#939f9e";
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
  function group(parent = scene) {
    const item = new T.Group();
    parent.add(item);
    return item;
  }
  const flat = (color, opacity = 1) => new T.MeshBasicMaterial({ color, toneMapped: false, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
  function floorPlane(w, d, color, opacity, x, z, y = 0.09) {
    const item = new T.Mesh(new T.PlaneGeometry(w, d), flat(color, opacity));
    item.rotation.x = -Math.PI / 2;
    item.position.set(x, y, z);
    item.renderOrder = 2;
    scene.add(item);
    return item;
  }
  function instanced(geometry, material, placements, shadow = true) {
    const items = new T.InstancedMesh(geometry, material, placements.length);
    const matrix = new T.Matrix4();
    const turn = new T.Quaternion();
    placements.forEach(([x, y, z, sx, sy, sz], index) => {
      items.setMatrixAt(index, matrix.compose(new T.Vector3(x, y, z), turn, new T.Vector3(sx, sy, sz)));
    });
    items.castShadow = shadow;
    items.receiveShadow = true;
    scene.add(items);
    return items;
  }

  // Ground, park paving and the main lane.
  box(0, -0.31, 0, 740, 0.6, 365, "#b5c8bd", scene, false);
  box(0, 0.015, 0, 80, 0.045, 39, "#a5b3af", scene, false);
  box(0, 0.04, 5.2, 79, 0.02, 7.4, asphalt, scene, false);
  for (const z of [2.32, 8.1]) for (let i = 0; i < 33; i++) box(-37 + i * 2.3, 0.058, z, 1.02, 0.012, 0.07, white, scene, false);
  for (const [x, z, w] of [[-43, -31, 22], [-15, -36, 21], [17, -37, 24], [45, -34, 20]]) {
    mesh(new T.SphereGeometry(1, 22, 12), "#aec4bd", x, -2.4, z, scene, false).scale.set(w, 5.8, 0.63 * w);
  }
  // Tree belt behind the park and along the sides.
  const random = seeded(911);
  const trees = [];
  for (let i = 0; i < 120; i++) {
    const side = random();
    const x = side < 0.7 ? -70 + random() * 140 : (random() > 0.5 ? 1 : -1) * (43 + random() * 18);
    const z = side < 0.7 ? -21.5 - random() * 12 : -18 + random() * 33;
    trees.push([x, z, 0.9 + random() * 0.9]);
  }
  instanced(new T.CylinderGeometry(0.12, 0.16, 1, 8), new T.MeshStandardMaterial({ color: "#6d5b48", roughness: 0.9 }),
    trees.map(([x, z, s]) => [x, 0.1 + s * 0.5, z, s, s, s]));
  instanced(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ color: "#6f9a6b", roughness: 0.9, flatShading: true }),
    trees.map(([x, z, s]) => [x, 1.2 + s * 1.3, z, s * 1.05, s * 1.45, s * 1.05]));

  // Identifier plates painted on trucks, containers, wagons and pallets.
  function identifier(value, width, x, y, z, parent = scene, reverse = false) {
    const art = document.createElement("canvas");
    art.width = 320;
    art.height = 72;
    const ctx = art.getContext("2d");
    ctx.fillStyle = "#28413c";
    ctx.fillRect(0, 0, 320, 72);
    ctx.fillStyle = "#f1f7ee";
    ctx.font = "bold 33px monospace";
    ctx.textAlign = "center";
    ctx.fillText(value, 160, 47);
    const decal = new T.Mesh(new T.PlaneGeometry(width, width * 0.225), new T.MeshBasicMaterial({ map: canvasTexture(art) }));
    decal.position.set(x, y, z);
    decal.rotation.y = reverse ? Math.PI : 0;
    parent.add(decal);
  }

  // Gate: booth, camera gantry, barrier, signal light and camera beam.
  const gateX = -26;
  box(gateX, 1.27, 0.92, 3.2, 2.54, 2.23, white);
  box(gateX, 2.61, 0.92, 3.5, 0.18, 2.55, steel);
  const boothWindow = box(gateX, 1.72, 2.06, 2.05, 0.6, 0.055, dark);
  boothWindow.material = new T.MeshStandardMaterial({ color: "#bfe9dd", emissive: "#bfe9dd", emissiveIntensity: 0.35, transparent: true, opacity: 0.75 });
  for (const z of [2.5, 7.92]) box(gateX, 2.32, z, 0.145, 4.62, 0.16, steel);
  box(gateX, 4.63, 5.2, 0.2, 0.2, 5.55, steel);
  box(gateX, 4.45, 5.9, 0.39, 0.24, 0.31, dark);
  box(gateX, 4.45, 4.5, 0.39, 0.24, 0.31, dark);
  box(gateX + 0.92, 0.53, 2.76, 0.25, 1.03, 0.32, dark);
  const barrier = group();
  barrier.position.set(gateX + 0.92, 1.06, 2.76);
  box(0, 0, 2.36, 0.115, 0.11, 4.72, white, barrier);
  for (let i = 0; i < 7; i++) box(0.06, 0, 0.46 + i * 0.52, 0.025, 0.108, 0.16, alert, barrier);
  const gateLight = new T.Mesh(new T.SphereGeometry(0.1, 12, 8), flat(alert));
  gateLight.position.set(gateX + 0.8, 1.25, 2.76);
  scene.add(gateLight);
  for (let stripe = 0; stripe < 8; stripe++) box(gateX + 0.3, 0.06, 2.6 + stripe * 0.68, 0.18, 0.012, 0.38, amber, scene, false);
  const beam = new T.Mesh(new T.ConeGeometry(1, 3.4, 24, 1, true), flat(cyan, 0.1));
  beam.material.side = T.DoubleSide;
  beam.position.set(gateX - 1.6, 3, 5.2);
  beam.rotation.z = -0.75;
  scene.add(beam);

  // Weighbridge deck, bollards and a live weight board.
  const deckX = -12;
  box(deckX, 0.062, 5.2, 12.9, 0.026, 3.2, steel, scene, false);
  for (const z of [3.58, 6.82]) box(deckX, 0.084, z, 13.08, 0.018, 0.065, amber, scene, false);
  for (const x of [-18.3, -5.7]) for (const z of [3.41, 7.02]) box(x, 0.42, z, 0.15, 0.78, 0.15, amber);
  for (let i = 0; i < 20; i++) box(-18 + i * 0.63, 0.081, 5.2, 0.016, 0.01, 3.01, dark, scene, false);
  for (const x of [-7.4, -4.6]) box(x, 1.3, 1.2, 0.12, 2.6, 0.12, steel);
  box(-6, 2.55, 1.2, 3.2, 1.2, 0.16, dark);
  const boardArt = document.createElement("canvas");
  boardArt.width = 384;
  boardArt.height = 144;
  const boardInk = boardArt.getContext("2d");
  const boardTexture = canvasTexture(boardArt);
  const board = new T.Mesh(new T.PlaneGeometry(2.95, 1.1), new T.MeshBasicMaterial({ map: boardTexture, toneMapped: false }));
  board.position.set(-6, 2.55, 1.29);
  scene.add(board);
  let boardKey;
  function writeBoard(kg, stable) {
    const key = kg + "" + stable;
    if (key === boardKey) return;
    boardKey = key;
    boardInk.fillStyle = "#0b1916";
    boardInk.fillRect(0, 0, 384, 144);
    boardInk.textAlign = "right";
    boardInk.font = "bold 74px monospace";
    boardInk.fillStyle = stable ? mint : "#ffd27a";
    boardInk.fillText(kg.toLocaleString("en-US"), 300, 92);
    boardInk.font = "bold 30px monospace";
    boardInk.fillText("kg", 360, 92);
    boardInk.textAlign = "left";
    boardInk.font = "bold 24px monospace";
    boardInk.fillStyle = stable ? mint : "#9fb9b1";
    boardInk.fillText(stable ? "● STABLE" : kg ? "○ SETTLING" : "○ READY", 22, 128);
    boardTexture.needsUpdate = true;
  }
  writeBoard(0, false);

  // Holding bays beside the lane.
  const bayZ = 12.9;
  const bayXs = holdingBays.map((_, i) => -8 + i * 3.6);
  bayXs.forEach((x) => {
    box(x, 0.044, bayZ, 3.3, 0.016, 7.5, asphalt, scene, false);
    box(x + 1.74, 0.056, bayZ, 0.07, 0.012, 7.52, white, scene, false);
  });
  const bayTiles = bayXs.map((x) => floorPlane(3.1, 7.3, mint, 0.2, x, bayZ));

  // Rail: three tracks along the park, one through the transfer bay.
  const wagonZ = -1.85;
  for (const z of [wagonZ, -6.35, -10.85]) {
    const through = z !== -10.85;
    const count = through ? 601 : 323;
    const first = through ? -315 : -322;
    const center = first + (count - 1) * 0.525;
    const length = count * 1.05;
    box(center, 0.052, z, length, 0.085, 2.66, "#8d9590", scene, false);
    const sleepers = new T.InstancedMesh(unitBox, materials.get(dark), count);
    const placement = new T.Matrix4();
    for (let i = 0; i < count; i++) sleepers.setMatrixAt(i, placement.compose(new T.Vector3(first + i * 1.05, 0.105, z), new T.Quaternion(), new T.Vector3(0.23, 0.084, 2.28)));
    sleepers.receiveShadow = true;
    scene.add(sleepers);
    for (const side of [-1, 1]) box(center, 0.183, z + side * 0.72, length, 0.085, 0.09, "#6f7f80", scene, false);
  }
  const trackGlow = floorPlane(36, 2.7, mint, 0.22, 6, wagonZ, 0.24);

  function container(color, parent) {
    box(0, 0, 0, 5.27, 1.43, 1.99, color, parent);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) box(-2.41 + i * 0.43, 0, side * 1.005, 0.067, 1.31, 0.055, color, parent);
      box(side * 2.645, 0, 0, 0.045, 1.41, 2.04, steel, parent);
      for (const z of [-0.95, 0.95]) for (const y of [-0.69, 0.69]) box(side * 2.62, y, z, 0.12, 0.08, 0.12, steel, parent);
    }
  }
  // Stack yard.
  for (const z of [-15.1, -18.25]) for (let i = 0; i < 4; i++) {
    const stack = group();
    stack.position.set(-5 + i * 6, 0.77, z);
    container(["#7e9d99", "#998575", "#788c9b"][i % 3], stack);
    if (i % 2 === 0) {
      const upper = group();
      upper.position.copy(stack.position).y += 1.45;
      container("#a4ab8d", upper);
    }
  }

  // Truck: cab, chassis and wheels. Front faces +x.
  function makeTruck(cabColor, parent = scene) {
    const truck = group(parent);
    const wheels = [];
    box(0, 0.54, 0, 5.65, 0.23, 1.82, dark, truck);
    box(2.97, 0.46, 0, 2.73, 0.18, 1.61, dark, truck);
    mesh(new RoundedBoxGeometry(1.73, 1.37, 1.95, 2, 0.085), cabColor, 3.48, 1.02, 0, truck);
    box(3.47, 1.71, 0, 1.54, 0.14, 1.87, steel, truck);
    box(4.35, 1.32, 0, 0.055, 0.46, 1.62, "#263e45", truck);
    box(4.39, 0.89, 0, 0.045, 0.30, 0.73, dark, truck);
    box(4.39, 0.54, 0, 0.17, 0.2, 1.98, steel, truck);
    for (const side of [-1, 1]) {
      box(3.63, 1.33, side * 0.981, 0.76, 0.38, 0.034, "#263e45", truck);
      box(3.96, 1.38, side * 1.19, 0.14, 0.24, 0.075, dark, truck);
      box(4.4, 0.78, side * 0.66, 0.055, 0.15, 0.29, "#fff0c6", truck);
      box(-2.89, 0.59, side * 0.73, 0.037, 0.115, 0.17, "#b75143", truck);
      for (const x of [-2.18, -1.52, 2.29, 3.86]) {
        const wheel = group(truck);
        wheel.position.set(x, 0.355, side * 0.95);
        mesh(new T.CylinderGeometry(0.355, 0.355, 0.24, 18), dark, 0, 0, 0, wheel).rotation.x = Math.PI / 2;
        mesh(new T.CylinderGeometry(0.16, 0.16, 0.027, 14), steel, 0, 0, side * 0.135, wheel).rotation.x = Math.PI / 2;
        box(0.06, 0.07, side * 0.15, 0.046, 0.042, 0.022, white, wheel);
        wheels.push(wheel);
      }
    }
    return { truck, wheels };
  }
  const { truck, wheels: truckWheels } = makeTruck(white);
  const cargo = group();
  container("#668f8a", cargo);
  for (const side of [-1, 1]) {
    identifier(rec.container, 1.61, 0, 0.21, side * 1.039, cargo, side < 0);
    identifier(rec.truck, 0.91, 3.48, 0.83, side * 1.019, truck, side < 0);
  }
  // Parked trucks in the busy holding bays, noses toward the lane.
  const parked = [];
  holdingBays.forEach(({ busy }, i) => {
    if (!busy) return;
    const { truck: item } = makeTruck(["#d39a45", white, "#9fb2ad"][parked.length % 3]);
    item.position.set(bayXs[i], 0.045, bayZ + 0.3);
    item.rotation.y = Math.PI / 2;
    const load = group(item);
    load.position.set(0, 1.415, 0);
    container(["#998575", "#788c9b", "#b07a62"][parked.length % 3], load);
    parked.push(item);
  });

  // Rake: locomotive plus flat wagons. Wagon FW-204 sits under the gantry.
  const flatcars = [-9.4, -3.2, 3, 9.2, 15.4, 21.6].map((x, i) => {
    const car = group();
    car.position.set(x, 0, wagonZ);
    box(0, 0.55, 0, 5.94, 0.23, 1.97, dark, car);
    for (const axle of [-1.95, 1.95]) for (const side of [-1, 1]) {
      mesh(new T.CylinderGeometry(0.24, 0.24, 0.14, 12), dark, axle, 0.41, side * 0.72, car).rotation.x = Math.PI / 2;
    }
    if (i === 0) {
      box(0, 1.16, 0, 5.1, 1.08, 1.8, "#b07a62", car);
      box(1.3, 1.95, 0, 1.89, 1.25, 1.88, white, car);
      box(1.31, 2.1, 0.95, 1.23, 0.39, 0.044, "#263e45", car);
      box(-1.2, 1.75, 0, 2, 0.08, 1.6, dark, car);
    }
    if (i === 3) for (const side of [-1, 1]) identifier(rec.wagon, 0.82, 0, 0.54, side * 0.99, car, side < 0);
    if (i === 4 || i === 5) {
      const load = group(car);
      load.position.y = 1.38;
      container(i === 4 ? "#788c9b" : "#a4ab8d", load);
    }
    return { car, x };
  });

  // Rail transfer gantry over the lane and track 1.
  const liftX = 9.2;
  const gantryColor = "#d39a45";
  for (const z of [-3.45, 8.85]) for (const x of [liftX - 3.18, liftX + 3.18]) {
    box(x, 2.61, z, 0.32, 5.24, 0.36, gantryColor);
    box(x, 0.21, z, 0.58, 0.42, 0.54, dark);
  }
  for (const x of [liftX - 0.8, liftX + 0.8]) box(x, 5.26, 2.7, 0.24, 0.26, 12.94, gantryColor);
  for (const z of [-3.45, 8.85]) box(liftX, 5.16, z, 6.55, 0.33, 0.4, gantryColor);
  box(liftX + 3.18, 4.2, 9.2, 0.9, 0.9, 0.7, white);
  const trolley = box(liftX, 4.99, 5.2, 1.85, 0.27, 0.65, dark);
  const spreader = group();
  box(0, 0, 0, 5.04, 0.14, 0.24, dark, spreader);
  for (const x of [-2.5, 2.5]) box(x, 0, 0, 0.16, 0.15, 1.95, amber, spreader);
  const lockMaterial = flat(amber);
  for (const x of [-2.5, 2.5]) for (const z of [-0.92, 0.92]) {
    const lock = box(x, -0.1, z, 0.13, 0.07, 0.13, amber, spreader, false);
    lock.material = lockMaterial;
  }
  const cables = [-0.52, 0.52].map((x) => box(liftX + x, 4.9, 5.2, 0.034, 1, 0.034, dark, scene, false));
  const bayTile = floorPlane(6, 12, cyan, 0.14, liftX, 2.7, 0.1);

  // Warehouse with dock doors and solar roof.
  box(25, 2.66, -15.67, 18.1, 5.26, 7.68, white);
  box(25, 5.35, -15.67, 18.45, 0.28, 7.96, steel);
  const dockX = 23.05;
  const doors = [];
  for (const x of [19.1, dockX, 27, 30.95]) {
    const door = box(x, 1.42, -11.8, 2.48, 2.65, 0.15, "#5d7470");
    if (x === dockX) doors.push(door);
    box(x, 2.85, -11.69, 2.64, 0.22, 0.44, steel);
    for (const side of [-1, 1]) box(x + side * 1.36, 0.36, -11.55, 0.16, 0.61, 0.16, amber);
  }
  box(dockX, 1.42, -11.95, 2.3, 2.5, 0.05, "#3c4c49", scene, false);
  for (let col = 0; col < 6; col++) for (let row = 0; row < 2; row++) {
    const panel = box(18.77 + col * 2.48, 5.59, -17.4 + row * 2.35, 1.96, 0.075, 1.8, "#3b5f6c");
    panel.rotation.x = -0.1;
  }
  const dockLamp = new T.Mesh(new T.SphereGeometry(0.1, 12, 8), flat(amber));
  dockLamp.position.set(dockX + 1.05, 2.9, -11.5);
  scene.add(dockLamp);
  identifier(rec.warehouse, 0.88, dockX, 3.25, -11.45);
  const dockPad = floorPlane(2.6, 3.4, cyan, 0.16, dockX, -9.8);

  // Light masts along the lane.
  for (const x of [-31, -21, -1, 16, 28, 37]) {
    box(x, 2.62, 8.62, 0.105, 5.19, 0.11, steel);
    box(x, 5.16, 8.36, 0.15, 0.105, 0.67, dark);
    mesh(unitBox, "#fff6d6", x, 5.1, 8.17, scene, false).scale.set(0.1, 0.03, 0.42);
  }

  // Forklift and pallet for the warehouse move.
  const forklift = group();
  const forks = group(forklift);
  box(0, 0.52, 0, 0.91, 0.78, 1.44, gantryColor, forklift);
  box(0, 1.49, 0.17, 0.98, 0.12, 0.94, dark, forklift);
  for (const side of [-1, 1]) {
    box(side * 0.36, 0.92, -0.55, 0.105, 1.48, 0.11, dark, forklift);
    box(side * 0.24, 0, -0.97, 0.10, 0.066, 0.76, dark, forks);
    for (const z of [-0.46, 0.45]) mesh(new T.CylinderGeometry(0.22, 0.22, 0.15, 12), dark, side * 0.45, 0.24, z, forklift).rotation.z = Math.PI / 2;
  }
  const pallet = group();
  box(0, 0.054, 0, 0.84, 0.085, 0.63, "#948370", pallet);
  for (const x of [-0.205, 0.205]) box(x, 0.24, 0, 0.389, 0.29, 0.56, "#b5a78d", pallet);
  identifier(rec.pallet, 0.51, 0, 0.249, 0.287, pallet);

  // Waterfront: quay, moored vessel, inbound vessel and quay crane.
  const water = box(0, -0.065, 101, 520, 0.17, 157, "#6a9eab", scene, false);
  water.receiveShadow = false;
  box(1, 0.055, 20.72, 80, 0.32, 7.52, "#a5b3af");
  box(1, -0.01, 24.48, 79.8, 0.51, 0.22, dark);
  for (let i = 0; i < 18; i++) {
    const x = -35 + i * 4.15;
    box(x, 0.105, 24.61, 0.74, 0.42, 0.22, dark);
    box(x, 0.28, 23.92, 0.22, 0.22, 0.22, steel);
  }
  const ripples = [];
  const rippleMaterial = new T.LineBasicMaterial({ color: "#d4eaee", transparent: true, opacity: 0.45 });
  for (let i = 0; i < 28; i++) {
    const x = -86 + (i % 10) * 17.4;
    const z = 26 + Math.floor(i / 10) * 13 + (i % 3) * 2.6;
    const ripple = new T.Line(new T.BufferGeometry().setFromPoints([
      new T.Vector3(0, 0, 0), new T.Vector3(3.8, 0, 0.08), new T.Vector3(6.2, 0, 0),
    ]), rippleMaterial);
    scene.add(ripple);
    ripples.push({ ripple, x, z });
  }
  function vessel(length, width, color) {
    const ship = group();
    const shape = new T.Shape();
    shape.moveTo(-length * 0.5, -width * 0.32);
    shape.lineTo(-length * 0.42, -width * 0.5);
    shape.lineTo(length * 0.31, -width * 0.5);
    shape.quadraticCurveTo(length * 0.46, -width * 0.43, length * 0.5, 0);
    shape.quadraticCurveTo(length * 0.46, width * 0.43, length * 0.31, width * 0.5);
    shape.lineTo(-length * 0.42, width * 0.5);
    shape.lineTo(-length * 0.5, width * 0.32);
    shape.closePath();
    const hull = mesh(new T.ExtrudeGeometry(shape, { depth: 1.25, bevelEnabled: false, curveSegments: 7 }), color, 0, -0.29, 0, ship);
    hull.rotation.x = -Math.PI / 2;
    const deck = mesh(new T.ShapeGeometry(shape, 7), "#8fa5a3", 0, 0.968, 0, ship);
    deck.rotation.x = -Math.PI / 2;
    box(-length * 0.33, 1.79, 0, 4.35, 1.64, width * 0.69, white, ship);
    box(-length * 0.33, 2.66, 0, 4.63, 0.18, width * 0.76, steel, ship);
    box(-length * 0.33, 2.12, width * 0.36, 3.8, 0.4, 0.035, "#263e45", ship);
    box(-length * 0.28, 3.13, -0.35, 0.65, 0.85, 0.68, dark, ship);
    return ship;
  }
  function vesselCargo(ship, x, z, color) {
    const stack = group(ship);
    stack.position.set(x, 1.69, z);
    container(color, stack);
  }
  const berthX = 19, berthZ = 29.35;
  const moored = vessel(33, 7.95, "#2f5f70");
  moored.position.set(13, 0, berthZ);
  for (const x of [-4.95, 0.6, 6.15, 11.7]) for (const z of [-2.25, 0, 2.25]) {
    if (x === 6.15 && z === 0) continue;
    vesselCargo(moored, x, z, ["#7e9d99", "#998575", "#788c9b"][Math.abs(Math.round(x + z)) % 3]);
  }
  const inbound = vessel(23, 5.2, "#4f7580");
  for (const x of [-1.7, 4]) vesselCargo(inbound, x, 0, "#a4ab8d");
  const dockCargo = group();
  container("#69a292", dockCargo);
  for (const side of [-1, 1]) identifier(rec.quayContainer, 1.61, 0, 0.21, side * 1.039, dockCargo, side < 0);
  const quayPad = floorPlane(6, 2.7, cyan, 0.18, berthX, 22.1, 0.23);
  const quayColor = "#4f8a9a";
  for (const x of [berthX - 2.95, berthX + 2.95]) {
    for (const z of [20.25, 23.73]) {
      box(x, 3.73, z, 0.26, 6.95, 0.29, quayColor);
      box(x, 0.42, z, 0.55, 0.37, 0.49, dark);
    }
    box(x, 7.15, 25.25, 0.23, 0.34, 12.85, quayColor);
  }
  box(berthX, 7.29, 19.7, 6.43, 0.27, 0.31, quayColor);
  box(berthX, 7.29, 31.51, 6.43, 0.27, 0.31, quayColor);
  box(berthX + 2.57, 6.64, 23.7, 0.92, 0.83, 0.83, white);
  const dockTrolley = box(berthX, 6.94, berthZ, 1.9, 0.22, 0.66, dark);
  const dockSpreader = box(berthX, 5.9, berthZ, 5.09, 0.13, 1.72, amber);
  dockSpreader.material = new T.MeshStandardMaterial({ color: amber, roughness: 0.6 });
  const dockCables = [-0.67, 0.67].map((offset) => box(berthX + offset, 6.65, berthZ, 0.027, 1, 0.027, dark, scene, false));

  // Zone tiles under the gate and the scale.
  const gateTile = floorPlane(4, 6.4, cyan, 0.14, gateX + 0.2, 5.2);
  const deckTile = floorPlane(12.9, 3.2, cyan, 0.16, deckX, 5.2, 0.1);
  const route = new T.Mesh((() => {
    const geometry = new T.PlaneGeometry(1, 0.6);
    geometry.translate(0.5, 0, 0);
    return geometry;
  })(), flat(cyan, 0.7));
  route.rotation.x = -Math.PI / 2;
  route.position.set(deckX + 6.5, 0.11, 5.2);
  route.renderOrder = 3;
  scene.add(route);
  const routeLength = liftX - (deckX + 6.5);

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
  // Bay tags while the route is shown: free bays in mint, the overstaying one in amber.
  const bayTags = holdingBays.map((_, i) => {
    const tag = label();
    tag.position.set(bayXs[i], 0.4, bayZ);
    return tag;
  });
  const trackTag = label();
  trackTag.position.set(-2, 0.4, wagonZ);

  // Record pins: one per logged event, shown over the park at the end.
  const dwellIndex = holdingBays.findIndex(({ dwell }) => dwell);
  const records = [
    { x: gateX, z: 5.2, h: 3.4, text: `01 GATE IN ${rec.container}`, color: mint },
    { x: deckX, z: 5.2, h: 10.5, text: `02 WEIGHED ${rec.grossKg.toLocaleString("en-US")} KG`, color: mint },
    { x: bayXs[dwellIndex], z: bayZ, h: 5.4, text: `03 ${rec.holdingBay} DWELL FLAGGED`, color: amber },
    { x: liftX, z: wagonZ, h: 12, text: `04 LOADED ${rec.wagon}`, color: mint },
    { x: dockX, z: -10.6, h: 7.4, text: `05 RECEIVED ${rec.pallet}`, color: mint },
    { x: berthX, z: 22.1, h: 9.2, text: `06 SET DOWN ${rec.quay}`, color: mint },
  ];
  const pins = records.map(({ x, z, h, text, color }) => {
    const pin = group();
    pin.position.set(x, 0, z);
    const stem = box(0, h / 2, 0, 0.08, h, 0.08, color, pin, false);
    stem.material = flat(color);
    const head = new T.Mesh(new T.SphereGeometry(0.3, 16, 12), flat(color));
    head.position.y = h;
    pin.add(head);
    const base = new T.Mesh(new T.RingGeometry(0.5, 0.75, 32), new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
    base.rotation.x = -Math.PI / 2;
    base.position.y = 0.25;
    pin.add(base);
    const tag = label();
    tag.write(text, color, 0.026);
    tag.position.set(x, h + 0.4, z);
    pin.visible = false;
    return { pin, head, tag };
  });

  const shots = [
    [0, [-42, 7, 16], [-31, 1.4, 5.2]],
    [timing.readId, [-34, 4.4, 12.5], [-29, 1.4, 5.2]],
    [timing.gateOpen, [-30, 7, 16], [-24, 1, 5.2]],
    [4.8, [-7.5, 6.5, 15.5], [-11.5, 1.2, 4.6]],
    [timing.weighed, [-8.5, 5.8, 13.5], [-11, 1.4, 4.4]],
    [timing.route, [-6, 21, 31], [1, 0, 7.5]],
    [12.4, [-3, 19, 28], [3, 0, 6]],
    [timing.atBay, [18.5, 8.5, 13.5], [9.2, 2, 2]],
    [timing.cross, [17.5, 8, 9.5], [9.2, 1.8, 1]],
    [timing.seated, [20, 11, 13], [6, 1, -2.5]],
    [timing.dock, [29, 7.5, -2.5], [dockX, 1, -10.4]],
    [timing.received, [29.5, 6.5, -2], [dockX, 1, -10.8]],
    [timing.berth, [37, 15, 41], [17.5, 2.5, 25]],
    [timing.quaySet, [35, 14, 39], [18, 1.5, 23]],
    [timing.review, [46, 40, 52], [-2, 0, 4]],
    [timing.end, [52, 46, 58], [-2, 0, 4]],
  ];
  let narrow = false;
  const focus = new T.Vector3();
  const pulse = (time, speed = 6) => Math.sin(time * speed) ** 2;

  function draw(time) {
    // Truck: up to the gate, onto the scale, then to the rail bay, then away.
    const toScale = ease((time - timing.gateOpen - 0.3) / (timing.onScale - timing.gateOpen - 0.3));
    const toBay = ease((time - timing.weighed - 0.8) / (timing.atBay - timing.weighed - 1));
    const away = ease((time - timing.cross) / 4.5);
    const truckX = -42 + 12 * ease(time / timing.readId) + 17.2 * toScale + 22 * toBay + 32 * away;
    const onDeck = ease((truckX + 19.2) / 1.8) * (1 - ease((truckX + 7.05) / 1.7));
    truck.position.set(truckX, 0.045 + 0.03 * onDeck, 5.2);
    truckWheels.forEach((wheel) => { wheel.rotation.z = -(truckX + 42) / 0.355; });

    // Gate: beam while reading, barrier lifts after the match.
    beam.visible = time >= timing.readId - 0.4 && time < timing.gateOpen;
    beam.material.opacity = 0.05 + 0.07 * pulse(time, 8);
    const gateOpen = ease((time - timing.gateOpen) / 0.8) * (1 - ease((time - timing.onScale - 0.4) / 0.9));
    barrier.rotation.x = -Math.PI / 2 * gateOpen;
    gateLight.material.color.set(gateOpen >= 0.5 ? mint : alert);
    gateTile.visible = time >= 0.3 && time < timing.onScale - 1.2;
    gateTile.material.color.set(time >= timing.matched ? mint : cyan);

    // Weighbridge: reading settles, then holds while the truck is on the deck.
    const weighing = time >= timing.onScale && time < timing.weighed + 0.9;
    const settle = ease((time - timing.onScale) / (timing.weighed - timing.onScale - 0.2));
    const stable = time >= timing.weighed;
    const reading = !weighing ? 0 : stable ? rec.grossKg
      : Math.round((rec.grossKg * settle + Math.sin(time * 23) * 380 * (1 - settle)) / 20) * 20;
    writeBoard(Math.max(0, reading), stable && weighing);
    deckTile.visible = time >= timing.onScale - 1.2 && time < timing.route;
    deckTile.material.color.set(stable ? mint : cyan);
    deckTile.material.opacity = stable ? 0.24 : 0.12 + 0.12 * pulse(time);

    // Route and holding bays.
    const routing = time >= timing.route && time < timing.atBay;
    const dwellAlert = time >= timing.dwell && time < timing.atBay;
    route.visible = routing;
    route.scale.x = Math.max(0.001, routeLength * ease((time - timing.route - 0.2) / 1.3));
    route.material.opacity = 0.45 + 0.35 * pulse(time, 5);
    bayTiles.forEach((tile, i) => {
      const { busy, dwell } = holdingBays[i];
      tile.visible = routing && (!busy || (dwell && dwellAlert));
      tile.material.color.set(dwell ? amber : mint);
      tile.material.opacity = dwell ? 0.25 + 0.2 * pulse(time, 7) : 0.2;
    });
    bayTags.forEach((tag, i) => {
      const { bay, busy } = holdingBays[i];
      tag.visible = routing && time >= timing.route + 0.5 && !busy;
      if (tag.visible) tag.write(`${bay} FREE`, mint, 0.022);
    });

    // Rail transfer: lower, lock, lift, cross to the wagon, lower, release.
    const locked = time >= timing.locked;
    const lift = ease((time - timing.locked) / (timing.cross - timing.locked));
    const cross = ease((time - timing.cross) / (timing.lower - timing.cross));
    const lower = ease((time - timing.lower) / (timing.seated - timing.lower));
    const z = T.MathUtils.lerp(5.2, wagonZ, cross);
    const y = 1.415 + 2.3 * lift - 2.335 * lower;
    const railAdvance = 42 * ease((time - timing.depart) / 6);
    flatcars.forEach(({ car, x }) => { car.position.x = x - railAdvance; });
    cargo.position.set(locked ? liftX - railAdvance : truckX, locked ? y : y + 0.03 * onDeck, z);
    const spreaderY = !locked
      ? T.MathUtils.lerp(4.79, 2.215, ease((time - timing.atBay + 0.4) / (timing.locked - timing.atBay + 0.2)))
      : y + 0.8 + 2.57 * ease((time - timing.seated) / 1.3);
    trolley.position.z = z;
    spreader.position.set(liftX, spreaderY, z);
    lockMaterial.color.set(locked && time < timing.seated ? mint : amber);
    cables.forEach((cable) => {
      cable.position.set(cable.position.x, (4.96 + spreaderY) / 2, z);
      cable.scale.y = Math.max(0.022, 4.96 - spreaderY);
    });
    bayTile.visible = time >= timing.atBay - 1 && time < timing.seated;
    bayTile.material.opacity = 0.1 + 0.08 * pulse(time);
    trackGlow.visible = time >= timing.seated && time < timing.dock + 0.5;
    trackGlow.material.opacity = 0.18 + 0.12 * pulse(time, 4);
    trackTag.visible = trackGlow.visible;
    trackTag.write(time >= timing.depart ? "TRACK 1 · RAKE DEPARTING" : "TRACK 1 · OCCUPIED", time >= timing.depart ? cyan : mint, 0.026);

    // Warehouse: door rolls up, forklift brings the pallet, lamp turns green.
    const doorOpen = ease((time - timing.dock + 0.8) / 1.2) * (1 - ease((time - timing.berth) / 1));
    doors.forEach((door) => {
      door.scale.y = Math.max(0.05, 2.65 * (1 - 0.9 * doorOpen));
      door.position.y = 2.75 - door.scale.y / 2;
    });
    const setDownStart = timing.received - 0.55;
    const approach = ease((time - timing.dock) / (setDownStart - timing.dock));
    const back = ease((time - timing.received) / 1.3);
    const forkliftZ = -8.2 - 1.75 * approach + 1.64 * back;
    forklift.position.set(dockX, 0.05, forkliftZ);
    const setDown = ease((time - setDownStart) / 0.55);
    forks.position.y = T.MathUtils.lerp(0.207, 0.033, setDown);
    pallet.position.set(dockX, T.MathUtils.lerp(0.27, 0.05, setDown), time < timing.received ? forkliftZ - 1.01 : -10.95);
    dockLamp.material.color.set(time >= timing.received ? mint : amber);
    dockPad.visible = time >= timing.dock && time < timing.berth;
    dockPad.material.color.set(time >= timing.received ? mint : cyan);

    // Berth: quay crane takes a separate container from the vessel to the quay.
    inbound.position.set(-63 + 16 * ease(time / timing.end), 0.005 * Math.sin(time), 49.3);
    ripples.forEach(({ ripple, x, z: rz }, index) => {
      ripple.position.set(x + Math.sin(time * 0.22 + index) * 0.6, 0.03, rz);
    });
    const engage = ease((time - timing.berth) / (timing.quayLift - timing.berth));
    const portLift = ease((time - timing.quayLift) / 0.8);
    const portCross = ease((time - timing.quayLift - 0.8) / 0.9);
    const portLower = ease((time - timing.quayLift - 1.7) / (timing.quaySet - timing.quayLift - 1.7));
    const dockZ = T.MathUtils.lerp(berthZ, 22.1, portCross);
    const dockY = 1.683 + 2.6 * portLift - 3.353 * portLower;
    dockCargo.position.set(berthX, dockY, dockZ);
    const release = ease((time - timing.quaySet) / 0.7);
    const grab = time < timing.quayLift ? T.MathUtils.lerp(5.9, 2.46, engage) : dockY + 0.78 + release * 3.44;
    dockTrolley.position.z = dockZ;
    dockSpreader.position.set(berthX, grab, dockZ);
    dockSpreader.material.color.set(time >= timing.quayLift && time < timing.quaySet ? mint : amber);
    dockCables.forEach((cable) => {
      cable.position.y = (6.85 + grab) / 2;
      cable.position.z = dockZ;
      cable.scale.y = Math.max(0.025, 6.85 - grab);
    });
    quayPad.visible = time >= timing.berth && time < timing.review;
    quayPad.material.color.set(time >= timing.quaySet ? mint : cyan);
    quayPad.material.opacity = time >= timing.quaySet ? 0.3 : 0.12 + 0.12 * pulse(time);

    // Follow labels for the object in focus.
    trackers.forEach((item) => item.hide());
    const boxSize = size.set(5.6, 1.75, 2.3);
    if (time >= 0.3 && time < timing.onScale - 1.2) {
      const matched = time >= timing.matched;
      const text = time < timing.readId ? "TRAILER ARRIVING" : matched ? `${rec.container} · ${rec.truck} OK` : `READING ${rec.container}`;
      trackers[0].show(cargo.position, boxSize, text, matched ? mint : cyan);
      const open = time >= timing.gateOpen;
      trackers[1].show(at.set(gateX + 0.92, 1.06, 5.1), size.set(0.6, 0.6, 4.8), open ? "GATE OPEN" : "GATE HOLD", open ? mint : amber, 0.024);
    } else if (time < timing.route) {
      at.set(truckX + 0.7, 1.1, 5.2);
      const onScale = time >= timing.onScale;
      const text = stable ? `${rec.grossKg.toLocaleString("en-US")} KG · STABLE` : onScale ? "AXLES 4/4 ON DECK" : "ON APPROACH";
      trackers[0].show(at, size.set(7.6, 2.1, 2.4), text, stable ? mint : cyan, 0.028);
    } else if (time < timing.atBay) {
      trackers[0].show(cargo.position, boxSize, `${rec.container} → ${rec.railBay}`, cyan, 0.028);
      if (dwellAlert) trackers[1].show(at.set(bayXs[dwellIndex], 1.3, bayZ + 0.3), size.set(2.4, 2.4, 7.6), `${rec.holdingBay} · WAITING 46 MIN`, amber, 0.028);
    } else if (time < timing.seated + 0.6) {
      const seated = time >= timing.seated;
      const text = seated ? `ON ${rec.wagon}` : time >= timing.cross ? `→ ${rec.wagon}` : locked ? "LOCKED 4/4 · LIFTING" : "SPREADER LOWERING";
      trackers[0].show(cargo.position, boxSize, text, seated || locked ? mint : cyan, 0.028);
    } else if (time >= timing.dock && time < timing.berth) {
      at.copy(pallet.position).y += 0.3;
      const received = time >= timing.received;
      trackers[0].show(at, size.set(1, 0.7, 0.85), received ? `RECEIVED ${rec.warehouse}` : `${rec.pallet} → ${rec.warehouse}`, received ? mint : cyan, 0.026);
    } else if (time >= timing.berth && time < timing.review) {
      const set = time >= timing.quaySet;
      const text = set ? `SET DOWN ${rec.quay}` : time >= timing.quayLift ? `${rec.quayContainer} · LIFTING` : "SPREADER ENGAGING";
      trackers[0].show(dockCargo.position, boxSize, text, set ? mint : cyan, 0.028);
    }

    pins.forEach(({ pin, head, tag }, i) => {
      const start = timing.review + 0.5 + i * 0.45;
      pin.visible = tag.visible = time >= start;
      pin.scale.set(1, Math.max(0.01, ease((time - start) / 0.5)), 1);
      head.scale.setScalar(1 + 0.1 * Math.sin(time * 4 + i));
    });

    const index = Math.min(shots.findLastIndex(([start]) => time >= start), shots.length - 2);
    const [start, eye, target] = shots[index];
    const [end, nextEye, nextTarget] = shots[index + 1];
    const blend = ease((time - start) / (end - start));
    const hop = start === timing.received || start === timing.seated ? 6 * Math.sin(Math.PI * blend) : 0;
    camera.position.set(...eye.map((value, i) => T.MathUtils.lerp(value, nextEye[i], blend) + (i === 1 ? hop : 0)));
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
      textures.forEach((item) => item.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
