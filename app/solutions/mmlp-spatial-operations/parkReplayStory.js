// Storyline for the MMLP replay: one container from road to rail, plus the warehouse and berth,
// all seen in one spatial view of the park.
export const parkTiming = {
  readId: 1.6,
  matched: 2.8,
  gateOpen: 3.2,
  onScale: 6,
  weighed: 7.6,
  route: 9.4,
  dwell: 10.6,
  atBay: 13.6,
  locked: 14.6,
  cross: 16.4,
  lower: 18.2,
  seated: 19.8,
  depart: 20.8,
  dock: 22.6,
  received: 25.4,
  berth: 26.4,
  quayLift: 27,
  quaySet: 29.6,
  review: 31,
  end: 38,
};
const t = parkTiming;

export const parkRecord = {
  truck: "MMLP T-027",
  container: "MMLP 0248",
  grossKg: 32480,
  railBay: "R-02",
  wagon: "FW-204",
  pallet: "PLT-117",
  warehouse: "D-02",
  quayContainer: "MMLP 0316",
  quay: "Q-01",
  holdingBay: "H-04",
  log: "PARK-LOG 0918",
};

// Holding bays beside the lane. Busy bays carry a parked truck; one has overstayed.
export const holdingBays = [
  { bay: "H-01", busy: true },
  { bay: "H-02", busy: false },
  { bay: "H-03", busy: true },
  { bay: "H-04", busy: true, dwell: true },
  { bay: "H-05", busy: false },
];

// Zones of the park, shared by the 3D scene (x, z in metres) and the mini map in the card.
export const zones = [
  { key: "gate", name: "Gate", x: -26, z: 5.2, w: 4, d: 6 },
  { key: "weigh", name: "Weighbridge", x: -12, z: 5.2, w: 13, d: 3.4 },
  { key: "holding", name: "Holding", x: 0, z: 12.2, w: 18, d: 6.6 },
  { key: "rail", name: "Rail", x: 0, z: -6.3, w: 76, d: 12 },
  { key: "stack", name: "Stack yard", x: 4, z: -16.7, w: 24, d: 6 },
  { key: "warehouse", name: "Warehouse", x: 25, z: -15.7, w: 18, d: 7.7 },
  { key: "quay", name: "Quay", x: 1, z: 20.7, w: 80, d: 7.5 },
];

export const stages = [
  { name: "Gate", time: 0, zone: "gate" },
  { name: "Weigh", time: t.onScale - 1.2, zone: "weigh" },
  { name: "Route", time: t.route, zone: "holding" },
  { name: "Rail", time: t.atBay, zone: "rail" },
  { name: "Warehouse", time: t.dock, zone: "warehouse" },
  { name: "Berth", time: t.berth, zone: "quay" },
  { name: "Review", time: t.review, zone: null },
];
export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);

export const cameraAt = (time) => {
  if (time < stages[1].time) return { camera: "CAM 01", name: "Entry gate" };
  if (time < t.route) return { camera: "CAM 02", name: "Weighbridge" };
  if (time < t.atBay) return { camera: "CAM 03", name: "Holding area" };
  if (time < t.dock) return { camera: "CAM 04", name: `Rail bay ${parkRecord.railBay}` };
  if (time < t.berth) return { camera: "CAM 05", name: `Dock ${parkRecord.warehouse}` };
  if (time < t.review) return { camera: "CAM 06", name: `Quay ${parkRecord.quay}` };
  return null;
};

export const toneAt = (time) => (time >= t.dwell && time < t.atBay ? "alert" : "ok");

export const clock = (time) => "09:41:" + String(Math.floor(time)).padStart(2, "0");

const r = parkRecord;
// Short captions: the scene carries the detail, the caption names the moment.
const captions = [
  [0, "A truck reaches the gate", `${r.truck} arrives with a container.`],
  [t.readId, "Container read", `${r.container} linked to ${r.truck}.`],
  [t.gateOpen, "Gate opens", "Entry event logged on the park map."],
  [t.onScale, "Truck on the scale", "All axles inside the deck."],
  [t.weighed, "Weight recorded", `${r.grossKg.toLocaleString("en-US")} kg gross, linked to the vehicle.`],
  [t.route, "Lane to the rail bay", `Marked route to ${r.railBay}. Holding bays shown live.`],
  [t.dwell, "Long wait flagged", `Truck in ${r.holdingBay} has overstayed. Supervisor alerted.`],
  [t.atBay, "Under the rail gantry", "Spreader lowers onto the corner fittings."],
  [t.locked, "Road to rail", `${r.container} lifted across to wagon ${r.wagon}.`],
  [t.seated, "Seated on the wagon", "Track occupancy updates as the rake leaves."],
  [t.dock, "Pallet to the dock", `${r.pallet} brought to dock ${r.warehouse}.`],
  [t.received, "Receipt logged", `Dock ${r.warehouse} shows the pallet received.`],
  [t.berth, "Quay crane working", `${r.quayContainer} lifted from the vessel.`],
  [t.quaySet, "Set down on the quay", `${r.quayContainer} placed on ${r.quay}.`],
  [t.review, "One view of the park", "Road, rail, warehouse and berth events in one place."],
];
export const parkCaptionAt = (time) => captions.findLast(([start]) => time >= start);
