"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const HOTSPOT_COORDS = [
  { id: "01", label: "01 Gates", pos: [-25, 4.2, -12] },
  { id: "02", label: "02 Roads", pos: [-5, 1.8, -1.5] },
  { id: "03", label: "03 Rail Tracks", pos: [4, 2.8, -18.5] },
  { id: "04", label: "04 Container Stacks", pos: [2, 4.8, 3.2] },
  { id: "05", label: "05 Warehouses", pos: [-11.5, 5.4, -8.5] },
  { id: "06", label: "06 Weighbridge", pos: [-22, 3.4, -5.5] },
  { id: "07", label: "07 Cranes", pos: [11, 9.6, 10.5] },
  { id: "08", label: "08 Forklifts", pos: [-8.5, 2.8, -3.5] },
  { id: "09", label: "09 Parking", pos: [-16, 2.6, 5.2] },
  { id: "10", label: "10 Admin", pos: [19, 6.8, -5.5] },
];

function createProceduralTexture(type, baseColor = "#ffffff") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (type === "grass") {
    ctx.fillStyle = "#486b42";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#577d4e" : "#3a5935";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
  } else if (type === "water") {
    ctx.fillStyle = "#0e6b78";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(56, 189, 248, 0.16)" : "rgba(6, 78, 92, 0.25)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 10, 2);
    }
  } else if (type === "asphalt") {
    ctx.fillStyle = "#262a30";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#32373e" : "#1c1f24";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
  } else if (type === "concrete") {
    ctx.fillStyle = "#8a9199";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#969da6" : "#7b828a";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    ctx.strokeStyle = "rgba(30,41,59,0.2)";
    ctx.lineWidth = 2;
    for (let p = 0; p < 256; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(256, p);
      ctx.stroke();
    }
  } else if (type === "container") {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 10) {
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(x, 0, 3, 256);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(x + 3, 0, 2, 256);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 5;
    ctx.strokeRect(4, 4, 248, 248);
  } else if (type === "warehouse") {
    ctx.fillStyle = "#5a636e";
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 14) {
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      ctx.fillRect(x, 0, 4, 256);
    }
  } else if (type === "ballast") {
    ctx.fillStyle = "#50545b";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "#636870" : "#3b3e44";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
    }
  } else if (type === "sky") {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, "#1d4e89");
    grad.addColorStop(0.45, "#5c9bd1");
    grad.addColorStop(0.8, "#c2dff2");
    grad.addColorStop(1.0, "#e2eff7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export default function Mmlp3DExplorer({
  hotspots,
  selectedHotspot,
  onSelectHotspot,
  activeLayers,
}) {
  const containerRef = useRef(null);
  const selectedRef = useRef(selectedHotspot);
  const layersRef = useRef(activeLayers);
  const [pins, setPins] = useState([]);

  useEffect(() => {
    selectedRef.current = selectedHotspot;
  }, [selectedHotspot]);

  useEffect(() => {
    layersRef.current = activeLayers;
  }, [activeLayers]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let animationId;
    let isDragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let prevX = 0;
    let prevY = 0;
    let theta = Math.PI / 3.8;
    let phi = Math.PI / 3.25;
    let radius = 48;

    try {
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 480;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2("#c6e1f2", 0.0052);

      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 450);
      const updateCamera = () => {
        camera.position.x = radius * Math.sin(phi) * Math.cos(theta);
        camera.position.y = radius * Math.cos(phi);
        camera.position.z = radius * Math.sin(phi) * Math.sin(theta);
        camera.lookAt(0, 0.8, 1.5);
      };
      updateCamera();

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Sky Dome & Drifting Cloud Clusters
      const skyTex = createProceduralTexture("sky");
      skyTex.wrapS = THREE.ClampToEdgeWrapping;
      skyTex.wrapT = THREE.ClampToEdgeWrapping;
      scene.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(230, 32, 20),
          new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
        )
      );

      const cloudGroup = new THREE.Group();
      const cloudMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 1,
        transparent: true,
        opacity: 0.85,
      });
      [
        [-55, 42, -70, 1.4],
        [15, 48, -85, 1.8],
        [75, 40, -60, 1.3],
        [-30, 44, 65, 1.5],
        [45, 46, 55, 1.2],
      ].forEach(([cx, cy, cz, sc]) => {
        const cluster = new THREE.Group();
        [
          [0, 0, 0, 4.2],
          [3.6, -0.5, 0.8, 3.1],
          [-3.4, -0.6, -0.6, 3.0],
        ].forEach(([ox, oy, oz, r]) => {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), cloudMat);
          puff.position.set(ox, oy, oz);
          cluster.add(puff);
        });
        cluster.position.set(cx, cy, cz);
        cluster.scale.set(sc * 1.4, sc * 0.65, sc);
        cloudGroup.add(cluster);
      });
      scene.add(cloudGroup);

      // Distant Coastal Hills on Far Horizon
      const hillMat = new THREE.MeshStandardMaterial({ color: 0x3e6142, roughness: 0.95 });
      [
        [-95, -135, 38, 12],
        [-25, -145, 52, 16],
        [55, -138, 44, 14],
        [120, -130, 36, 11],
      ].forEach(([hx, hz, hr, hh]) => {
        const hill = new THREE.Mesh(new THREE.ConeGeometry(hr, hh, 7), hillMat);
        hill.position.set(hx, hh * 0.42, hz);
        scene.add(hill);
      });

      // Coastal Daylight Lighting
      scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x3f6239, 0.95));
      const sun = new THREE.DirectionalLight(0xfff7ed, 1.75);
      sun.position.set(34, 48, 30);
      sun.castShadow = true;
      sun.shadow.mapSize.width = 2048;
      sun.shadow.mapSize.height = 2048;
      sun.shadow.camera.near = 5;
      sun.shadow.camera.far = 150;
      sun.shadow.camera.left = -42;
      sun.shadow.camera.right = 42;
      sun.shadow.camera.top = 36;
      sun.shadow.camera.bottom = -36;
      sun.shadow.bias = -0.0005;
      scene.add(sun);

      // Procedural Textures
      const grassTex = createProceduralTexture("grass");
      grassTex.repeat.set(60, 40);
      const waterTex = createProceduralTexture("water");
      waterTex.repeat.set(35, 30);
      const asphaltTex = createProceduralTexture("asphalt");
      asphaltTex.repeat.set(18, 2);
      const concreteTex = createProceduralTexture("concrete");
      concreteTex.repeat.set(16, 10);
      const warehouseTex = createProceduralTexture("warehouse");
      warehouseTex.repeat.set(4, 2);
      const ballastTex = createProceduralTexture("ballast");
      ballastTex.repeat.set(45, 2);

      const containerSkins = ["#0f766e", "#1d4ed8", "#b91c1c", "#0369a1", "#c2410c"].map((hex) =>
        createProceduralTexture("container", hex)
      );

      const clickableMeshes = [];
      const tagHotspot = (obj, id) => {
        obj.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.userData.hotspotId = id;
            clickableMeshes.push(child);
          }
        });
      };

      // --- Infinite Coastal Geography: Land (North) + Sea Basin (South) ---
      const landGround = new THREE.Mesh(
        new THREE.PlaneGeometry(460, 240),
        new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95 })
      );
      landGround.rotation.x = -Math.PI / 2;
      landGround.position.set(0, -0.05, -111.5);
      landGround.receiveShadow = true;
      scene.add(landGround);

      const seaWater = new THREE.Mesh(
        new THREE.PlaneGeometry(460, 240),
        new THREE.MeshStandardMaterial({
          map: waterTex,
          roughness: 0.2,
          metalness: 0.25,
        })
      );
      seaWater.rotation.x = -Math.PI / 2;
      seaWater.position.set(0, -0.35, 128.5);
      seaWater.receiveShadow = true;
      scene.add(seaWater);

      // Preserved Mangrove / Conservation Green Belt on East & West flanks
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2d6a30, roughness: 0.85 });
      const mangroveCoords = [
        [-28, -16], [-26, -12], [-29, -8], [-27, -2], [-28, 3],
        [25, -14], [27, -10], [26, -5], [28, 0], [26, 4],
        [-16, -20], [-6, -20], [6, -20], [16, -20],
      ];
      mangroveCoords.forEach(([tx, tz]) => {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.3, 7), trunkMat);
        trunk.position.y = 0.65;
        trunk.castShadow = true;
        tree.add(trunk);
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), leafMat);
        crown.position.y = 2.0;
        crown.castShadow = true;
        tree.add(crown);
        tree.position.set(tx, 0, tz);
        scene.add(tree);
      });

      // --- Physical Layout Group: Port Concrete Apron + Quay Wall ---
      const layoutGroup = new THREE.Group();
      const portApron = new THREE.Mesh(
        new THREE.BoxGeometry(58, 0.5, 29),
        new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.85 })
      );
      portApron.position.set(0, 0.0, -4.5);
      portApron.receiveShadow = true;
      layoutGroup.add(portApron);

      // Quay Wall Edge & Bollards along z = 10
      const quayWall = new THREE.Mesh(
        new THREE.BoxGeometry(58, 0.9, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 })
      );
      quayWall.position.set(0, -0.05, 10.0);
      quayWall.receiveShadow = true;
      layoutGroup.add(quayWall);

      for (let bx = -24; bx <= 24; bx += 4) {
        const bollard = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.18, 0.45, 8),
          new THREE.MeshStandardMaterial({ color: 0xfacc15 })
        );
        bollard.position.set(bx, 0.6, 10.1);
        layoutGroup.add(bollard);
      }
      scene.add(layoutGroup);

      // --- 01 Port Gate ---
      const gateGroup = new THREE.Group();
      const gateCanopy = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.42, 6.2),
        new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.45, roughness: 0.35 })
      );
      gateCanopy.position.set(-25, 3.1, -12);
      gateGroup.add(gateCanopy);
      [-2.2, 0, 2.2].forEach((dz) => {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 3.0, 0.45),
          new THREE.MeshStandardMaterial({ color: 0x2563eb })
        );
        pillar.position.set(-25, 1.5, -12 + dz);
        gateGroup.add(pillar);
      });
      const barrier = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.12, 3.0),
        new THREE.MeshStandardMaterial({ color: 0xef4444 })
      );
      barrier.position.set(-24.2, 1.1, -12);
      gateGroup.add(barrier);
      tagHotspot(gateGroup, "01");
      scene.add(gateGroup);

      // --- 02 Port Highway & Internal Haulage Spine ---
      const roadGroup = new THREE.Group();
      const spineRoad = new THREE.Mesh(
        new THREE.BoxGeometry(52, 0.08, 3.6),
        new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.85 })
      );
      spineRoad.position.set(-1, 0.28, -1.5);
      roadGroup.add(spineRoad);

      const entrySpur = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.08, 13.5),
        new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.85 })
      );
      entrySpur.position.set(-22, 0.28, -7.5);
      roadGroup.add(entrySpur);

      for (let x = -24; x <= 22; x += 2.8) {
        const dash = new THREE.Mesh(
          new THREE.BoxGeometry(1.3, 0.02, 0.14),
          new THREE.MeshBasicMaterial({ color: 0xf8fafc })
        );
        dash.position.set(x, 0.33, -1.5);
        roadGroup.add(dash);
      }
      tagHotspot(roadGroup, "02");
      scene.add(roadGroup);

      // --- 03 Rail Siding (Extended to Horizon, spaced cleanly at z = -18.5) ---
      const railGroup = new THREE.Group();
      const ballast = new THREE.Mesh(
        new THREE.BoxGeometry(200, 0.14, 3.6),
        new THREE.MeshStandardMaterial({ map: ballastTex, roughness: 0.95 })
      );
      ballast.position.set(0, 0.28, -18.5);
      railGroup.add(ballast);
      [-0.65, 0.65].forEach((dz) => {
        const rail = new THREE.Mesh(
          new THREE.BoxGeometry(200, 0.12, 0.12),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
        );
        rail.position.set(0, 0.4, -18.5 + dz);
        railGroup.add(rail);
      });
      for (let x = -85; x <= 85; x += 1.3) {
        const sleeper = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, 0.06, 2.0),
          new THREE.MeshStandardMaterial({ color: 0x3f2e21 })
        );
        sleeper.position.set(x, 0.36, -18.5);
        railGroup.add(sleeper);
      }
      tagHotspot(railGroup, "03");
      scene.add(railGroup);

      // --- 04 Container Terminal Stacks (Adani CT-Style Quay Blocks) ---
      const stackGroup = new THREE.Group();
      for (let block = 0; block < 2; block++) {
        for (let col = 0; col < 5; col++) {
          const tiers = (col + block) % 2 === 0 ? 3 : 2;
          for (let row = 0; row < 2; row++) {
            for (let tier = 0; tier < tiers; tier++) {
              const tex = containerSkins[(col + row + tier + block) % containerSkins.length];
              const cMesh = new THREE.Mesh(
                new THREE.BoxGeometry(2.6, 0.92, 1.25),
                new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48, metalness: 0.25 })
              );
              cMesh.position.set(
                -7.5 + col * 3.0 + block * 16.5,
                0.72 + tier * 0.94,
                1.5 + row * 1.6
              );
              stackGroup.add(cMesh);
            }
          }
        }
      }
      tagHotspot(stackGroup, "04");
      scene.add(stackGroup);

      // --- 05 Warehouses & POL/LNG Tankfarm (Inspired by Dhamra/Mundra Master Plan) ---
      const whGroup = new THREE.Group();
      const whBody = new THREE.Mesh(
        new THREE.BoxGeometry(8.5, 3.4, 6.2),
        new THREE.MeshStandardMaterial({ map: warehouseTex, roughness: 0.55, metalness: 0.3 })
      );
      whBody.position.set(-10, 1.95, -7.5);
      whGroup.add(whBody);
      const whRoof = new THREE.Mesh(
        new THREE.BoxGeometry(9.0, 0.32, 6.7),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
      );
      whRoof.position.set(-10, 3.8, -7.5);
      whGroup.add(whRoof);

      // Cylindrical Storage Tanks (Crude / POL / LNG Tankfarm)
      const tankMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.45, roughness: 0.3 });
      [
        [-16.2, -9.2],
        [-16.2, -6.2],
        [-2.5, -8.5],
        [0.8, -8.5],
      ].forEach(([tx, tz]) => {
        const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2.6, 20), tankMat);
        tank.position.set(tx, 1.55, tz);
        whGroup.add(tank);
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(1.25, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2),
          tankMat
        );
        dome.position.set(tx, 2.85, tz);
        whGroup.add(dome);
      });
      tagHotspot(whGroup, "05");
      scene.add(whGroup);

      // --- 06 Weighbridge ---
      const wbGroup = new THREE.Group();
      const wbDeck = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 0.2, 4.4),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4, metalness: 0.45 })
      );
      wbDeck.position.set(-22, 0.36, -5.5);
      wbGroup.add(wbDeck);
      const wbGantry = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 2.4, 0.26),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45 })
      );
      wbGantry.position.set(-22, 1.5, -5.5);
      wbGroup.add(wbGantry);
      tagHotspot(wbGroup, "06");
      scene.add(wbGroup);

      // --- 07 Quay STS Cranes + RTG Yard Cranes ---
      const assetsGroup = new THREE.Group();
      const stsMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45, roughness: 0.35 });
      const stsRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.4, roughness: 0.35 });

      // 3 Tall Ship-to-Shore (STS) Quay Cranes along Berth
      const stsCranes = [];
      [-4, 4, 13].forEach((cx, idx) => {
        const sts = new THREE.Group();
        [
          [-1.1, -1.2],
          [1.1, -1.2],
          [-1.1, 1.2],
          [1.1, 1.2],
        ].forEach(([dx, dz]) => {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 7.6, 0.32), stsMat);
          leg.position.set(dx, 4.0, dz);
          sts.add(leg);
        });
        // Boom extending over docked vessel
        const boom = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.6, 11.5), idx % 2 === 0 ? stsRed : stsMat);
        boom.position.set(0, 7.6, 3.2);
        sts.add(boom);
        const topFrame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.6, 2.5), stsMat);
        topFrame.position.set(0, 8.6, 0);
        sts.add(topFrame);
        sts.position.set(cx, 0.25, 7.3);
        stsCranes.push(sts);
        tagHotspot(sts, "07");
        assetsGroup.add(sts);
      });

      // RTG Yard Crane over Container Stacks
      const rtgCrane = new THREE.Group();
      const rtgMat = new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.45 });
      [
        [-1.8, -1.6],
        [1.8, -1.6],
        [-1.8, 1.6],
        [1.8, 1.6],
      ].forEach(([dx, dz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.2, 0.28), rtgMat);
        leg.position.set(dx, 2.8, dz);
        rtgCrane.add(leg);
      });
      const rtgBridge = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.5, 3.8), rtgMat);
      rtgBridge.position.set(0, 5.4, 0);
      rtgCrane.add(rtgBridge);
      rtgCrane.position.set(-1.5, 0.25, 2.3);
      tagHotspot(rtgCrane, "07");
      assetsGroup.add(rtgCrane);

      // --- 08 Forklifts ---
      const forkliftGroup = new THREE.Group();
      const fkBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.85, 0.95),
        new THREE.MeshStandardMaterial({ color: 0xf97316 })
      );
      fkBody.position.set(-6, 0.72, -3);
      forkliftGroup.add(fkBody);
      const fkMast = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 1.7, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x334155 })
      );
      fkMast.position.set(-5.3, 1.1, -3);
      forkliftGroup.add(fkMast);
      tagHotspot(forkliftGroup, "08");
      assetsGroup.add(forkliftGroup);
      scene.add(assetsGroup);

      // --- 09 Holding & Parking ---
      const parkGroup = new THREE.Group();
      const parkPad = new THREE.Mesh(
        new THREE.BoxGeometry(8.5, 0.08, 6.2),
        new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.85 })
      );
      parkPad.position.set(-14, 0.28, 4.5);
      parkGroup.add(parkPad);
      [-16.5, -14, -11.5].forEach((px, i) => {
        const trailer = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.95, 3.0),
          new THREE.MeshStandardMaterial({ map: containerSkins[i % containerSkins.length] })
        );
        trailer.position.set(px, 0.8, 4.5);
        parkGroup.add(trailer);
      });
      tagHotspot(parkGroup, "09");
      scene.add(parkGroup);

      // --- 10 Port Control Tower / Admin Building ---
      const adminGroup = new THREE.Group();
      const adminBase = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 3.2, 4.2),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
      );
      adminBase.position.set(19, 1.85, -5.5);
      adminGroup.add(adminBase);
      const towerShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.2, 3.8, 12),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1 })
      );
      towerShaft.position.set(19, 4.4, -5.5);
      adminGroup.add(towerShaft);
      const towerCab = new THREE.Mesh(
        new THREE.CylinderGeometry(1.65, 1.25, 1.1, 12),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.7, roughness: 0.15 })
      );
      towerCab.position.set(19, 6.5, -5.5);
      adminGroup.add(towerCab);
      tagHotspot(adminGroup, "10");
      scene.add(adminGroup);

      // --- Berthed Container Ships in the Port Basin ---
      const createContainerShip = (xPos, shipColor) => {
        const ship = new THREE.Group();
        const lowerHull = new THREE.Mesh(
          new THREE.BoxGeometry(15.5, 0.8, 3.6),
          new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 })
        );
        lowerHull.position.y = 0.05;
        ship.add(lowerHull);
        const upperHull = new THREE.Mesh(
          new THREE.BoxGeometry(15.8, 1.2, 3.7),
          new THREE.MeshStandardMaterial({ color: shipColor, roughness: 0.45 })
        );
        upperHull.position.y = 1.0;
        upperHull.castShadow = true;
        ship.add(upperHull);
        // Tapered Bow Prow
        const bow = new THREE.Mesh(
          new THREE.CylinderGeometry(0.1, 2.2, 3.0, 4),
          new THREE.MeshStandardMaterial({ color: shipColor, roughness: 0.45 })
        );
        bow.rotation.z = -Math.PI / 2;
        bow.rotation.x = Math.PI / 4;
        bow.position.set(9.2, 0.9, 0);
        ship.add(bow);
        // Bridge & Funnel
        const bridge = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 3.0, 3.3),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
        );
        bridge.position.set(-5.8, 2.9, 0);
        bridge.castShadow = true;
        ship.add(bridge);
        const funnel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.35, 0.45, 1.2, 10),
          new THREE.MeshStandardMaterial({ color: 0xdc2626 })
        );
        funnel.position.set(-6.0, 4.9, 0);
        ship.add(funnel);
        // Multi-tier Deck Containers
        for (let sc = 0; sc < 4; sc++) {
          for (let sr = 0; sr < 2; sr++) {
            for (let st = 0; st < 2; st++) {
              const box = new THREE.Mesh(
                new THREE.BoxGeometry(2.3, 0.88, 1.3),
                new THREE.MeshStandardMaterial({ map: containerSkins[(sc + sr + st) % containerSkins.length] })
              );
              box.position.set(-2.5 + sc * 2.5, 2.0 + st * 0.9, -0.75 + sr * 1.5);
              box.castShadow = true;
              ship.add(box);
            }
          }
        }
        // Waterline Foam Halo
        const foam = new THREE.Mesh(
          new THREE.PlaneGeometry(18.5, 4.5),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
        );
        foam.rotation.x = -Math.PI / 2;
        foam.position.set(0.4, -0.1, 0);
        ship.add(foam);
        ship.position.set(xPos, -0.2, 15.2);
        scene.add(ship);
      };
      createContainerShip(-5, 0x0f172a);
      createContainerShip(15.5, 0x1e3a8a);

      // --- Safety Zones Layer ---
      const safetyGroup = new THREE.Group();
      const craneRing = new THREE.Mesh(
        new THREE.RingGeometry(2.9, 3.25, 40),
        new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide })
      );
      craneRing.rotation.x = -Math.PI / 2;
      craneRing.position.set(-1.5, 0.32, 2.3);
      safetyGroup.add(craneRing);
      scene.add(safetyGroup);

      // --- Occupancy Layer ---
      const occupancyGroup = new THREE.Group();
      const stackOcc = new THREE.Mesh(
        new THREE.PlaneGeometry(31, 5.2),
        new THREE.MeshBasicMaterial({
          color: 0x00cba7,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide,
        })
      );
      stackOcc.rotation.x = -Math.PI / 2;
      stackOcc.position.set(6.5, 0.3, 2.3);
      occupancyGroup.add(stackOcc);
      scene.add(occupancyGroup);

      // --- Movement Layer: Semi-Truck + Freight Train + Offshore Vessel ---
      const movementGroup = new THREE.Group();
      const wheelGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.2, 14);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });

      const truck = new THREE.Group();
      const cab = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.15, 1.2),
        new THREE.MeshStandardMaterial({ color: 0x2563eb })
      );
      cab.position.set(1.4, 0.8, 0);
      cab.castShadow = true;
      truck.add(cab);
      const trailerBox = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 1.2, 1.25),
        new THREE.MeshStandardMaterial({ map: containerSkins[0] })
      );
      trailerBox.position.set(-0.6, 0.86, 0);
      trailerBox.castShadow = true;
      truck.add(trailerBox);
      [-1.3, -0.3, 1.35].forEach((wx) => {
        [-0.6, 0.6].forEach((wz) => {
          const w = new THREE.Mesh(wheelGeo, wheelMat);
          w.rotation.x = Math.PI / 2;
          w.position.set(wx, 0.26, wz);
          truck.add(w);
        });
      });
      truck.position.set(-16, 0.3, -2);
      movementGroup.add(truck);

      // Train on Port Rail Siding
      const train = new THREE.Group();
      const loco = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 1.55, 1.4),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
      );
      loco.position.set(9.2, 1.15, 0);
      loco.castShadow = true;
      train.add(loco);
      for (let w = 0; w < 6; w++) {
        const wagon = new THREE.Mesh(
          new THREE.BoxGeometry(2.8, 1.15, 1.35),
          new THREE.MeshStandardMaterial({ map: containerSkins[w % containerSkins.length] })
        );
        wagon.position.set(5.4 - w * 3.3, 1.05, 0);
        wagon.castShadow = true;
        train.add(wagon);
      }
      train.position.set(-8, 0.3, -18.5);
      movementGroup.add(train);

      // Moving Offshore Tug / Feeder Vessel with Cabin & Wake
      const feeder = new THREE.Group();
      const fHull = new THREE.Mesh(
        new THREE.BoxGeometry(6.8, 0.9, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.4 })
      );
      fHull.castShadow = true;
      feeder.add(fHull);
      const fCabin = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 1.2, 1.6),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
      );
      fCabin.position.set(-1.2, 0.95, 0);
      fCabin.castShadow = true;
      feeder.add(fCabin);
      const fWake = new THREE.Mesh(
        new THREE.PlaneGeometry(5.5, 1.6),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
      );
      fWake.rotation.x = -Math.PI / 2;
      fWake.position.set(-5.8, -0.25, 0);
      feeder.add(fWake);
      feeder.position.set(-20, -0.05, 24.5);
      movementGroup.add(feeder);
      scene.add(movementGroup);

      // --- Selection Beacon Ring ---
      const beaconRing = new THREE.Mesh(
        new THREE.RingGeometry(1.7, 2.15, 36),
        new THREE.MeshBasicMaterial({ color: 0x00cba7, side: THREE.DoubleSide })
      );
      beaconRing.rotation.x = -Math.PI / 2;
      beaconRing.position.y = 0.35;
      scene.add(beaconRing);

      // Raycaster & Orbit Controls
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      const onPointerDown = (e) => {
        isDragging = true;
        pointerDownX = e.clientX;
        pointerDownY = e.clientY;
        prevX = e.clientX;
        prevY = e.clientY;
      };

      const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        theta -= dx * 0.008;
        phi = Math.max(0.28, Math.min(Math.PI / 2.12, phi - dy * 0.008));
        prevX = e.clientX;
        prevY = e.clientY;
        updateCamera();
      };

      const onPointerUp = (e) => {
        const moved = Math.abs(e.clientX - pointerDownX) + Math.abs(e.clientY - pointerDownY);
        isDragging = false;
        if (moved < 5) {
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(clickableMeshes);
          if (hits.length > 0 && hits[0].object.userData?.hotspotId) {
            onSelectHotspot(hits[0].object.userData.hotspotId);
          }
        }
      };

      const onWheel = (e) => {
        e.preventDefault();
        radius = Math.max(18, Math.min(72, radius + e.deltaY * 0.025));
        updateCamera();
      };

      const dom = renderer.domElement;
      dom.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      dom.addEventListener("wheel", onWheel, { passive: false });

      const onResize = () => {
        if (!container) return;
        const w = container.clientWidth || 800;
        const h = container.clientHeight || 480;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      let t = 0;
      let frameCount = 0;
      const projVec = new THREE.Vector3();

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        t += 0.016;
        frameCount++;

        waterTex.offset.x = (t * 0.025) % 1;
        waterTex.offset.y = (t * 0.015) % 1;
        cloudGroup.position.x = Math.sin(t * 0.05) * 8;

        const curLayers = layersRef.current;
        layoutGroup.visible = curLayers.layout;
        roadGroup.visible = curLayers.layout;
        assetsGroup.visible = curLayers.assets;
        movementGroup.visible = curLayers.movement;
        safetyGroup.visible = curLayers.safety;
        occupancyGroup.visible = curLayers.occupancy;

        if (curLayers.movement) {
          truck.position.x = -20 + ((t * 3.8) % 38);
          train.position.x = -38 + ((t * 2.6) % 76);
          feeder.position.x = -34 + ((t * 1.9) % 68);
          rtgCrane.position.x = -1.5 + Math.sin(t * 0.45) * 3.2;
        }

        const activeCoord = HOTSPOT_COORDS.find((h) => h.id === selectedRef.current);
        if (activeCoord) {
          beaconRing.position.x = activeCoord.pos[0];
          beaconRing.position.z = activeCoord.pos[2];
          const pulse = 1 + Math.sin(t * 4) * 0.14;
          beaconRing.scale.set(pulse, pulse, 1);
        }

        if (frameCount % 3 === 0) {
          const w = container.clientWidth || 800;
          const h = container.clientHeight || 480;
          const nextPins = HOTSPOT_COORDS.map((hc) => {
            projVec.set(hc.pos[0], hc.pos[1], hc.pos[2]);
            projVec.project(camera);
            return {
              id: hc.id,
              label: hc.label,
              x: (projVec.x * 0.5 + 0.5) * w,
              y: (-projVec.y * 0.5 + 0.5) * h,
              visible: projVec.z < 1,
            };
          });
          // Declutter overlapping 2D pins
          for (let i = 0; i < nextPins.length; i++) {
            if (!nextPins[i].visible) continue;
            for (let j = 0; j < i; j++) {
              if (!nextPins[j].visible) continue;
              const dx = Math.abs(nextPins[i].x - nextPins[j].x);
              const dy = Math.abs(nextPins[i].y - nextPins[j].y);
              if (dx < 30 && dy < 30) {
                nextPins[i].y = nextPins[j].y - 32;
              }
            }
          }
          setPins(nextPins);
        }

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationId);
        dom.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        dom.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
      };
    } catch {
      container.innerHTML =
        '<div style="display:grid;height:100%;place-items:center;padding:24px;text-align:center;color:#cbd5e1;font-size:12px;">3D WebGL view is unavailable on this device. Use the hotspot buttons below to inspect all 10 MMLP zones.</div>';
    }
  }, [onSelectHotspot]);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="h-[480px] w-full cursor-grab overflow-hidden rounded-2xl border border-white/10 bg-[#5c9bd1] active:cursor-grabbing"
      />

      {pins.map((pin) => {
        if (!pin.visible) return null;
        const selected = selectedHotspot === pin.id;
        const name = pin.label.slice(3);
        // Unselected hotspots show only their number; the name appears on hover or when selected.
        return (
          <button
            key={pin.id}
            type="button"
            onClick={() => onSelectHotspot(pin.id)}
            title={name}
            aria-label={`Hotspot ${pin.id}: ${name}`}
            aria-pressed={selected}
            style={{ left: `${pin.x}px`, top: `${pin.y}px` }}
            className={`group absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border font-mono text-[10px] font-bold shadow-md transition ${
              selected
                ? "z-20 border-[#00CBA7] bg-[#00CBA7] py-1 pl-1 pr-3 text-[#0A192F]"
                : "z-10 border-white/40 bg-[#0A192F]/85 p-1 text-slate-100 hover:z-30 hover:border-[#00CBA7] hover:pr-3"
            }`}
          >
            <span className={`grid h-5 w-5 place-items-center rounded-full ${selected ? "bg-[#0A192F] text-[#00CBA7]" : "bg-white/10"}`}>{pin.id}</span>
            <span className={selected ? "" : "hidden group-hover:inline group-focus-visible:inline"}>{name}</span>
          </button>
        );
      })}

      <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-white/15 bg-[#0A192F]/90 px-3 py-1 font-mono text-[10px] font-bold text-[#00CBA7]">
          INTERACTIVE CONCEPT MODEL
        </span>
        <span className="rounded-full border border-white/15 bg-[#0A192F]/90 px-3 py-1 font-mono text-[10px] text-slate-200">
          DRAG TO ORBIT · SCROLL TO ZOOM · CLICK A NUMBER
        </span>
      </div>

      {activeLayers.analytics && (
        <div className="pointer-events-none absolute bottom-4 right-4 rounded-xl border border-white/15 bg-[#0A192F]/90 px-4 py-2.5 font-mono text-[10px] text-slate-200">
          <span className="font-bold text-[#00CBA7]">ANALYTICS OVERLAY:</span>{" "}
          Hotspot {selectedHotspot} · {hotspots.find((h) => h.id === selectedHotspot)?.name}
        </div>
      )}
    </div>
  );
}
