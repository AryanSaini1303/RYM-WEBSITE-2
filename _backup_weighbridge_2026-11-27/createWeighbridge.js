import * as T from "three";
import { exitAuthorised, load, timing } from "./weighbridgeStory";

const mint = "#72d8ae";
const ease = (value) => {
  const t = T.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

export function createWeighbridge(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new T.Scene();
  scene.background = new T.Color("#dbe8e6");
  scene.fog = new T.Fog("#dbe8e6", 48, 100);
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 140);
  const sun = new T.DirectionalLight("#fff4de", 2.6);
  sun.position.set(-10, 23, 14);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.035;
  scene.add(sun, new T.HemisphereLight("#f4fcff", "#8b9990", 2));

  const materials = new Map();
  const concrete = "#e4e9e3", steel = "#79908b", tar = "#95a7a3", dark = "#334843";
  function mesh(geometry, color, x, y, z, parent = scene) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: 0.85 }));
    const item = new T.Mesh(geometry, materials.get(color));
    item.position.set(x, y, z);
    item.castShadow = true;
    item.receiveShadow = true;
    parent.add(item);
    return item;
  }
  const unitBox = new T.BoxGeometry(1, 1, 1);
  const box = (x, y, z, w, h, d, color, parent) => {
    const item = mesh(unitBox, color, x, y, z, parent);
    item.scale.set(w, h, d);
    return item;
  };
  function group(x, y, z) {
    const item = new T.Group();
    item.position.set(x, y, z);
    scene.add(item);
    return item;
  }

  box(0, -0.32, 0, 94, 0.58, 60, "#bacac1");
  box(0, 0, 0, 61, 0.12, 7, tar);
  box(0, 0.008, 0, 10.6, 0.112, 3.38, dark);
  box(0, 0.068, 0, 10.4, 0.04, 3.25, steel);
  for (let i = 0; i < 23; i++) box(-5.05 + i * 0.46, 0.09, 0, 0.018, 0.004, 3.05, "#667d77");
  for (const edge of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const bar = box(edge * (6.65 + i * 0.25), 0.067, -2.08, 0.16, 0.012, 0.4, concrete);
      bar.rotation.y = 0.55;
    }
  }
  for (const side of [-1, 1]) {
    box(0, 0.1, side * 1.61, 10.4, 0.025, 0.065, mint);
    box(0, 0.073, side * 2.38, 34, 0.018, 0.07, concrete);
    for (const x of [-4, -1.3, 1.3, 4]) box(x, 0.28, side * 1.81, 0.12, 0.42, 0.12, concrete);
  }
  for (const [x, z, size] of [[-27, -19, 13], [-10, -23, 17], [14, -26, 19], [32, -22, 14]]) {
    const hill = mesh(new T.SphereGeometry(1, 24, 12), "#afc2b7", x, -1.8, z);
    hill.scale.set(size, 5, size * 0.62);
    hill.castShadow = false;
  }
  box(1.1, 1.17, -4.8, 4.8, 2.34, 2.7, concrete);
  box(1.1, 2.44, -4.8, 5.05, 0.22, 2.96, steel);
  box(1.1, 1.58, -3.43, 3.4, 0.68, 0.055, dark);
  for (const x of [-0.57, 0.55, 1.66, 2.79]) box(x, 1.58, -3.39, 0.05, 0.7, 0.07, steel);
  box(1.1, 1.1, -3.34, 3.62, 0.12, 0.26, concrete);
  for (let i = 0; i < 19; i++) {
    box(-10 + i * 1.18, 0.67, -6.55, 0.07, 1.28, 0.09, steel);
  }
  for (const y of [0.32, 0.85, 1.24]) box(0.62, y, -6.55, 21.24, 0.036, 0.04, steel);
  for (const x of [-8.1, 1, 8.3]) {
    box(x, 0.74, 2.84, 0.1, 1.48, 0.1, steel);
    box(x, 1.46, 2.8, 0.25, 0.18, 0.3, concrete);
    box(x, 1.46, 2.63, 0.17, 0.13, 0.05, dark);
  }
  box(6.65, 1.25, 2.83, 0.095, 2.5, 0.095, steel);
  box(6.65, 2.43, 2.83, 0.24, 0.59, 0.24, dark);
  const signal = mesh(new T.SphereGeometry(0.084, 12, 8), mint, 6.65, 2.36, 2.965);
  signal.material = new T.MeshStandardMaterial({ color: mint, emissive: mint, emissiveIntensity: 0 });
  const stopSignal = mesh(new T.SphereGeometry(0.084, 12, 8), "#d05c41", 6.65, 2.55, 2.965);
  stopSignal.material = new T.MeshStandardMaterial({ color: "#d05c41", emissive: "#d05c41", emissiveIntensity: 1.4 });
  // Rear-mounted scanner leaves the deck and approach visible from the replay camera.
  const scanStop = -8.5;
  const bedCenter = -0.85;
  const sensorX = scanStop + bedCenter;
  box(sensorX, 1.99, -2.77, 0.22, 3.98, 0.25, dark);
  box(sensorX, 3.94, -1.38, 0.2, 0.2, 2.98, steel);
  box(sensorX, 3.76, 0, 0.57, 0.24, 0.38, dark);
  box(sensorX, 3.625, 0, 0.37, 0.06, 0.16, mint);
  box(sensorX, 0.12, -2.77, 0.45, 0.24, 0.47, concrete);
  for (const z of [-1.45, 1.45]) {
    box(scanStop - 0.2, 0.067, z, 5.9, 0.013, 0.07, "#e8bc68");
    box(scanStop + 2.82, 0.067, z * 0.78, 0.11, 0.013, 0.45, "#e8bc68");
  }
  box(8.3, 0.56, -2.29, 0.32, 1.12, 0.35, dark);
  const barrier = group(8.3, 1.05, -2.29);
  box(0, 0, 2.29, 0.12, 0.1, 4.58, concrete, barrier);
  for (let i = 0; i < 8; i++) box(0.065, 0, 0.43 + i * 0.53, 0.018, 0.1, 0.16, "#a95c44", barrier);

  const truck = group(0, 0, 0);
  box(0, 0.48, 0, 4.8, 0.24, 1.65, dark, truck);
  box(1.66, 0.99, 0, 1.65, 1.38, 1.75, concrete, truck);
  box(2.5, 1.32, 0, 0.05, 0.44, 1.43, dark, truck);
  box(-0.83, 0.67, 0, 3.18, 0.28, 1.86, dark, truck);
  for (const x of [-2.38, 0.72]) box(x, 1.18, 0, 0.08, 0.86, 1.86, steel, truck);
  for (const side of [-1, 1]) {
    const z = side * 0.944;
    box(-0.83, 1.18, side * 0.9, 3.18, 0.86, 0.075, steel, truck);
    box(1.61, 1.33, side * 0.88, 1.1, 0.39, 0.034, "#455b60", truck);
    box(1.43, 0.87, side * 0.885, 0.82, 0.58, 0.034, "#c8d3cf", truck);
    box(1.14, 1.04, side * 0.913, 0.16, 0.036, 0.03, dark, truck);
    box(2.12, 1.32, side * 1.015, 0.07, 0.07, 0.27, dark, truck);
    box(2.16, 1.35, side * 1.13, 0.14, 0.24, 0.09, dark, truck);
    box(1.44, 0.42, z, 0.85, 0.095, 0.24, steel, truck);
    for (const x of [-2.31, -1.73, -1.15, -0.57, 0.01, 0.59]) box(x, 1.04, z, 0.064, 0.94, 0.055, concrete, truck);
    box(-0.87, 1.61, z, 3.12, 0.085, 0.1, concrete, truck);
    box(2.51, 0.86, side * 0.65, 0.035, 0.19, 0.29, "#f6ead0", truck);
    box(-2.45, 0.78, side * 0.65, 0.045, 0.14, 0.27, "#97594e", truck);
  }
  for (let i = 0; i < 4; i++) box(2.507, 0.8 + i * 0.065, 0, 0.025, 0.025, 0.77, dark, truck);
  box(2.52, 0.52, 0, 0.155, 0.2, 1.79, steel, truck);
  box(-2.46, 0.53, 0, 0.15, 0.16, 1.83, dark, truck);
  const oreGeometry = new T.DodecahedronGeometry(1);
  const oreColors = ["#503e38", "#765044", "#654c46", "#51484a", "#985e48"];
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 8; column++) {
      const index = row * 8 + column;
      const x = -2.02 + column * 0.34 + Math.sin(index * 2) * 0.045;
      const z = -0.53 + row * 0.35 + Math.cos(index * 3) * 0.045;
      // Bound the rotated stone by its largest radius and leave clearance at each inner wall.
      const wallClearance = Math.min(x + 2.34, 0.68 - x, 0.8625 - Math.abs(z));
      const size = Math.min(0.24 + (index * 7 % 11) * 0.013, (wallClearance - 0.02) / 1.45);
      const pileHeight = 1.42 - 0.21 * (Math.abs(z) / 0.58) ** 2;
      const stone = mesh(oreGeometry, oreColors[index % oreColors.length], x, pileHeight, z, truck);
      stone.scale.set(size * 1.3, size * 1.45, size);
      stone.rotation.set(index * 0.6, index * 1.1, index * 0.26);
    }
  }
  const axlePositions = [-1.67, 1.45];
  const wheels = [];
  for (const x of axlePositions) for (const side of [-1, 1]) {
    const wheel = new T.Group();
    wheel.position.set(x, 0.39, side * 0.87);
    truck.add(wheel);
    const tire = mesh(new T.CylinderGeometry(0.39, 0.39, 0.22, 24), "#293432", 0, 0, 0, wheel);
    tire.rotation.x = Math.PI / 2;
    const rim = mesh(new T.CylinderGeometry(0.19, 0.19, 0.022, 20), steel, 0, 0, side * 0.114, wheel);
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
  ink.fillText(load.plate, 90, 35);
  const texture = new T.CanvasTexture(plateCanvas);
  texture.colorSpace = T.SRGBColorSpace;
  const plate = new T.Mesh(new T.PlaneGeometry(0.68, 0.18), new T.MeshBasicMaterial({ map: texture }));
  plate.rotation.y = Math.PI / 2;
  plate.position.set(2.535, 0.65, 0);
  truck.add(plate);

  const mark = new T.LineSegments(new T.EdgesGeometry(unitBox), new T.LineBasicMaterial({ color: mint, toneMapped: false }));
  const axles = axlePositions.map(() => new T.LineSegments(mark.geometry, mark.material.clone()));
  scene.add(mark, ...axles);
  const beamGeometry = new T.BufferGeometry();
  const beamPositions = new T.Float32BufferAttribute(new Float32Array(9), 3);
  beamGeometry.setAttribute("position", beamPositions);
  const beam = new T.Mesh(beamGeometry, new T.MeshBasicMaterial({ color: "#79e7ff", transparent: true, opacity: 0.26, side: T.DoubleSide, depthWrite: false, toneMapped: false }));
  beam.frustumCulled = false;
  scene.add(beam);
  const loadOutline = new T.LineSegments(mark.geometry, new T.LineBasicMaterial({ color: "#79e7ff", toneMapped: false }));
  loadOutline.position.set(bedCenter, 1.57, 0);
  loadOutline.scale.set(3.04, 0.48, 1.65);
  truck.add(loadOutline);

  const shots = [
    { time: 0, eye: [-5.7, 5.8, 9.9], focus: [-10.9, 1, 0] },
    { time: timing.plate, eye: [-3.8, 2.9, 4.7], focus: [-7.6, 1.02, 0] },
    { time: timing.scan, eye: [scanStop - 1.2, 6.2, 4.25], focus: [scanStop - 0.62, 1.78, 0] },
    { time: timing.mineral, eye: [scanStop - 1.35, 6.05, 3.95], focus: [scanStop - 0.45, 1.79, 0] },
    { time: timing.departScanner, eye: [scanStop - 0.4, 6, 9.5], focus: [scanStop + 1.9, 0.9, 0] },
    { time: timing.axleCheck, eye: [-3.25, 4.7, 9.6], focus: [-4.35, 0.82, 0] },
    { time: timing.stopped, eye: [1.2, 5.5, 9.2], focus: [0, 0.75, 0] },
    { time: timing.weight, eye: [0.3, 6.6, 8.6], focus: [0, 0.85, 0] },
    { time: timing.permit, eye: [4.5, 6.2, 9.3], focus: [1.8, 0.85, 0] },
    { time: timing.exit, eye: [9.2, 6.1, 10.2], focus: [3.4, 0.9, 0] },
    { time: timing.audit, eye: [15.8, 9.2, 13.3], focus: [6.5, 0.86, 0] },
    { time: timing.end, eye: [22, 14, 21], focus: [8.5, 0.85, 0] },
  ];
  function draw(time) {
    const approach = (13 + scanStop) * ease(time / timing.scan);
    const toDeck = -scanStop * ease((time - timing.departScanner) / (timing.stopped - timing.departScanner));
    const exitStart = timing.exit + 0.8;
    const canExit = exitAuthorised && time >= timing.exit;
    const exit = canExit ? 15 * ease((time - exitStart) / (timing.end - exitStart)) : 0;
    const x = -13 + approach + toDeck + exit;
    const deckRise = (axle) => 0.028 * ease((5.3 - Math.abs(x + axle)) / 0.2);
    const [rearRise, frontRise] = axlePositions.map(deckRise);
    truck.position.set(x, 0.06 + (rearRise + frontRise) / 2, 0);
    truck.rotation.z = Math.atan2(frontRise - rearRise, axlePositions[1] - axlePositions[0]);
    wheels.forEach((wheel) => { wheel.rotation.z = -(approach + toDeck + exit) / 0.39; });
    signal.material.emissiveIntensity = canExit ? 1.4 : 0;
    stopSignal.material.emissiveIntensity = canExit ? 0 : 1.4;
    barrier.rotation.x = canExit ? -Math.PI / 2 * ease((time - timing.exit) / (exitStart - timing.exit)) : 0;
    mark.visible = time >= timing.plate && time < timing.scan;
    mark.position.set(x + 2.56, truck.position.y + 0.65, 0);
    mark.scale.set(0.07, 0.23, 0.78);
    axles.forEach((axle, i) => {
      const axleX = x + axlePositions[i];
      axle.visible = time >= timing.axleCheck && time < timing.weight;
      axle.position.set(axleX, 0.48, 0);
      axle.scale.set(0.85, 0.85, 2.15);
      axle.material.color.set(Math.abs(axleX) + 0.39 <= 5.2 ? mint : "#ffa95a");
    });
    beam.visible = time >= timing.scan && time < timing.mineral;
    loadOutline.visible = time >= timing.scan && time < timing.departScanner;
    loadOutline.material.color.set(time < timing.mineral ? "#79e7ff" : mint);
    if (beam.visible) {
      const sweep = ease((time - timing.scan) / (timing.mineral - timing.scan));
      const sweepX = scanStop + T.MathUtils.lerp(-2.34, 0.66, sweep);
      beamPositions.setXYZ(0, sensorX, 3.59, 0);
      beamPositions.setXYZ(1, sweepX, 1.61, -0.84);
      beamPositions.setXYZ(2, sweepX, 1.61, 0.84);
      beamPositions.needsUpdate = true;
    }

    const step = Math.min(shots.findLastIndex((shot) => time >= shot.time), shots.length - 2);
    const from = shots[step], to = shots[step + 1];
    const blend = ease((time - from.time) / (to.time - from.time));
    const eye = from.eye.map((value, i) => T.MathUtils.lerp(value, to.eye[i], blend));
    const focus = from.focus.map((value, i) => T.MathUtils.lerp(value, to.focus[i], blend));
    camera.position.set(...eye);
    camera.lookAt(...focus);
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
        if (item.material) resources.add(item.material);
      });
      resources.forEach((resource) => resource.dispose());
      texture.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
