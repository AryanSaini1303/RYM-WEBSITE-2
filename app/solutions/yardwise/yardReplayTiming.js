// Storyline for the YardWise replay: one container from gate to slot, one pallet to the dock.
export const yardTiming = {
  readId: 1.6,
  matched: 3,
  gateOpen: 3.4,
  drive: 4.4,
  reserve: 6,
  position: 10.5,
  locked: 12,
  travel: 13.8,
  alert: 15,
  clear: 17.1,
  resume: 17.6,
  lower: 20,
  placed: 22,
  release: 22.4,
  truckOut: 22.6,
  dock: 23.5,
  received: 26.8,
  audit: 29.5,
  end: 35,
};
const t = yardTiming;

export const trackedContainer = {
  id: "YW 0248",
  slot: "A-03",
  dock: "D02",
  booking: "BK-5512",
  asn: "ASN 7731",
  cartons: 24,
  crane: "RTG 2",
  log: "YARD-LOG 0917",
};

// Ground slots, row A nearest the transfer lane. Shared by the 3D scene and the overlay card.
export const yardRows = [["A", 0], ["B", -3.6], ["C", -7]];
export const yardColumns = [-10, -3.3, 3.4, 10.1];
// Free slots the planner scores. The first one wins.
export const candidates = [
  { slot: "A-03", score: 96, note: "Shortest move" },
  { slot: "B-04", score: 72, note: "Longer move" },
  { slot: "C-02", score: 58, note: "Needs reshuffle" },
];
export const isFree = (slot) => candidates.some((item) => item.slot === slot);

export const stages = [
  { name: "Gate", time: 0 },
  { name: "Plan", time: t.reserve },
  { name: "Lift", time: t.position },
  { name: "Safety", time: t.alert },
  { name: "Place", time: t.resume },
  { name: "Receive", time: t.dock },
  { name: "Record", time: t.audit },
];
export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);

export const cameraAt = (time) => {
  if (time < t.reserve) return { camera: "CAM 01", name: "Gate lane" };
  if (time < t.position) return { camera: "CAM 02", name: "Yard overview" };
  if (time < t.alert) return { camera: "CAM 03", name: trackedContainer.crane };
  if (time < t.resume) return { camera: "CAM 04", name: "Crane zone" };
  if (time < t.dock) return { camera: "CAM 05", name: `Slot ${trackedContainer.slot}` };
  if (time < t.audit) return { camera: "CAM 06", name: `Dock ${trackedContainer.dock}` };
  return null;
};

export const toneAt = (time) => (time >= t.alert && time < t.clear ? "alert" : "ok");

export const clock = (time) => "07:12:" + String(Math.floor(time)).padStart(2, "0");

const c = trackedContainer;
// Short captions: the scene carries the detail, the caption names the moment.
const captions = [
  [0, "A truck reaches the gate", "Gate camera picks up the trailer."],
  [t.readId, "Container read", `${c.id} read from the door. No clipboard.`],
  [t.matched, "Booking matched", `Linked to ${c.booking}. Barrier opens.`],
  [t.reserve, "Best slot chosen", `3 free slots scored. ${c.slot} wins.`],
  [t.position, "Under the crane", `${c.crane} lowers onto the corner fittings.`],
  [t.locked, "Locked and lifting", "All four twist-locks confirmed."],
  [t.alert, "Person in crane zone", "Hoist pauses automatically."],
  [t.clear, "Zone clear", "Move resumes."],
  [t.lower, "Lowering into the slot", `Right on ${c.slot}.`],
  [t.placed, "Slot occupied", "Yard map updates instantly."],
  [t.dock, "Pallet to the dock", `${c.asn} arrives at ${c.dock}.`],
  [t.received, "Receipt recorded", `${c.cartons} of ${c.cartons} cartons. Stock updated.`],
  [t.audit, "Shift record saved", "Every move linked, with camera evidence."],
];
export const yardCaptionAt = (time) => captions.findLast(([start]) => time >= start);
