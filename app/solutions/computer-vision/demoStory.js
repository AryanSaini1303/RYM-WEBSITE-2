export const inspection = {
  start: 14,
  scanStart: 16.2,
  flag: 17,
  review: 20,
  audit: 22,
  end: 27,
};

export const stages = [
  { name: "Capture", time: 0, detail: "Truck T-218 enters the gate. The plate camera records synthetic registration SIM 218." },
  { name: "Detect", time: 7, detail: "A PPE check passes. A worker steps across the marked boundary while the forklift is stopped in a separate lane." },
  { name: "Verify & Act", time: inspection.start, detail: "The inspection camera flags a sample part. A simulated reviewer confirms the defect and routes the part to rework." },
  { name: "Audit", time: inspection.audit, detail: "Every event has a traceable record." },
];

export const zones = [
  { name: "Gate", camera: "CAM 01", coverage: "Barrier and plate capture lane", point: [2, 0, 15], event: 0 },
  { name: "Loading yard", camera: "CAM 02", coverage: "Forklift lane and pedestrian boundary", point: [3, 0, 6], event: 1 },
  { name: "Crossing", camera: "CAM 03", coverage: "Protected pedestrian walkway", point: [8, 0, 7], event: 2 },
  { name: "Docks", camera: "CAM 04", coverage: "Six loading bays and approach apron", point: [-8, 0, 3] },
  { name: "Inspection", camera: "CAM 05", coverage: "Vision arch and review station", point: [1, 0, -4], event: 3 },
  { name: "Shop floor", camera: "CAM 06", coverage: "Press, weld cell and palletising area", point: [6, 0, -5], event: 4 },
];

export const events = [
  { time: 4, zone: 0, title: "Gate entry", status: "Recorded", detail: "T-218 · SIM 218", image: "01-capture" },
  { time: 8, zone: 1, title: "PPE check", status: "Passed", detail: "Worker helmet detected", image: "03-detect-classify" },
  { time: 11, zone: 2, title: "Boundary alert", status: "Exception", detail: "Worker crossed the marked boundary. Forklift stopped in a separate lane.", image: "03-detect-classify" },
  { time: inspection.flag, zone: 4, title: "Inspection result", status: "Pending review", detail: "Sample P-064 flagged for an edge defect", image: "03-detect-classify" },
  { time: inspection.review, zone: 5, title: "Review decision", status: "Rework assigned", detail: "Simulated reviewer confirmed the defect on P-064", image: "05-alert-act" },
];

export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);
export const zoneAt = (time) => {
  if (time < stages[1].time) return zones[0];
  if (time < 10.85) return zones[1];
  if (time < inspection.start) return zones[2];
  if (time < inspection.review) return zones[4];
  return zones[5];
};
export const clock = (time) => "08:40:" + String(Math.floor(time)).padStart(2, "0");


export const captions = [
  [0, "Gate opens", "Truck T-218 waits at the entry barrier."],
  [3.45, "Plate detected", "CAM 01 highlights the plate on T-218."],
  [6, "Trailer clears the gate", "The barrier lowers after the trailer passes."],
  [7, "Separate yard lanes", "CAM 02 covers the forklift lane and pedestrian boundary."],
  [8, "Helmet check passed", "The camera tracks the worker and forklift."],
  [10.85, "Pedestrian boundary alert", "CAM 03 flags a crossing after the forklift stops."],
  [inspection.start, "Inspecting P-064", "CAM 05 scans the part under the inspection head."],
  [inspection.flag, "Possible edge defect", "The highlighted edge on P-064 is held for review."],
  [inspection.review, "Rework assigned", "P-064 moves onto the rework lane."],
  [inspection.audit, "Audit trail", "The walkthrough returns to the site overview."],
];

export const captionAt = (time) => captions.findLast(([start]) => time >= start);

