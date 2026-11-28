// Storyline for the Intellexa AI replay. All documents and records are synthetic.

export const timing = {
  intake: 0,
  read: 6,
  unclear: 9,
  index: 12,
  ask: 17,
  restricted: 20,
  answer: 23,
  cite: 26,
  followUp: 30,
  followAnswer: 32,
  review: 34,
  approved: 36,
  end: 40,
};

export const docs = [
  { id: "sop", name: "Conveyor maintenance SOP", ext: "PDF", type: "SOP", meta: "12 pages", source: "File share", read: "Text layer read", color: "#2f7d6b" },
  { id: "manual", name: "Plant safety manual", ext: "SCAN", type: "Manual", meta: "40 pages", source: "Scanner", read: "OCR complete", color: "#9a6a2e" },
  { id: "ptw", name: "Permit-to-work form PTW-07", ext: "JPG", type: "Form", meta: "1 page", source: "Email", read: "OCR complete", color: "#5b6fa8" },
  { id: "tender", name: "Tender T-112 conveyor belts", ext: "PDF", type: "Tender", meta: "36 pages", source: "Email", read: "Text layer read", color: "#7a5c8f", restricted: "Procurement only" },
  { id: "checklist", name: "Inspection checklist Q3", ext: "XLSX", type: "Spreadsheet", meta: "3 sheets", source: "File share", read: "Rows read", color: "#3c8a3f" },
  { id: "audit", name: "Fire safety audit", ext: "PDF", type: "Compliance", meta: "18 pages", source: "File share", read: "Text layer read", color: "#a84b3f" },
];

export const question = "What must be done before maintenance on Conveyor C-3?";
export const followUp = "Who signs the permit?";

export const chapters = [
  { name: "Collect", time: timing.intake },
  { name: "Read", time: timing.read },
  { name: "Index", time: timing.index },
  { name: "Ask", time: timing.ask },
  { name: "Answer", time: timing.answer },
  { name: "Follow-up", time: timing.followUp },
  { name: "Review", time: timing.review },
];
export const chapterAt = (time) => chapters.findLastIndex((chapter) => time >= chapter.time);

export const clock = (time) => "10:41:" + String(Math.floor(time)).padStart(2, "0");

const captions = [
  [0, "Six plant documents arrive", "PDFs, a scanned manual, a photo of a form and a spreadsheet are collected and sorted by type."],
  [timing.read, "Reading a scanned manual", "OCR turns the scanned page into text that can be searched."],
  [timing.unclear, "One value is unclear", "The revision number cannot be read with confidence, so it is held for a person to check."],
  [timing.index, "Indexing with metadata", "Each passage keeps its file, page, section and who is allowed to see it."],
  [timing.ask, "Ask in plain language", "A shift engineer asks what must happen before conveyor maintenance."],
  [timing.restricted, "Only permitted files are searched", "A tender also mentions conveyors, but it is restricted to Procurement."],
  [timing.answer, "An answer built from sources", "Each step of the answer links to the page it came from."],
  [timing.cite, "Check the original clause", "Source 1 opens page 14 of the safety manual with the clause highlighted."],
  [timing.followUp, "Ask a follow-up", "The earlier question stays in context, so the engineer can ask briefly."],
  [timing.followAnswer, "Answered from the permit form", "The answer points to the signature field on page 1."],
  [timing.review, "A person confirms the unclear value", "The document controller checks the scan and confirms Rev 4."],
  [timing.approved, "Every step is on record", "Uploads, extraction, questions, sources and approvals are logged."],
];

export const captionAt = (time) => captions.findLast(([start]) => time >= start);

export function toneAt(time) {
  if (time >= timing.unclear && time < timing.index) return "warn";
  if (time >= timing.restricted && time < timing.answer) return "warn";
  if (time >= timing.review && time < timing.approved) return "warn";
  return "ok";
}
