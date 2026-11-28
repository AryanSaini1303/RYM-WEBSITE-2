// Storyline for the rail yard replay: one rake, one siding, every step checked.
export const railTiming = {
  switchStart: 0.7,
  signalClear: 1.8,
  recordMatched: 3,
  onSiding: 6,
  wagonVerified: 10,
  chuteDown: 14,
  loadingStart: 14.7,
  loaded: 18.6,
  alert: 19,
  chuteRaising: 20.5,
  loaderBacking: 21.1,
  chuteRaised: 22,
  loaderClear: 22.7,
  authorised: 23.2,
  departure: 23.5,
  departed: 29,
  audit: 29,
  end: 34,
};
const t = railTiming;

export const rake = {
  id: "R-14",
  wagon: "WGN 218",
  siding: "Siding 2",
  units: 4,
  record: "FOIS-0471",
  log: "SHIFT-B 0471",
};

// Chapters shown in the bar under the replay.
export const stages = [
  { name: "Arrive", time: 0 },
  { name: "Verify", time: t.wagonVerified },
  { name: "Load", time: t.chuteDown },
  { name: "Safety", time: t.alert },
  { name: "Depart", time: t.authorised },
  { name: "Record", time: t.audit },
];
export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);

export const cameraAt = (time) => {
  if (time < t.onSiding) return { camera: "CAM 01", name: "Yard entry" };
  if (time < t.wagonVerified) return { camera: "CAM 02", name: "Siding approach" };
  if (time < t.chuteDown) return { camera: "CAM 03", name: "Wagon side" };
  if (time < t.alert) return { camera: "CAM 04", name: "Loading chute" };
  if (time < t.authorised) return { camera: "CAM 05", name: "Safety zone" };
  if (time < t.audit) return { camera: "CAM 06", name: "Departure" };
  return null;
};

export const toneAt = (time) => (time >= t.alert && time < t.loaderClear ? "alert" : "ok");

export const clock = (time) => "06:40:" + String(Math.floor(time)).padStart(2, "0");

// Short captions: the scene carries the detail, the caption names the moment.
const captions = [
  [0, "A rake arrives", `Entry camera picks up rake ${rake.id}.`],
  [t.signalClear, "Route set", `Points move to ${rake.siding}. Signal turns green.`],
  [t.recordMatched, "Arrival matched", "Linked to its movement record. No manual entry."],
  [t.onSiding, `Into ${rake.siding}`, "The rake follows the set route."],
  [t.wagonVerified, "Wagon checked", `${rake.wagon} read and matched to the manifest.`],
  [t.chuteDown, "Chute lowers", "Only over the verified wagon."],
  [t.loadingStart, "Loading", "Fill level tracked live."],
  [t.loaded, "Wagon full", "Ore flow stops."],
  [t.alert, "Loader too close", "Safety line crossed. Departure on hold."],
  [t.loaderClear, "Zone clear", "Chute up, loader back."],
  [t.authorised, "Cleared to depart", "All checks green."],
  [t.audit, "Shift record saved", "Every step linked, with camera evidence."],
];
export const railCaptionAt = (time) => captions.findLast(([start]) => time >= start);
