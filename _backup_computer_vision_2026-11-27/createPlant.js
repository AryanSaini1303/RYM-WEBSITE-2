import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { inspection, stageAt, zoneAt, zones } from "./demoStory";

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const mix = (a, b, n) => a + (b - a) * n;

export function createPlant(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.07;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  scene.background = new T.Color("#dbe4e5");
  scene.fog = new T.FogExp2("#dbe4e5", 0.009);
  const camera = new T.PerspectiveCamera(37, 1, 0.1, 220);
  scene.add(new T.HemisphereLight("#f5fbff", "#9eaaa5", 2.05));
  const sun = new T.DirectionalLight("#fff7e9", 2.3);
  sun.position.set(-19, 33, 14);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.045;
  scene.add(sun);

  const palette = {};
  const material = (color) => palette[color] ??= new T.MeshStandardMaterial({ color, roughness: 0.88 });
  const mesh = (geometry, color, x, y, z, parent = scene, shadows = true) => {
    const item = new T.Mesh(geometry, material(color));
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
  const group = (x, y, z) => {
    const item = new T.Group();
    item.position.set(x, y, z);
    scene.add(item);
    return item;
  };
  const white = "#edece5", steel = "#a4afb0", dark = "#49585c", road = "#9ea9a9", mint = "#65d9b0";
  box(0, -0.66, 0, 180, 0.3, 150, "#aabec1", scene, false);
  box(-3, -0.34, 3, 37, 0.65, 38, "#c7cfca");
  box(-2, 0.025, 6, 34, 0.07, 24, road, scene, false);
  box(2, 0.025, 19, 6, 0.08, 4, road, scene, false);

  for (const [x, z, w, h, d] of [[-31,-22,19,8,15],[-53,-29,22,11,17],[40,-30,22,9,14],[63,-37,27,11,17],[28,-52,17,8,13]]) {
    const hill = mesh(new T.SphereGeometry(1, 28, 14), "#bac6c2", x, -2, z, scene, false);
    hill.scale.set(w, h, d);
    const points = [];
    for (const latitude of [0.27, 0.47, 0.66]) {
      for (let i = 0; i < 65; i++) {
        const angle = i / 65 * Math.PI * 2;
        points.push(new T.Vector3(x + Math.cos(angle) * w * Math.cos(latitude), h * Math.sin(latitude) - 1.97, z + Math.sin(angle) * d * Math.cos(latitude)));
      }
    }
    scene.add(new T.Points(new T.BufferGeometry().setFromPoints(points), new T.PointsMaterial({ color: "#909f9d", size: 0.16 })));
  }

  const roof = group(0, 0, 0);
  box(-2, 0.16, -5, 25, 0.3, 12, white);
  for (const x of [-14.4, 10.4]) box(x, 2.15, -5, 0.22, 4, 12, white, roof);
  box(-2, 2.15, -10.9, 25, 4, 0.22, white, roof);
  box(-2, 2.15, 0.92, 25, 4, 0.22, white, roof);
  for (let i = 0; i < 5; i++) {
    const profile = new T.Shape();
    profile.moveTo(0, 0); profile.lineTo(5, 0); profile.lineTo(5, 1.55); profile.closePath();
    mesh(new T.ExtrudeGeometry(profile, { depth: 12, bevelEnabled: false }), white, -14.5 + i * 5, 4.15, -11, roof);
    box(-9.5 + i * 5 - 0.05, 5.03, -5, 0.12, 0.72, 11.7, steel, roof);
  }
  for (let i = 0; i < 6; i++) {
    const x = -12.2 + i * 1.86;
    box(x, 1.05, 1.06, 1.48, 2, 0.17, dark);
    for (let j = 0; j < 5; j++) box(x, 0.37 + j * 0.34, 1.16, 1.29, 0.035, 0.035, steel);
    box(x, 0.1, 2.55, 1.65, 0.13, 2.8, white);
  }

  for (let i = 0; i < 9; i++) box(3.35, 0.077, 2.7 + i * 1.9, 0.085, 0.017, 0.86, white, scene, false);
  for (let i = 0; i < 7; i++) box(8, 0.08, 5.1 + i * 0.53, 2.7, 0.02, 0.23, white, scene, false);
  for (let i = 0; i < 7; i++) box(9.14, 0.1, 5.1 + i * 0.53, 0.055, 0.02, 0.26, dark, scene, false);
  for (const x of [6.25, 9.75]) {
    box(x, 0.65, 7, 0.085, 0.085, 5.2, steel);
    for (const z of [4.4, 6.6, 9.6]) box(x, 0.4, z, 0.15, 0.8, 0.15, dark);
  }
  box(5.1, 1.1, 15, 1.7, 2.2, 2.3, white);
  box(5.1, 1.62, 16.16, 1.26, 0.62, 0.045, dark);
  const barrier = group(-0.4, 0.96, 15);
  box(-0.4, 0.52, 15, 0.33, 1.04, 0.35, steel);
  box(1.86, 0, 0, 3.72, 0.1, 0.11, white, barrier);
  for (let i = 0; i < 6; i++) box(0.5 + i * 0.54, 0.004, 0.061, 0.13, 0.102, 0.02, dark, barrier);

  const amber = "#f9ad50", belt = "#34464b", guard = "#41645f";
  box(-2, 0.74, -4, 20, 0.31, 1.25, dark);
  box(-2, 0.888, -4, 20, 0.045, 1.16, belt);
  box(-2, 0.89, -4.64, 20.1, 0.13, 0.08, steel);
  box(-3.65, 0.89, -3.36, 16.65, 0.13, 0.08, steel);
  box(7.04, 0.89, -3.36, 2.02, 0.13, 0.08, steel);
  for (const z of [-4.64, -3.36]) {
    for (const x of [-10, -6, -2, 2, 6]) {
      box(x, 0.49, z, 0.12, 0.47, 0.13, dark);
      box(x, 0.33, z, 0.26, 0.04, 0.24, steel);
    }
  }
  for (const x of [-8, -4]) {
    for (const z of [-5.05, -2.95]) box(x, 1.43, z, 0.36, 2.85, 0.36, steel);
    box(x, 2.92, -4, 0.9, 0.37, 2.47, steel);
  }
  // A rear-mounted cantilever keeps the camera's sightline to the part clear.
  box(1, 1.53, -5.03, 0.24, 2.46, 0.31, guard);
  box(1, 2.73, -4.53, 0.28, 0.24, 1.32, guard);
  box(1, 2.52, -4, 0.86, 0.29, 0.55, dark);
  mesh(new T.CylinderGeometry(0.13, 0.17, 0.12, 20), "#253e47", 1, 2.32, -4);
  for (const x of [0.69, 1.31]) box(x, 2.364, -4, 0.045, 0.024, 0.35, mint, scene, false);
  const scannerStatus = mesh(new T.SphereGeometry(0.065, 12, 8), mint, 1, 2.57, -3.714, scene, false);
  const statusMaterial = new T.MeshBasicMaterial({ color: mint, toneMapped: false });
  scannerStatus.material = statusMaterial;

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
  for (let i = 0; i < 4; i++) box(6.6, 0.24 + i * 0.23, -5.75, 1.2, 0.2, 0.95, steel);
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
  mesh(partGeometry, "#8ba9ad", 0, 0.009, 0, part);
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

  const cameraMounts = [[-1.15, 14], [-0.35, 6], [10.3, 7], [-13.6, 1.65], [1, -5.85], [7.7, -6.4]];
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
    box(0, 0, 0.37, 0.19, 0.16, 0.04, dark, housing);
    const ring = mesh(new T.TorusGeometry(0.38, 0.05, 8, 20), mint, 0, height, 0, p, false);
    return { p, ring };
  });
  const coverage = new T.Mesh(new T.CircleGeometry(2.6, 28), new T.MeshBasicMaterial({ color: mint, opacity: 0.23, transparent: true, depthWrite: false }));
  coverage.rotation.x = -Math.PI / 2;
  scene.add(coverage);

  const truck = group(0, 0, 0);
  const trailer = group(0, 0, 0);
  const forklift = group(0, 0, 0);
  const worker = group(0, 0, 0);
  const cabGlass = "#304747", bodywork = "#e6e8dc", tireColor = "#303b3b";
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
  for (const side of [-1, 1]) {
    rounded(side * 0.736, 1.13, -0.37, 0.025, 0.29, 0.54, 0.012, cabGlass, truck);
    box(side * 0.748, 0.85, -0.38, 0.019, 0.042, 0.13, dark, truck);
    box(side * 0.807, 1.11, -0.68, 0.18, 0.044, 0.049, dark, truck);
    rounded(side * 0.897, 1.16, -0.68, 0.105, 0.22, 0.089, 0.033, dark, truck);
    rounded(side * 0.567, 0.589, -0.911, 0.24, 0.14, 0.033, 0.015, "#f4e6bd", truck);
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
  const plateTexture = new T.CanvasTexture(plateCanvas);
  plateTexture.colorSpace = T.SRGBColorSpace;
  const plate = new T.Mesh(new T.PlaneGeometry(0.46, 0.16), new T.MeshBasicMaterial({ map: plateTexture }));
  plate.position.set(0, 0.418, -0.972);
  plate.rotation.y = Math.PI;
  truck.add(plate);
  rounded(0, 1.215, 0, 1.53, 1.0, 3.4, 0.04, bodywork, trailer);
  box(0, 0.65, 0, 1.46, 0.13, 3.4, dark, trailer);
  for (const side of [-1, 1]) {
    box(side * 0.771, 1.629, 0, 0.032, 0.055, 3.37, steel, trailer);
    box(side * 0.771, 0.779, 0, 0.032, 0.054, 3.37, steel, trailer);
    for (let rib = 0; rib < 16; rib++) box(side * 0.772, 1.2, -1.46 + rib * 0.195, 0.025, 0.769, 0.04, "#c5cfc3", trailer);
    box(side * 0.355, 1.214, 1.709, 0.052, 0.92, 0.022, steel, trailer);
    box(side * 0.55, 0.571, 1.724, 0.19, 0.109, 0.029, "#9f6056", trailer);
    box(side * 0.555, 0.466, -1.03, 0.12, 0.29, 0.13, steel, trailer);
  }
  box(0, 0.47, 1.669, 1.38, 0.144, 0.14, dark, trailer);
  rounded(0, 0.47, 0.126, 0.87, 0.63, 1.02, 0.09, steel, forklift);
  box(0, 0.77, 0.127, 0.37, 0.12, 0.31, cabGlass, forklift);
  box(0, 0.9, 0.273, 0.37, 0.27, 0.085, cabGlass, forklift);
  for (const x of [-0.396, 0.396]) {
    box(x, 1.024, -0.223, 0.058, 0.62, 0.07, dark, forklift);
    box(x, 1.054, 0.479, 0.058, 0.58, 0.07, dark, forklift);
  }
  rounded(0, 1.38, 0.13, 0.91, 0.096, 0.87, 0.023, dark, forklift);
  box(0, 0.59, -0.578, 0.66, 0.12, 0.07, steel, forklift);
  for (const x of [-0.36, 0.36]) {
    box(x, 0.95, -0.46, 0.11, 1.03, 0.11, dark, forklift);
    box(x, 0.17, -0.87, 0.14, 0.09, 0.7, dark, forklift);
  }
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
  box(0, 0.83, 0, 0.34, 0.57, 0.23, steel, worker);
  const limbs = [-1, 1].map((side) => {
    const leg = new T.Group();
    leg.position.set(side * 0.095, 0.59, 0);
    worker.add(leg);
    box(0, -0.24, 0, 0.12, 0.49, 0.15, dark, leg);
    box(0, -0.52, -0.045, 0.13, 0.12, 0.22, dark, leg);
    const arm = new T.Group();
    arm.position.set(side * 0.22, 1.01, 0);
    worker.add(arm);
    box(0, -0.16, 0, 0.08, 0.34, 0.09, steel, arm);
    return { leg, arm };
  });
  mesh(new T.SphereGeometry(0.106, 14, 10), dark, 0, 1.22, 0, worker);
  mesh(new T.SphereGeometry(0.145, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), white, 0, 1.27, 0, worker);
  box(0, 1.27, -0.07, 0.28, 0.035, 0.29, white, worker);

  const corners = [];
  for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) {
    corners.push(x * 0.58, y, z, x, y, z, x, y * 0.58, z, x, y, z, x, y, z * 0.58, x, y, z);
  }
  const brackets = new T.BufferGeometry();
  brackets.setAttribute("position", new T.Float32BufferAttribute(corners, 3));
  const marker = new T.LineSegments(brackets, new T.LineBasicMaterial({ color: mint, toneMapped: false }));
  const second = new T.LineSegments(brackets, marker.material.clone());
  scene.add(marker, second);
  const aim = new T.Vector3();
  const setCamera = (position, target) => {
    camera.position.set(...position);
    aim.set(...target);
    camera.lookAt(aim);
  };

  function draw(time) {
    const stage = stageAt(time);
    const crossingAlert = time >= 10.85;
    const activeZone = zoneAt(time);
    const [x,,z] = activeZone.point;
    roof.visible = time < inspection.start || time >= inspection.end - 0.5;
    coverage.position.set(x, 0.091, z);
    coverage.visible = stage < 2;
    hotspots.forEach(({ p, ring }, index) => {
      p.visible = index < 4 || (index === 5 && !roof.visible);
      ring.visible = stage < 2 && activeZone === zones[index];
    });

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

    // The inspection sample stops under the arch until the simulated review clears it.
    const inspected = ease((time - inspection.start) / (inspection.scanStart - inspection.start));
    const released = ease((time - inspection.review) / 1.25);
    const transferred = ease((time - inspection.review - 1.25) / 0.75);
    const scanning = time >= inspection.scanStart && time < inspection.flag;
    const flagged = time >= inspection.flag;
    part.position.x = mix(-2.2, 1, inspected) + 4.35 * released;
    part.position.z = mix(-4, -2.24, transferred);
    scanSegments.forEach((segment) => { segment.visible = scanning; });
    if (scanning) {
      const scanZ = mix(-0.32, 0.32, clamp((time - inspection.scanStart) / (inspection.flag - inspection.scanStart)));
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
    statusMaterial.color.set(flagged && time < inspection.review ? amber : mint);
    marker.visible = (time >= 3.45 && time < 6) || (time >= 7.8 && time < inspection.start);
    second.visible = time >= 8 && time < 14;
    if (stage === 0) {
      marker.position.copy(plate.position).add(truck.position).z -= 0.025;
      marker.scale.set(0.52, 0.195, 0.08);
    } else if (stage === 1) {
      marker.position.copy(forklift.position).y = 0.75;
      marker.scale.set(1.3, 1.6, 2.1);
      second.position.copy(worker.position).y += 0.7;
      second.scale.set(0.63, 1.53, 0.55);
      second.material.color.set(crossingAlert ? amber : mint);
    }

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
        if (item.material) resources.add(item.material);
      });
      resources.forEach((resource) => resource.dispose());
      plateTexture.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
