// Storyline and synthetic data for the Intelligent Analyst replay.
// One KPI, one variance, one explained cause, one approved action.

export const dispatchTiming = {
  connected: 2.6,
  trend: 4.5,
  trendDrawn: 8,
  variance: 8.2,
  query: 11,
  shifts: 14.8,
  shiftFlag: 16.5,
  reasons: 18.3,
  reasonFlag: 19.8,
  answer: 21,
  propose: 25,
  approve: 28,
  assign: 30,
  followUp: 32.5,
  end: 36,
};
const t = dispatchTiming;

// Weekly totals (synthetic). 100 dispatches each week.
export const previousWeek = { total: 100, onTime: 95 };
export const lastWeek = { total: 100, onTime: 84 };
export const late = lastWeek.total - lastWeek.onTime;
export const previousLate = previousWeek.total - previousWeek.onTime;
export const rate = ({ onTime, total }) => Math.round(onTime / total * 100);
export const change = rate(lastWeek) - rate(previousWeek);

// Daily on-time %. Each week averages to its weekly rate (95% and 84%).
export const days = ["M", "T", "W", "T", "F", "S", "S"];
export const daily = [96, 95, 94, 96, 95, 94, 95, 93, 92, 84, 80, 79, 80, 80];
export const varianceFrom = 9; // Wednesday of last week

// Shift split. Totals add up to the weekly numbers above.
export const shifts = [
  { name: "Shift A", hours: "06:00–14:00", total: 35, before: 34, after: 33 },
  { name: "Shift B", hours: "14:00–22:00", total: 35, before: 33, after: 32 },
  { name: "Shift C", hours: "22:00–06:00", total: 30, before: 28, after: 19 },
];
export const shiftRate = (shift, key) => Math.round(shift[key] / shift.total * 100);
export const shiftC = shifts[2];
export const shiftCLate = shiftC.total - shiftC.after;

// Recorded delay codes for the 16 late dispatches last week.
export const reasons = [
  { label: "Carrier pickup delay", count: 10, shiftC: 9 },
  { label: "Stock picked late", count: 4, shiftC: 2 },
  { label: "Documentation delay", count: 2, shiftC: 0 },
];

export const query = "Why did on-time dispatch fall last week?";
export const answer =
  `On-time dispatch fell from ${rate(previousWeek)}% to ${rate(lastWeek)}% last week. ` +
  `Most of the drop came from Shift C: ${shiftRate(shiftC, "after")}% on time, down from ${shiftRate(shiftC, "before")}%. ` +
  `${reasons[0].shiftC} of its ${shiftCLate} late dispatches were recorded as carrier pickup delays.`;

export const action = {
  id: "DSP-016",
  owner: "Dispatch Operations",
  task: "Confirm carrier pickup slots before Shift C",
  why: `${reasons[0].shiftC} of ${shiftCLate} late Shift C dispatches were carrier pickup delays`,
  due: "Before the next dispatch shift",
  review: "Next weekly KPI report",
};

// Chapters shown under the replay.
export const stages = [
  { name: "Connect", time: 0 },
  { name: "Detect", time: t.trend },
  { name: "Ask", time: t.query },
  { name: "Explain", time: t.shifts },
  { name: "Recommend", time: t.propose },
  { name: "Track", time: t.assign },
];
export const stageAt = (time) => stages.findLastIndex((stage) => time >= stage.time);

export const toneAt = (time) =>
  time >= t.variance && time < t.query ? "alert" : time >= t.shiftFlag && time < t.approve ? "warn" : "ok";

export const clock = (time) => "08:30:" + String(Math.floor(time)).padStart(2, "0");

// Short captions: the chart carries the detail, the caption names the moment.
const captions = [
  [0, "Sources connected", "ERP, dispatch events and BI baseline."],
  [t.connected, "KPIs refreshed", `${previousWeek.total + lastWeek.total} dispatches over two weeks, verified.`],
  [t.trend, "Daily KPI trend", "On-time dispatch, last 14 days."],
  [t.variance, "Variance detected", `Below the ${rate(previousWeek)}% baseline from Wednesday.`],
  [t.query, "Ask in plain language", query],
  [t.shifts, "Split by shift", "Shifts A and B held steady."],
  [t.shiftFlag, "Shift C stands out", `${shiftRate(shiftC, "after")}% on time, down from ${shiftRate(shiftC, "before")}%.`],
  [t.reasons, "Check the delay codes", `Carrier pickup delay: ${reasons[0].count} of ${late} late.`],
  [t.answer, "Cause explained", "In plain language, with its sources."],
  [t.propose, "Action proposed", action.task + "."],
  [t.approve, "Supervisor approves", "The analyst suggests. People decide."],
  [t.assign, "Assigned", `${action.id} goes to ${action.owner}.`],
  [t.followUp, "Tracked to closure", `Reviewed in the ${action.review.toLowerCase()}.`],
];
export const analystCaptionAt = (time) => captions.findLast(([start]) => time >= start);
