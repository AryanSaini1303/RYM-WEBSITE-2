// 2D canvas replay for Intellexa AI: documents are collected, read, indexed,
// searched by role, answered with page-linked sources, then reviewed and logged.
// All documents, names and records are synthetic.
import { docs, followUp, question, timing } from "./intellexaStory";

const C = {
  ink: "#1d3631",
  muted: "#5d756e",
  faint: "#9db1aa",
  line: "#d9e5e0",
  panel: "#ffffff",
  bar: "#15332d",
  accent: "#12735a",
  ok: "#1f9e78",
  okSoft: "#dff4ea",
  warn: "#c47a12",
  warnSoft: "#fdf0d9",
  lock: "#7d8c88",
  lockSoft: "#eef2f0",
  highlight: "rgba(255, 214, 92, 0.55)",
  paper: "#f6f3ea",
};
const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ramp = (time, start, end) => clamp((time - start) / (end - start));
const ease = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

// Arrival time of each document in the Collect chapter.
const arriveAt = (index) => 0.6 + index * 0.8;
const readDoneAt = (index) => timing.read + 0.5 + index * 0.7;
const indexedAt = (index) => timing.index + 0.4 + index * 0.55;
const typedCount = (time, start, text, speed = 26) => Math.floor(clamp((time - start) * speed, 0, text.length));

export function createDocumentWorkflow(canvas) {
  const ctx = canvas.getContext("2d");
  let width = 1;
  let height = 1;
  let dpr = 1;

  // ---------- drawing helpers ----------
  function rr(x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
  function fillRR(x, y, w, h, r, color) {
    rr(x, y, w, h, r);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function strokeRR(x, y, w, h, r, color, lineWidth = 1.5) {
    rr(x, y, w, h, r);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  function font(size, weight = 500, family = FONT) {
    ctx.font = `${weight} ${size}px ${family}`;
  }
  function text(value, x, y, size = 15, color = C.ink, weight = 500, align = "left", family = FONT) {
    font(size, weight, family);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(value, x, y);
    ctx.textAlign = "left";
  }
  function fit(value, maxWidth, size, weight = 500) {
    font(size, weight);
    if (ctx.measureText(value).width <= maxWidth) return value;
    let cut = value;
    while (cut.length > 1 && ctx.measureText(cut + "…").width > maxWidth) cut = cut.slice(0, -1);
    return cut.trimEnd() + "…";
  }
  function wrap(value, x, y, maxWidth, size, lineHeight, color = C.ink, weight = 500) {
    font(size, weight);
    const words = value.split(" ");
    let line = "";
    let lineY = y;
    for (const word of words) {
      const next = line ? line + " " + word : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        text(line, x, lineY, size, color, weight);
        line = word;
        lineY += lineHeight;
      } else {
        line = next;
      }
    }
    if (line) text(line, x, lineY, size, color, weight);
    return lineY + lineHeight;
  }
  function pill(label, x, y, tone = "ok", align = "right") {
    const tones = {
      ok: [C.okSoft, C.accent],
      warn: [C.warnSoft, C.warn],
      lock: [C.lockSoft, C.lock],
      new: ["#e6eef8", "#3d5f94"],
    };
    const [bg, fg] = tones[tone];
    font(11.5, 700);
    const w = ctx.measureText(label).width + 18;
    const left = align === "right" ? x - w : x;
    fillRR(left, y, w, 22, 11, bg);
    text(label, left + 9, y + 15.5, 11.5, fg, 700);
    return w;
  }
  function lockIcon(x, y, color = C.lock, s = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(6, 5, 3.6, Math.PI, 0);
    ctx.stroke();
    fillRR(0.5, 5, 11, 8.5, 2, color);
    ctx.restore();
  }
  function check(x, y, color = C.ok, s = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.lineTo(4, 9);
    ctx.lineTo(11, 0);
    ctx.stroke();
    ctx.restore();
  }
  function fileIcon(doc, x, y, w = 40, h = 48, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    const fold = w * 0.28;
    ctx.beginPath();
    ctx.moveTo(x, y + 4);
    ctx.arcTo(x, y, x + 4, y, 4);
    ctx.lineTo(x + w - fold, y);
    ctx.lineTo(x + w, y + fold);
    ctx.lineTo(x + w, y + h - 4);
    ctx.arcTo(x + w, y + h, x + w - 4, y + h, 4);
    ctx.lineTo(x + 4, y + h);
    ctx.arcTo(x, y + h, x, y + h - 4, 4);
    ctx.closePath();
    ctx.fillStyle = doc.color;
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.moveTo(x + w - fold, y);
    ctx.lineTo(x + w - fold, y + fold);
    ctx.lineTo(x + w, y + fold);
    ctx.closePath();
    ctx.fill();
    text(doc.ext, x + w / 2, y + h - h * 0.22, Math.max(8, w * 0.24), "#ffffff", 800, "center");
    ctx.restore();
  }
  function shadowPanel(x, y, w, h) {
    ctx.save();
    ctx.shadowColor = "rgba(16, 48, 43, 0.16)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    fillRR(x, y, w, h, 16, C.panel);
    ctx.restore();
  }
  function panelFrame(w, h, title, right, rightTone) {
    shadowPanel(0, 0, w, h);
    ctx.save();
    rr(0, 0, w, h, 16);
    ctx.clip();
    ctx.fillStyle = C.bar;
    ctx.fillRect(0, 0, w, 50);
    ctx.restore();
    text(title, 20, 32, 16, "#ffffff", 700);
    if (right) {
      font(12, 600);
      const rw = ctx.measureText(right).width + 20;
      fillRR(w - rw - 14, 13, rw, 24, 12, rightTone === "warn" ? "#5a4214" : "#21524a");
      text(right, w - rw - 4, 29.5, 12, rightTone === "warn" ? "#ffd58a" : "#bff0de", 600);
    }
  }
  function progressBar(x, y, w, value, color = C.ok) {
    fillRR(x, y, w, 6, 3, "#e6eeea");
    if (value > 0) fillRR(x, y, Math.max(6, w * value), 6, 3, color);
  }

  // ---------- document pages (paper space 430 x 490) ----------
  const PAPER = { x: 30, y: 66, w: 430, h: 494 };
  const CLAUSE = { x: 14, y: 199, w: 402, h: 66 };
  const SIGN = { x: 16, y: 300, w: 398, h: 108 };

  function greyLines(x, y, widths, step = 15) {
    widths.forEach((w, i) => fillRR(x, y + i * step, w, 6, 3, "#d6d2c6"));
  }

  function manualPage(time, mode) {
    const { w, h } = PAPER;
    ctx.save();
    // A scanned page: warm paper, faint skew and speckle.
    ctx.fillStyle = C.paper;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(120, 110, 90, 0.05)";
    for (let i = 0; i < 40; i++) ctx.fillRect((i * 97) % w, (i * 61) % h, 2, 2);
    text("PLANT SAFETY MANUAL", 22, 34, 11.5, "#77705f", 800);
    text("Rev R?4", 352, 34, 12, "#77705f", 700);
    text("6  Conveyor systems", 22, 74, 22, "#2b2a25", 800);
    text("6.1  General", 22, 108, 14.5, "#2b2a25", 700);
    greyLines(22, 120, [380, 360, 240]);
    text("6.2  Conveyor isolation", 22, 190, 14.5, "#2b2a25", 700);
    text("Isolate and lock out the conveyor drive at the", 22, 216, 14, "#2b2a25", 500);
    text("MCC before any maintenance or cleaning work", 22, 236, 14, "#2b2a25", 500);
    text("begins. Confirm zero energy before starting.", 22, 256, 14, "#2b2a25", 500);
    greyLines(22, 280, [380, 200]);
    text("6.3  Guarding", 22, 336, 14.5, "#2b2a25", 700);
    greyLines(22, 348, [385, 372, 390, 260, 300]);
    text("Page 14 of 40", w / 2, h - 20, 11.5, "#8a8474", 600, "center");

    const ocrBoxes = [
      { x: 16, y: 20, w: 170, h: 20 },
      { x: 16, y: 52, w: 262, h: 30 },
      { x: 16, y: 94, w: 120, h: 20 },
      { x: 16, y: 176, w: 200, h: 20 },
      { x: 16, y: 201, w: 336, h: 62 },
      { x: 16, y: 322, w: 120, h: 20 },
    ];
    const revision = { x: 346, y: 20, w: 66, h: 20 };

    if (mode === "ocr") {
      const scanY = ease(ramp(time, timing.read, timing.read + 2.6)) * h;
      ocrBoxes.forEach((box) => {
        if (box.y + box.h < scanY) strokeRR(box.x, box.y, box.w, box.h, 4, C.ok, 2);
      });
      if (revision.y + revision.h < scanY) {
        const unclear = time >= timing.unclear;
        if (unclear) fillRR(revision.x, revision.y, revision.w, revision.h, 4, "rgba(240, 168, 60, 0.25)");
        strokeRR(revision.x, revision.y, revision.w, revision.h, 4, unclear ? C.warn : C.ok, 2);
        if (unclear) {
          fillRR(revision.x - 40, revision.y + 26, 106, 22, 11, C.warn);
          text("Unclear value", revision.x + 13, revision.y + 41.5, 11.5, "#ffffff", 700, "center");
        }
      }
      if (scanY < h - 2) {
        const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY);
        grad.addColorStop(0, "rgba(95, 224, 176, 0)");
        grad.addColorStop(1, "rgba(95, 224, 176, 0.35)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, scanY - 40, w, 40);
        ctx.fillStyle = C.ok;
        ctx.fillRect(0, scanY - 2, w, 3);
      }
    }

    if (mode === "passages" || mode === "match") {
      const groups = [
        { y: 92, h: 76, label: "§6.1" },
        { y: 174, h: 140, label: "§6.2" },
        { y: 320, h: 108, label: "§6.3" },
      ];
      groups.forEach((group, i) => {
        const show = mode === "match" ? 1 : ease(ramp(time, timing.index + 0.5 + i * 0.6, timing.index + 1 + i * 0.6));
        if (show <= 0) return;
        ctx.globalAlpha = show * (mode === "match" && i !== 1 ? 0.4 : 1);
        ctx.strokeStyle = "#4aa98a";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        rr(10, group.y, w - 20, group.h, 6);
        ctx.stroke();
        ctx.setLineDash([]);
        fillRR(w - 64, group.y - 9, 52, 20, 10, "#4aa98a");
        text(group.label, w - 38, group.y + 5.5, 11.5, "#ffffff", 700, "center");
        ctx.globalAlpha = 1;
      });
      if (mode === "match" && time >= timing.restricted) {
        const glow = ease(ramp(time, timing.restricted, timing.restricted + 0.8));
        ctx.globalAlpha = glow * 0.55;
        fillRR(CLAUSE.x, CLAUSE.y, CLAUSE.w, CLAUSE.h, 6, C.highlight);
        ctx.globalAlpha = 1;
        if (glow > 0.5) pill("Top match", 232, 172, "ok", "left");
      }
    }

    if (mode === "cite") {
      const show = ease(ramp(time, timing.cite, timing.cite + 0.6));
      ctx.globalAlpha = show;
      fillRR(CLAUSE.x, CLAUSE.y, CLAUSE.w, CLAUSE.h, 6, C.highlight);
      strokeRR(CLAUSE.x, CLAUSE.y, CLAUSE.w, CLAUSE.h, 6, "#d9a520", 2);
      fillRR(CLAUSE.x + CLAUSE.w - 34, CLAUSE.y - 14, 34, 24, 12, C.accent);
      text("1", CLAUSE.x + CLAUSE.w - 17, CLAUSE.y + 3, 13, "#ffffff", 800, "center");
      ctx.globalAlpha = 1;
    }

    if (mode === "review") {
      const fixed = time >= timing.review + 1.3;
      fillRR(revision.x, revision.y, revision.w, revision.h, 4, fixed ? "rgba(95, 224, 176, 0.3)" : "rgba(240, 168, 60, 0.25)");
      strokeRR(revision.x, revision.y, revision.w, revision.h, 4, fixed ? C.ok : C.warn, 2);
      if (fixed) {
        fillRR(revision.x - 6, revision.y + 26, 78, 22, 11, C.accent);
        text("Rev 4", revision.x + 33, revision.y + 41.5, 11.5, "#ffffff", 700, "center");
      }
      const stamp = ease(ramp(time, timing.approved, timing.approved + 0.5));
      if (stamp > 0) {
        ctx.save();
        ctx.globalAlpha = stamp;
        ctx.translate(300, 420);
        ctx.rotate(-0.16);
        ctx.scale(1.4 - stamp * 0.4, 1.4 - stamp * 0.4);
        strokeRR(-82, -26, 164, 52, 8, C.accent, 3);
        text("REVIEWED", 0, -2, 18, C.accent, 800, "center");
        text("Document controller", 0, 16, 10.5, C.accent, 600, "center");
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function permitPage(time) {
    const { w, h } = PAPER;
    ctx.fillStyle = "#fbfbf8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#3d5f94";
    ctx.fillRect(0, 0, w, 52);
    text("PERMIT TO WORK", 22, 33, 17, "#ffffff", 800);
    text("PTW-07", w - 22, 33, 13, "#d8e3f5", 700, "right");
    const fields = [
      ["Work location", "Conveyor C-3"],
      ["Work type", "Mechanical maintenance"],
      ["Isolation point", "MCC panel 2"],
      ["Lock and tag applied", "Yes"],
    ];
    fields.forEach(([label, value], i) => {
      const y = 76 + i * 54;
      text(label.toUpperCase(), 22, y, 10.5, "#6a7a96", 700);
      strokeRR(18, y + 8, w - 36, 32, 4, "#cfd8e6", 1.2);
      text(value, 30, y + 30, 15, "#28406b", 600);
    });
    text("AUTHORISED BY (AREA IN-CHARGE)", 22, 322, 10.5, "#6a7a96", 700);
    strokeRR(18, 330, w - 36, 44, 4, "#cfd8e6", 1.2);
    ctx.strokeStyle = "#28406b";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(34, 362);
    ctx.bezierCurveTo(50, 340, 62, 368, 78, 352);
    ctx.bezierCurveTo(92, 340, 104, 364, 124, 350);
    ctx.stroke();
    text("Signature and time", w - 30, 362, 11, "#9aa6ba", 500, "right");
    text("Work must not start until this permit is", 22, 400, 12.5, "#4a5872", 500);
    text("signed by the area in-charge.", 22, 418, 12.5, "#4a5872", 500);
    text("Page 1 of 1", w / 2, h - 20, 11.5, "#8a93a6", 600, "center");
    const show = ease(ramp(time, timing.followAnswer, timing.followAnswer + 0.6));
    if (show > 0) {
      ctx.globalAlpha = show;
      fillRR(SIGN.x - 4, SIGN.y + 6, SIGN.w + 8, SIGN.h + 20, 6, C.highlight);
      strokeRR(SIGN.x - 4, SIGN.y + 6, SIGN.w + 8, SIGN.h + 20, 6, "#d9a520", 2);
      fillRR(SIGN.x + SIGN.w - 30, SIGN.y - 8, 34, 24, 12, C.accent);
      text("3", SIGN.x + SIGN.w - 13, SIGN.y + 9, 13, "#ffffff", 800, "center");
      ctx.globalAlpha = 1;
    }
  }

  // ---------- panels ----------
  const LIB = { w: 380, h: 580 };
  const WORK = { w: 590, h: 580 };
  const VIEW = { w: 490, h: 580 };

  function libraryPanel(time) {
    const arrived = docs.filter((_, i) => time >= arriveAt(i)).length;
    panelFrame(LIB.w, LIB.h, "Document library", arrived + " of 6 files");
    const asking = time >= timing.ask && time < timing.review;
    const cited = time >= timing.answer + 0.6 && time < timing.review ? { manual: 1, sop: 2, ptw: 3 } : {};
    docs.forEach((doc, i) => {
      const y = 66 + i * 78;
      const enter = ease(ramp(time, arriveAt(i), arriveAt(i) + 0.45));
      if (enter <= 0) {
        ctx.setLineDash([5, 5]);
        strokeRR(14, y, LIB.w - 28, 66, 10, C.line, 1.5);
        ctx.setLineDash([]);
        return;
      }
      ctx.save();
      ctx.globalAlpha = enter;
      ctx.translate((1 - enter) * -24, 0);
      const excluded = doc.restricted && asking;
      const isCited = cited[doc.id];
      fillRR(14, y, LIB.w - 28, 66, 10, isCited ? "#eef9f3" : excluded ? "#f4f6f5" : "#f7faf9");
      if (isCited) strokeRR(14, y, LIB.w - 28, 66, 10, "#8fd6b9", 1.5);
      ctx.globalAlpha = enter * (excluded ? 0.55 : 1);
      fileIcon(doc, 26, y + 10, 36, 44);
      text(fit(doc.name, 196, 14.5, 700), 74, y + 29, 14.5, C.ink, 700);
      const meta = doc.type + " · " + doc.meta;
      text(meta, 74, y + 50, 12, C.muted, 500);
      if (doc.restricted) {
        font(12, 500);
        const mw = ctx.measureText(meta).width;
        lockIcon(80 + mw, y + 39, C.lock, 0.9);
      }
      // Status pill.
      let label = "Collected";
      let tone = "new";
      if (time >= readDoneAt(i)) [label, tone] = [doc.read === "OCR complete" ? "OCR read" : "Text read", "ok"];
      if (time >= indexedAt(i)) [label, tone] = ["Indexed", "ok"];
      if (doc.restricted && time >= indexedAt(i)) [label, tone] = ["Restricted", "lock"];
      if (doc.id === "manual" && time >= timing.unclear && time < timing.approved) [label, tone] = ["1 to review", "warn"];
      if (doc.id === "manual" && time >= timing.approved) [label, tone] = ["Approved", "ok"];
      if (excluded) [label, tone] = ["Not searched", "lock"];
      pill(label, LIB.w - 24, y + 22, tone);
      ctx.globalAlpha = enter;
      if (isCited) {
        fillRR(LIB.w - 50, y - 8, 26, 22, 11, C.accent);
        text(String(isCited), LIB.w - 37, y + 7.5, 12, "#ffffff", 800, "center");
      }
      ctx.restore();
    });
    const footer = time >= timing.index + 3.5 ? "107 pages · 212 passages indexed" : time >= arriveAt(5) ? "107 pages collected" : "Collecting from configured sources";
    text(footer, 20, LIB.h - 22, 12.5, C.muted, 600);
  }

  function workIntake(time) {
    const sources = ["File share", "Scanner", "Email"];
    const srcX = (i) => 18 + i * 188;
    sources.forEach((name, i) => {
      fillRR(srcX(i), 66, 176, 44, 22, "#eef5f2");
      ctx.fillStyle = C.accent;
      ctx.beginPath();
      ctx.arc(srcX(i) + 22, 88, 8, 0, Math.PI * 2);
      ctx.fill();
      text(name, srcX(i) + 40, 93, 14, C.ink, 600);
    });
    text("Sorted by document type", 20, 146, 12.5, C.muted, 700);
    const bin = (i) => ({ x: 18 + (i % 3) * 188, y: 158 + Math.floor(i / 3) * 186, w: 176, h: 172 });
    docs.forEach((doc, i) => {
      const b = bin(i);
      const landed = time >= arriveAt(i) + 0.7;
      fillRR(b.x, b.y, b.w, b.h, 12, landed ? "#f3faf7" : "#f6f8f7");
      if (landed) strokeRR(b.x, b.y, b.w, b.h, 12, "#bfe5d4", 1.5);
      else {
        ctx.setLineDash([5, 5]);
        strokeRR(b.x, b.y, b.w, b.h, 12, C.line, 1.5);
        ctx.setLineDash([]);
      }
      text(doc.type.toUpperCase(), b.x + 14, b.y + 24, 11.5, landed ? C.accent : C.faint, 800);
      if (landed) {
        fileIcon(doc, b.x + 14, b.y + 38, 44, 54);
        wrap(doc.name, b.x + 14, b.y + 116, b.w - 28, 13.5, 17, C.ink, 700);
        if (doc.restricted) {
          lockIcon(b.x + b.w - 30, b.y + 12, C.lock, 1);
        }
        check(b.x + b.w - 30, b.y + 56, C.ok, 1.2);
      }
      // Flying card from its source to its bin.
      const flight = ramp(time, arriveAt(i), arriveAt(i) + 0.7);
      if (flight > 0 && flight < 1) {
        const s = sources.indexOf(doc.source);
        const p = ease(flight);
        const x0 = srcX(s) + 66;
        const y0 = 70;
        const x1 = b.x + 14;
        const y1 = b.y + 38;
        const x = x0 + (x1 - x0) * p;
        const y = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 40;
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.2)";
        ctx.shadowBlur = 12;
        fileIcon(doc, x, y, 44, 54);
        ctx.restore();
      }
    });
  }

  function workRead(time) {
    text("Text extraction by file", 20, 80, 12.5, C.muted, 700);
    docs.forEach((doc, i) => {
      const y = 92 + i * 40;
      fileIcon(doc, 20, y, 22, 28);
      text(fit(doc.name, 220, 13.5, 600), 52, y + 19, 13.5, C.ink, 600);
      const start = readDoneAt(i) - 0.9;
      const p = ease(ramp(time, start, readDoneAt(i)));
      const ocr = doc.read === "OCR complete";
      if (p >= 1) {
        const needsReview = doc.id === "manual" && time >= timing.unclear;
        pill(needsReview ? "OCR · 1 unclear" : doc.read, WORK.w - 20, y + 3, needsReview ? "warn" : "ok");
      } else {
        progressBar(290, y + 12, 180, p, ocr ? "#d9a520" : C.ok);
        text(ocr ? "OCR" : "Reading", WORK.w - 20, y + 19, 12, C.muted, 600, "right");
      }
    });
    const boxY = 352;
    const show = ease(ramp(time, timing.read + 2.2, timing.read + 2.8));
    if (show <= 0) return;
    ctx.globalAlpha = show;
    fillRR(18, boxY, WORK.w - 36, 210, 12, "#f5f9f7");
    text("Extracted from Plant safety manual, page 14", 34, boxY + 30, 13.5, C.accent, 700);
    const rows = [
      ["Document", "Plant safety manual"],
      ["Section", "6.2 Conveyor isolation"],
      ["Page", "14 of 40"],
      ["Revision", time >= timing.unclear ? "R?4" : "Reading…"],
    ];
    rows.forEach(([key, value], i) => {
      const y = boxY + 64 + i * 36;
      const rowShow = ease(ramp(time, timing.read + 2.4 + i * 0.4, timing.read + 2.8 + i * 0.4));
      ctx.globalAlpha = show * rowShow;
      text(key, 34, y, 13.5, C.muted, 600);
      const unclear = key === "Revision" && time >= timing.unclear;
      text(value, 170, y, 15, unclear ? C.warn : C.ink, 700, "left", unclear ? MONO : FONT);
      if (unclear) pill("Held for review, not guessed", WORK.w - 34, y - 16, "warn");
      else if (value !== "Reading…") check(WORK.w - 52, y - 12, C.ok, 1);
    });
    ctx.globalAlpha = 1;
  }

  const passages = [
    ["§6.2 Conveyor isolation", "Plant safety manual · p.14", null],
    ["Step 2: lock, tag and test", "Conveyor maintenance SOP · p.3", null],
    ["Authorisation", "Permit-to-work form · p.1", null],
    ["Belt specification and price", "Tender T-112 · p.8", "Procurement"],
    ["Monthly belt checks", "Inspection checklist · sheet 2", null],
    ["Fire exits near conveyors", "Fire safety audit · p.6", null],
  ];

  function workIndex(time) {
    const count = Math.round(212 * ease(ramp(time, timing.index + 0.2, timing.index + 3.6)));
    const tiles = [
      ["Documents", "6"],
      ["Passages", String(count)],
    ];
    tiles.forEach(([label, value], i) => {
      const x = 18 + i * 150;
      fillRR(x, 66, 138, 74, 12, "#f3f8f6");
      text(label, x + 14, 90, 12, C.muted, 700);
      text(value, x + 14, 126, 28, C.ink, 800);
    });
    fillRR(318, 66, WORK.w - 336, 74, 12, "#f3f8f6");
    text("Kept with every passage", 332, 90, 12, C.muted, 700);
    ["file", "page", "section", "role"].forEach((tag, i) => {
      const x = 332 + i * 58;
      fillRR(x, 104, 52, 24, 12, "#dff4ea");
      text(tag, x + 26, 120.5, 11.5, C.accent, 700, "center");
    });
    text("Search index", 20, 172, 12.5, C.muted, 700);
    passages.forEach(([title, where, role], i) => {
      const y = 184 + i * 62;
      const show = ease(ramp(time, indexedAt(i) - 0.3, indexedAt(i) + 0.2));
      if (show <= 0) return;
      ctx.save();
      ctx.globalAlpha = show;
      ctx.translate(0, (1 - show) * 14);
      fillRR(18, y, WORK.w - 36, 52, 10, role ? "#f4f6f5" : "#f7faf9");
      fillRR(18, y, 4, 52, 2, role ? C.lock : C.ok);
      text(title, 34, y + 22, 14, C.ink, 700);
      text(where, 34, y + 41, 12, C.muted, 500);
      if (role) {
        const w = pill(role + " only", WORK.w - 30, y + 15, "lock");
        lockIcon(WORK.w - 30 - w - 18, y + 19, C.lock, 0.9);
      } else {
        pill("All staff", WORK.w - 30, y + 15, "ok");
      }
      ctx.restore();
    });
  }

  function questionBox(y, value, typed, caretOn) {
    fillRR(18, y, WORK.w - 36, 56, 12, "#f3f8f6");
    strokeRR(18, y, WORK.w - 36, 56, 12, "#bfe5d4", 1.5);
    const shown = value.slice(0, typed);
    text(fit(shown, WORK.w - 90, 16, 600), 34, y + 34, 16, C.ink, 600);
    if (caretOn && typed < value.length) {
      font(16, 600);
      const cx = 36 + ctx.measureText(shown).width;
      ctx.fillStyle = C.accent;
      ctx.fillRect(cx, y + 18, 2, 22);
    }
  }

  const results = [
    ["Plant safety manual", "p.14 · §6.2", "Isolate and lock out the conveyor drive at the MCC…", 0.92],
    ["Conveyor maintenance SOP", "p.3 · step 2", "Apply your personal lock and tag, then test for zero energy…", 0.86],
    ["Permit-to-work form PTW-07", "p.1", "Work must not start until the permit is signed…", 0.71],
  ];

  function workAsk(time) {
    const typed = typedCount(time, timing.ask + 0.3, question);
    text("Question", 20, 80, 12.5, C.muted, 700);
    questionBox(90, question, typed, Math.floor(time * 3) % 2 === 0);
    const searching = time >= timing.ask + 2.4;
    if (!searching) return;
    const scope = time >= timing.restricted ? "Searching 5 of 6 files you are allowed to see" : "Searching the index…";
    text(scope, 20, 176, 13, C.muted, 600);
    results.forEach(([name, where, snippet, score], i) => {
      const y = 190 + i * 88;
      const show = ease(ramp(time, timing.ask + 2.8 + i * 0.35, timing.ask + 3.2 + i * 0.35));
      if (show <= 0) return;
      ctx.save();
      ctx.globalAlpha = show;
      fillRR(18, y, WORK.w - 36, 76, 10, i === 0 ? "#eef9f3" : "#f7faf9");
      fillRR(30, y + 14, 26, 26, 13, C.accent);
      text(String(i + 1), 43, y + 32, 13, "#ffffff", 800, "center");
      text(name, 68, y + 26, 14.5, C.ink, 700);
      font(14.5, 700);
      text(where, 76 + ctx.measureText(name).width, y + 26, 12.5, C.accent, 600);
      text(fit(snippet, WORK.w - 130, 13, 500), 68, y + 48, 13, C.muted, 500);
      text("Relevance", 68, y + 66, 10.5, C.faint, 700);
      progressBar(132, y + 59, 220, score * ease(ramp(time, timing.ask + 3 + i * 0.35, timing.ask + 4 + i * 0.35)));
      ctx.restore();
    });
    if (time >= timing.restricted) {
      const y = 190 + 3 * 88;
      const show = ease(ramp(time, timing.restricted, timing.restricted + 0.5));
      ctx.save();
      ctx.globalAlpha = show;
      ctx.setLineDash([5, 5]);
      strokeRR(18, y, WORK.w - 36, 64, 10, "#c5d0cc", 1.5);
      ctx.setLineDash([]);
      lockIcon(34, y + 22, C.lock, 1.3);
      text("Tender T-112 also mentions conveyor belts", 68, y + 28, 14, C.lock, 700);
      text("Not searched for this user. Restricted to the Procurement role.", 68, y + 49, 12.5, C.lock, 500);
      ctx.restore();
    }
  }

  const steps = [
    ["Get the permit to work signed by the area in-charge.", 3],
    ["Isolate and lock out the conveyor drive at the MCC.", 1],
    ["Apply your lock and tag, then test for zero energy.", 2],
  ];
  const sources = [
    [1, "Plant safety manual", "page 14 · §6.2"],
    [2, "Conveyor maintenance SOP", "page 3 · step 2"],
    [3, "Permit-to-work form PTW-07", "page 1"],
  ];
  const anchors = {};

  function userBubble(value, y) {
    font(14.5, 600);
    const w = Math.min(WORK.w - 80, ctx.measureText(value).width + 32);
    fillRR(WORK.w - 18 - w, y, w, 40, 14, C.bar);
    text(fit(value, w - 28, 14.5, 600), WORK.w - 18 - w + 16, y + 26, 14.5, "#ffffff", 600);
  }
  function citeChip(n, x, y, active) {
    fillRR(x, y, 24, 20, 10, active ? C.accent : "#dff4ea");
    text(String(n), x + 12, y + 14.5, 11.5, active ? "#ffffff" : C.accent, 800, "center");
  }

  function workAnswer(time) {
    userBubble(question, 66);
    fillRR(18, 120, WORK.w - 36, 196, 12, "#f5f9f7");
    text("Intellexa", 34, 146, 12, C.accent, 800);
    text("Before maintenance on Conveyor C-3:", 34, 172, 15.5, C.ink, 700);
    steps.forEach(([line, n], i) => {
      const show = ease(ramp(time, timing.answer + 0.6 + i * 0.7, timing.answer + 1 + i * 0.7));
      if (show <= 0) return;
      ctx.globalAlpha = show;
      const y = 206 + i * 34;
      text(i + 1 + ".", 34, y, 14.5, C.accent, 800);
      text(line, 56, y, 14.5, C.ink, 500);
      font(14.5, 500);
      citeChip(n, 62 + ctx.measureText(line).width, y - 15, time >= timing.cite && n === 1);
      ctx.globalAlpha = 1;
    });
    const listShow = ease(ramp(time, timing.answer + 2.6, timing.answer + 3));
    if (listShow <= 0) return;
    ctx.globalAlpha = listShow;
    text("Sources", 20, 348, 12.5, C.muted, 700);
    sources.forEach(([n, name, where], i) => {
      const y = 360 + i * 64;
      const active = n === 1 && time >= timing.cite;
      const pulse = active ? 0.5 + 0.5 * Math.sin((time - timing.cite) * 6) : 0;
      fillRR(18, y, WORK.w - 36, 54, 10, active ? "#eef9f3" : "#f7faf9");
      if (active) strokeRR(18, y, WORK.w - 36, 54, 10, `rgba(31, 158, 120, ${0.5 + pulse * 0.5})`, 2);
      citeChip(n, 32, y + 17, active);
      text(name, 68, y + 25, 14, C.ink, 700);
      text(where, 68, y + 44, 12.5, C.muted, 500);
      if (active) {
        pill("Open in viewer", WORK.w - 30, y + 16, "ok");
        anchors.source = { x: WORK.w - 18, y: y + 27 };
      }
    });
    ctx.globalAlpha = 1;
  }

  function workFollowUp(time) {
    userBubble(question, 66);
    fillRR(18, 118, WORK.w - 36, 50, 12, "#f5f9f7");
    text("3-step answer · 3 sources", 34, 149, 14, C.muted, 600);
    check(WORK.w - 48, 136, C.ok, 1);
    const typed = typedCount(time, timing.followUp + 0.3, followUp, 16);
    if (time < timing.followAnswer - 0.3) {
      text("Follow-up question", 20, 206, 12.5, C.muted, 700);
      questionBox(216, followUp, typed, Math.floor(time * 3) % 2 === 0);
      text("The earlier question about Conveyor C-3 stays in context.", 20, 306, 13, C.muted, 500);
      return;
    }
    userBubble(followUp, 186);
    const show = ease(ramp(time, timing.followAnswer, timing.followAnswer + 0.5));
    ctx.globalAlpha = show;
    fillRR(18, 240, WORK.w - 36, 150, 12, "#f5f9f7");
    text("Intellexa", 34, 266, 12, C.accent, 800);
    text("The area in-charge signs the permit to work.", 34, 296, 15.5, C.ink, 700);
    text("Work on Conveyor C-3 must not start before it is signed.", 34, 324, 14.5, C.ink, 500);
    citeChip(3, 34, 344, true);
    text("Permit-to-work form PTW-07 · page 1", 66, 359, 13, C.muted, 600);
    anchors.follow = { x: WORK.w - 18, y: 352 };
    ctx.globalAlpha = 1;
  }

  const audit = [
    ["10:41:01", "6 files collected and classified", "Intake"],
    ["10:41:09", "Revision value held for review", "OCR · manual p.14"],
    ["10:41:23", "Answer given with 3 sources", "Shift engineer"],
    ["10:41:23", "Tender T-112 excluded by role", "Access control"],
    ["10:41:36", "Revision confirmed as Rev 4", "Document controller"],
  ];

  function workReview(time) {
    fillRR(18, 66, WORK.w - 36, 214, 12, "#fffaf0");
    strokeRR(18, 66, WORK.w - 36, 214, 12, "#f0d6a4", 1.5);
    text("REVIEW TASK", 34, 92, 11.5, C.warn, 800);
    text("Revision number unclear", 34, 120, 17, C.ink, 700);
    text("Plant safety manual · page 14 · assigned to Document controller", 34, 142, 12.5, C.muted, 500);
    text("OCR read", 34, 180, 12, C.muted, 700);
    fillRR(34, 190, 120, 40, 8, "#ffffff");
    text("R?4", 52, 217, 17, C.warn, 700, "left", MONO);
    ctx.strokeStyle = C.faint;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(170, 210);
    ctx.lineTo(206, 210);
    ctx.lineTo(198, 203);
    ctx.moveTo(206, 210);
    ctx.lineTo(198, 217);
    ctx.stroke();
    text("Confirmed", 222, 180, 12, C.muted, 700);
    fillRR(222, 190, 140, 40, 8, "#ffffff");
    const typed = typedCount(time, timing.review + 0.6, "Rev 4", 7);
    text("Rev 4".slice(0, typed), 240, 217, 17, C.accent, 700, "left", MONO);
    if (time >= timing.approved) {
      fillRR(34, 242, 230, 28, 14, C.accent);
      check(48, 251, "#ffffff", 0.9);
      text("Approved and re-indexed", 68, 261, 13, "#ffffff", 700);
    } else {
      text("Waiting for a person to confirm", 34, 262, 13, C.warn, 600);
    }
    text("Audit log", 20, 316, 12.5, C.muted, 700);
    audit.forEach(([at, what, who], i) => {
      const show = ease(ramp(time, timing.approved + 0.3 + i * 0.4, timing.approved + 0.7 + i * 0.4));
      if (show <= 0) return;
      const y = 328 + i * 46;
      ctx.save();
      ctx.globalAlpha = show;
      ctx.translate(0, (1 - show) * 10);
      fillRR(18, y, WORK.w - 36, 38, 8, "#f7faf9");
      text(at, 30, y + 24, 12, C.muted, 600, "left", MONO);
      text(what, 110, y + 24, 13.5, C.ink, 600);
      text(who, WORK.w - 30, y + 24, 12, C.muted, 500, "right");
      ctx.restore();
    });
  }

  const workTitles = [
    [timing.review, "Review and audit", "Document controller"],
    [timing.followUp, "Ask Intellexa", "Shift engineer"],
    [timing.answer, "Ask Intellexa", "Shift engineer"],
    [timing.ask, "Ask Intellexa", "Shift engineer"],
    [timing.index, "Search index", "Role-aware"],
    [timing.read, "Text extraction", "OCR + text layer"],
    [0, "Document intake", "Classify by type"],
  ];

  function workPanel(time) {
    const [, title, tag] = workTitles.find(([start]) => time >= start);
    panelFrame(WORK.w, WORK.h, title, tag, time >= timing.review && time < timing.approved ? "warn" : undefined);
    anchors.source = null;
    anchors.follow = null;
    if (time < timing.read) workIntake(time);
    else if (time < timing.index) workRead(time);
    else if (time < timing.ask) workIndex(time);
    else if (time < timing.answer) workAsk(time);
    else if (time < timing.followUp) workAnswer(time);
    else if (time < timing.review) workFollowUp(time);
    else workReview(time);
  }

  function viewerPanel(time) {
    const permit = time >= timing.followUp && time < timing.review;
    const page = permit ? "PTW-07 · page 1 of 1" : time < timing.read ? "Incoming" : "Manual · page 14 of 40";
    panelFrame(VIEW.w, VIEW.h, "Source viewer", page);
    ctx.save();
    ctx.translate(PAPER.x, PAPER.y);
    if (time < timing.read) {
      // Stack of arriving documents.
      const count = docs.filter((_, i) => time >= arriveAt(i) + 0.3).length;
      if (!count) {
        text("Waiting for documents", PAPER.w / 2, PAPER.h / 2, 15, C.faint, 600, "center");
      }
      for (let i = 0; i < count; i++) {
        const doc = docs[i];
        const offset = (count - 1 - i) * 10;
        ctx.save();
        ctx.translate(offset, offset);
        ctx.shadowColor = "rgba(16, 48, 43, 0.14)";
        ctx.shadowBlur = 14;
        fillRR(30, 20, PAPER.w - 90, PAPER.h - 90, 6, i % 2 ? "#fbfbf8" : C.paper);
        ctx.restore();
        if (i === count - 1) {
          ctx.save();
          ctx.translate(offset, offset);
          fileIcon(doc, 56, 50, 56, 68);
          wrap(doc.name, 56, 160, PAPER.w - 160, 19, 24, C.ink, 800);
          text(doc.type + " · " + doc.meta, 56, 222, 13.5, C.muted, 600);
          text("From " + doc.source.toLowerCase(), 56, 244, 13.5, C.muted, 600);
          greyLines(56, 280, [240, 260, 220, 250, 180, 230, 140]);
          ctx.restore();
        }
      }
    } else if (permit) {
      ctx.shadowColor = "rgba(16, 48, 43, 0.14)";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#fbfbf8";
      ctx.fillRect(0, 0, PAPER.w, PAPER.h);
      ctx.shadowBlur = 0;
      permitPage(time);
    } else {
      ctx.shadowColor = "rgba(16, 48, 43, 0.14)";
      ctx.shadowBlur = 14;
      ctx.fillStyle = C.paper;
      ctx.fillRect(0, 0, PAPER.w, PAPER.h);
      ctx.shadowBlur = 0;
      const mode = time < timing.index ? "ocr" : time < timing.ask ? "passages" : time < timing.cite ? "match" : time < timing.followUp ? "cite" : "review";
      manualPage(time, mode);
    }
    ctx.restore();
  }

  // ---------- layout ----------
  function background() {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, "#e6efec");
    grad.addColorStop(1, "#d4e3de");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "rgba(29, 54, 49, 0.06)";
    const step = 26;
    for (let x = step / 2; x < width; x += step) {
      for (let y = step / 2; y < height; y += step) ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  function connector(from, to, time, start) {
    const p = ease(ramp(time, start, start + 0.6));
    if (p <= 0) return;
    ctx.save();
    ctx.strokeStyle = C.ok;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -time * 30;
    ctx.globalAlpha = p;
    const mx = (from.x + to.x) / 2;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.bezierCurveTo(mx, from.y, mx, to.y, from.x + (to.x - from.x) * p, from.y + (to.y - from.y) * p);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = C.ok;
    ctx.beginPath();
    ctx.arc(from.x, from.y, 5, 0, Math.PI * 2);
    ctx.fill();
    if (p >= 1) {
      ctx.beginPath();
      ctx.arc(to.x, to.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPanel(fn, time, x, y, scale, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    fn(time);
    ctx.restore();
  }

  function landscape(time) {
    // Design space 1600 x 900, panels kept above the caption area.
    const s = Math.min(width / 1600, height / 900);
    const ox = (width - 1600 * s) / 2;
    const oy = (height - 900 * s) / 2;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(s, s);
    const top = 78;
    const lib = { x: 40, y: top };
    const work = { x: 446, y: top };
    const view = { x: 1062, y: top };
    drawPanel(libraryPanel, time, lib.x, lib.y, 1);
    drawPanel(workPanel, time, work.x, work.y, 1);
    drawPanel(viewerPanel, time, view.x, view.y, 1);
    if (anchors.source) {
      connector(
        { x: work.x + anchors.source.x, y: work.y + anchors.source.y },
        { x: view.x + PAPER.x + CLAUSE.x, y: view.y + PAPER.y + CLAUSE.y + CLAUSE.h / 2 },
        time,
        timing.cite,
      );
    }
    if (anchors.follow) {
      connector(
        { x: work.x + anchors.follow.x, y: work.y + anchors.follow.y },
        { x: view.x + PAPER.x + SIGN.x - 4, y: view.y + PAPER.y + SIGN.y + 60 },
        time,
        timing.followAnswer + 0.3,
      );
    }
    ctx.restore();
  }

  // Phones: one panel at a time, switching to the source page when it matters.
  const viewerWindows = [
    [timing.read, timing.index],
    [timing.cite, timing.followUp],
    [timing.followAnswer + 0.6, timing.review],
    [timing.approved, timing.approved + 1.6],
  ];
  const switches = [0, ...viewerWindows.flat()];

  function portrait(time) {
    const s = width / 900;
    const usable = height / s;
    ctx.save();
    ctx.scale(s, s);
    const showViewer = viewerWindows.some(([a, b]) => time >= a && time < b);
    const last = switches.filter((at) => time >= at).pop() ?? 0;
    const alpha = ease(ramp(time, last, last + 0.35));
    const panel = showViewer ? VIEW : WORK;
    const top = 130;
    // The panel may run slightly under the caption; the key content sits at the top.
    const avail = Math.max(300, usable - top - 230);
    const scale = Math.min(860 / panel.w, avail / panel.h);
    const x = (900 - panel.w * scale) / 2;
    drawPanel(showViewer ? viewerPanel : workPanel, time, x, top, scale, alpha);
    ctx.restore();
  }

  function draw(time) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    background();
    if (width / height < 1.05) portrait(time);
    else landscape(time);
  }

  return {
    draw,
    resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    },
    dispose() {
      canvas.width = 1;
      canvas.height = 1;
    },
  };
}
