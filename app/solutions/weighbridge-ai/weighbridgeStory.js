export const timing = {
  plate: 4,
  scan: 6,
  mineral: 9,
  departScanner: 12,
  axleCheck: 14.5,
  stopped: 19,
  weight: 21,
  permit: 24,
  exit: 26,
  audit: 31,
  end: 35,
};

export const load = {
  plate: "SIM 218",
  grossKg: 32480,
  limitKg: 35000,
  sample: "WB-218",
  permit: "P-0418",
  ticket: "WT-10418",
  declaredMineral: "Hematite",
};

// Chapters shown in the bar under the replay.
export const stages = [
  { name: "Arrive", time: 0 },
  { name: "Scan load", time: timing.scan },
  { name: "Weigh", time: timing.departScanner },
  { name: "Verify & exit", time: timing.permit },
  { name: "Audit", time: timing.audit },
];
export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);

export const cameraAt = (time) => {
  if (time < timing.scan) return { camera: "CAM 01", name: "Approach lane" };
  if (time < timing.departScanner) return { camera: "CAM 02", name: "Load scanner" };
  if (time < timing.permit) return { camera: "CAM 03", name: "Weighbridge deck" };
  if (time < timing.audit) return { camera: "CAM 04", name: "Exit barrier" };
  return null;
};

export const clock = (time) => "10:12:" + String(Math.floor(time)).padStart(2, "0");
export const formatKg = (kg) => new Intl.NumberFormat("en-US").format(kg);

// Synthetic reflectance values at the same demo bands for each reference and sample.
const references = [
  { name: "Hematite", bands: [0.14, 0.19, 0.35, 0.39, 0.29, 0.36] },
  { name: "Goethite", bands: [0.12, 0.26, 0.41, 0.47, 0.39, 0.44] },
  { name: "Jarosite", bands: [0.17, 0.33, 0.45, 0.50, 0.46, 0.54] },
];

export function rankMinerals(bands) {
  if (bands.length !== references[0].bands.length || !bands.every((value) => Number.isFinite(value) && value >= 0 && value <= 1)) return [];
  return references.map((reference) => ({
    name: reference.name,
    bands: reference.bands,
    distance: Math.hypot(...reference.bands.map((value, index) => value - bands[index])),
  })).sort((a, b) => a.distance - b.distance);
}

export function identifyMineral(bands) {
  const [closest, runnerUp] = rankMinerals(bands);
  if (!closest) return null;
  return closest.distance <= 0.075 && runnerUp.distance - closest.distance >= 0.04 ? closest.name : null;
}

export const sampleBands = [0.15, 0.18, 0.34, 0.40, 0.30, 0.35];
export const mineralRanking = rankMinerals(sampleBands);
export const mineral = identifyMineral(sampleBands);
export const exitAuthorised = mineral === load.declaredMineral;
const gross = formatKg(load.grossKg);
const captions = [
  [0, "Haul truck approaching", "Approach sensors register the inbound vehicle."],
  [timing.plate, "Plate captured", `The approach camera reads ${load.plate}.`],
  [timing.scan, "Scanning the exposed load", `The truck stops upstream for surface sample ${load.sample}.`],
  [timing.mineral, mineral ? `${mineral} signature detected` : "Mineral review required", `${load.sample} · Synthetic surface scan.`],
  [timing.departScanner, "Proceeding to the weighbridge", "The mineral result is saved before the truck enters the deck."],
  [timing.axleCheck, "Axle placement check", "The system checks both axles against the deck boundary."],
  [timing.stopped, "Truck stopped on deck", "Both axles are inside the deck. The scale waits for a stable reading."],
  [timing.weight, "Stable gross weight", `${gross} kg recorded for the loaded truck.`],
  [timing.permit, "Permit reviewed", exitAuthorised ? `${load.plate} and the detected mineral match the sample permit.` : "The mineral reading requires a manual check."],
  [timing.exit, exitAuthorised ? "Exit authorised" : "Vehicle held", exitAuthorised ? "The barrier clears the lane before the truck moves." : "The barrier stays down pending review."],
  [timing.audit, "Audit record saved", `${load.plate} · ${gross} kg gross · ${mineral ?? "Mineral review required"} · ${load.sample}`],
];

export const weighbridgeCaptionAt = (time) => captions.findLast(([start]) => time >= start);
