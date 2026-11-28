// Storyline for the Platform & Integration Services replay.
// One synthetic truck movement crosses every connected system. All IDs and values are illustrative.

export const record = {
  vehicle: "T-218",
  camera: "CAM-03",
  weighbridge: "WB-2",
  plc: "PLC-2",
  shipment: "SH-804",
  transaction: "WB-218",
  gross: "32,480 kg",
  grossKg: 32480,
  receipt: "ERP-771",
};

export const timing = {
  connect: 0,
  enterprise: 3.5,
  arrive: 7,
  read: 11,
  match: 14,
  act: 18,
  scada: 20.5,
  post: 24,
  timeout: 26,
  retry: 30,
  sovereign: 33,
  trace: 37,
  end: 43,
};

// When each system comes online during the Connect chapter.
export const onlineAt = {
  edge: 0.2,
  cam: 0.6,
  wb: 1.3,
  plc: 2.0,
  scada: 2.7,
  ai: 3.6,
  erp: 4.3,
  fois: 5.0,
  ops: 5.7,
  net: 0,
};

export const chapters = [
  { name: "Connect", time: timing.connect },
  { name: "Capture", time: timing.arrive },
  { name: "Match", time: timing.match },
  { name: "Act", time: timing.act },
  { name: "Post to ERP", time: timing.post },
  { name: "Stay on site", time: timing.sovereign },
  { name: "Trace", time: timing.trace },
];
export const chapterAt = (time) => chapters.findLastIndex((chapter) => time >= chapter.time);

export const clock = (time) => "07:12:" + String(Math.floor(time)).padStart(2, "0");

// Trace rows shown in the final chapter. Times match the replay clock.
export const trace = [
  ["07:12:08", `${record.camera} frame linked`, `Plate read as ${record.vehicle}`],
  ["07:12:11", `${record.weighbridge} stable weight`, record.gross],
  ["07:12:16", `Matched shipment ${record.shipment}`, "Weight within tolerance"],
  ["07:12:19", `${record.plc} relay command`, "Barrier opened"],
  ["07:12:22", "SCADA tag write", "Acknowledged"],
  ["07:12:26", "ERP did not reply", "Held in outbox", "warn"],
  ["07:12:31", `ERP receipt ${record.receipt}`, "Same key, no duplicate"],
];

const captions = [
  [0, "Connect field systems to the edge", "The camera, weighbridge, PLC and SCADA connect to an edge appliance on the site network."],
  [timing.enterprise, "Connect the enterprise side", "Custom connectors link the platform to the ERP, FOIS where authorised, and the control room."],
  [timing.arrive, `Truck ${record.vehicle} reaches Gate 2`, "The camera stream and the weighbridge reading reach the edge at the same time."],
  [timing.read, "Read and weigh on site", `The vision model reads the plate and the weight settles at ${record.gross}.`],
  [timing.match, "Check against the ERP record", `Plate and weight are matched to shipment ${record.shipment}. The weight is within tolerance.`],
  [timing.act, "Open the barrier through the PLC", `A relay command goes to ${record.plc} and the barrier opens.`],
  [timing.scada, "SCADA gets the same event", `Gate status and weighment ${record.transaction} are written to SCADA tags, and SCADA confirms.`],
  [timing.post, "Post the weighment to the ERP", `The connector sends ${record.transaction} with a unique transaction key.`],
  [timing.timeout, "The ERP link times out", `No receipt arrives, so ${record.transaction} waits in the outbox. Nothing is lost.`],
  [timing.retry, "Retry with the same key", `The ERP recognises ${record.transaction} and returns ${record.receipt}. No duplicate entry.`],
  [timing.sovereign, "Data stays on site", "Video, models and records are processed inside the site network. Outside paths stay closed unless approved."],
  [timing.trace, "One trace for every step", `Camera frame, weight, PLC command, SCADA reply and ERP receipt are linked to ${record.transaction}.`],
];

export const captionAt = (time) => captions.findLast(([start]) => time >= start);

export function toneAt(time) {
  if (time >= timing.timeout && time < timing.retry) return "warn";
  return "ok";
}
