// Storyline for the Nexora One replay: one enterprise order moving through
// CRM, HRM, ERP and a shared dashboard on one connected workflow layer.
export const order = {
  id: "NX-042",
  item: "Pump assembly PA-24",
  required: 24,
  available: 18,
  purchaseRequest: "PR-042",
  dispatchNote: "DN-042",
  shift: "Shift B",
};
export const shortfall = Math.max(0, order.required - order.available);

// Synthetic dispatch crew for the HRM roster.
export const crew = [
  ["RK", "R. Kumar", "Dispatch lead"],
  ["AS", "A. Singh", "Loader"],
  ["MD", "M. Das", "Loader"],
  ["PN", "P. Nair", "Driver"],
];

export const timing = {
  leadIn: 0.4,
  assigned: 2.2,
  proposal: 3.6,
  won: 5.4,
  shared: 7,
  sharedDone: 8.8,
  roster: 9.5,
  crewChecks: [10, 10.6, 11.2, 11.8],
  crewReady: 12.4,
  stock: 13.5,
  short: 13.9,
  prRaised: 15.5,
  approved: 17.5,
  received: 19,
  dispatch: 20.5,
  billing: 22.5,
  review: 24.5,
  reviewDone: 25.8,
  summary: 26.5,
  audit: 29,
  end: 33,
};
const t = timing;

// Chapters shown in the bar under the replay.
export const chapters = [
  { name: "Lead", time: 0 },
  { name: "Share", time: t.shared },
  { name: "Crew", time: t.roster },
  { name: "Stock", time: t.stock },
  { name: "Dispatch", time: t.dispatch },
  { name: "Review", time: t.review },
];
export const stageAt = (time) => chapters.findLastIndex((chapter) => time >= chapter.time);

// Which system is in focus, for the readout.
export const systemAt = (time) => {
  if (time < t.shared) return ["CRM", "Sales pipeline"];
  if (time < t.roster) return ["Nexora One", "Workflow layer"];
  if (time < t.stock) return ["HRM", "Shift roster"];
  if (time < t.review) return ["ERP", "Stock and dispatch"];
  return ["BI", "Operations view"];
};

export const toneAt = (time) => (time >= t.short && time < t.received ? "warn" : "ok");

export const clock = (time) => "10:04:" + String(Math.floor(time)).padStart(2, "0");

// Short captions: the board shows the detail, the caption names the moment.
const captions = [
  [0, "An enterprise lead arrives", `Buyer asks for ${order.required} pump assemblies.`],
  [t.assigned, "Assigned to Solutions", "Owner and next step set in CRM."],
  [t.proposal, "Proposal sent", "The deal moves along the pipeline."],
  [t.won, "Deal won", `Sales order ${order.id} is created.`],
  [t.shared, "One record, every team", `${order.id} reaches HR and ERP. No re-entry.`],
  [t.roster, "Crew check", `${order.shift} roster matched to attendance.`],
  [t.crewReady, "Crew ready", `${crew.length} of ${crew.length} present for dispatch.`],
  [t.stock, "Stock check", `${order.available} ready to pick. ${shortfall} short.`],
  [t.prRaised, "Purchase request raised", `${order.purchaseRequest} asks for the ${shortfall} missing units.`],
  [t.approved, "Approval recorded", "Purchasing approves. Name and time are logged."],
  [t.received, "Stock received", `${order.required} of ${order.required} ready to pick.`],
  [t.dispatch, "Dispatch released", "Order, crew and stock are all green."],
  [t.billing, "Billing in step", "Invoice draft linked to the same order."],
  [t.review, "One shared view", "Each role sees the same order in its own dashboard."],
  [t.summary, "AI-assisted summary", "What happened, in plain words."],
  [t.audit, "Full audit trail", "Every step stamped with owner and time."],
];
export const captionAt = (time) => captions.findLast(([start]) => time >= start);

export const summary = `${order.id} dispatched in full. The ${shortfall}-unit stock gap was closed by ${order.purchaseRequest}. ${order.shift} crew present. Invoice draft ready for Finance.`;

export const auditTrail = [
  [t.won, "Deal won", "Sales"],
  [t.crewReady, "Crew verified", "HR"],
  [t.approved, order.purchaseRequest + " approved", "Purchasing"],
  [t.dispatch, "Dispatch released", "Fulfilment"],
  [t.billing, "Invoice drafted", "Finance"],
];
