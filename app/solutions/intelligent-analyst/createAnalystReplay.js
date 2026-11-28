// 2D canvas replay of an analyst workspace: KPI trend -> variance -> shift split ->
// delay codes -> plain-language answer -> approved and tracked action.
import {
  action, answer, change, daily, days, dispatchTiming as t, late, lastWeek, previousLate, previousWeek,
  query, rate, reasons, shiftC, shiftRate, shifts, varianceFrom,
} from "./dispatchReplay";

const W = 1600, H = 900;
const C = {
  bg: "#dfe9e6", panel: "#f8fbfa", line: "#d3e1dc", ink: "#1b3530", soft: "#5d7770", mute: "#93a8a1",
  teal: "#1f9d76", tealSoft: "#c9ece0", grey: "#b9c8c3", alert: "#e5533d", alertSoft: "#fbe1dc",
  warn: "#d98a22", warnSoft: "#fbecd5", dark: "#16302b",
};
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (n) => { const x = clamp(n); return x * x * (3 - 2 * x); };
const prog = (time, from, length) => ease((time - from) / length);

// Panels in a 1600 x 900 workspace.
const P = {
  trend: { x: 40, y: 220, w: 970, h: 340 },
  analyst: { x: 1030, y: 100, w: 530, h: 460 },
  shift: { x: 40, y: 580, w: 480, h: 290 },
  reason: { x: 530, y: 580, w: 480, h: 290 },
  action: { x: 1030, y: 580, w: 530, h: 290 },
};
const pad = (r, p = 70) => ({ x: r.x - p, y: r.y - p, w: r.w + p * 2, h: r.h + p * 2 });
const overview = { x: 0, y: 0, w: W, h: H };
const tiles = { x: 20, y: 0, w: 1560, h: 560 };
// Camera: [start time, area to frame]. Each move takes `move` seconds.
const shots = [
  [0, overview], [1.2, tiles], [t.trend, pad(P.trend)], [t.query, pad(P.analyst)],
  [t.shifts, pad(P.shift)], [t.reasons, pad(P.reason)], [t.answer, pad(P.analyst)],
  [t.propose, pad(P.action)], [t.assign + 1.2, overview],
];
const move = 1.3;

export function createAnalystReplay(canvas) {
  const ctx = canvas.getContext("2d");
  let dpr = 1, cw = 1, ch = 1;

  // ---------- drawing helpers ----------
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }
  function fillR(x, y, w, h, r, color) { rr(x, y, w, h, r); ctx.fillStyle = color; ctx.fill(); }
  function text(value, x, y, size, color = C.ink, weight = 400, align = "left") {
    ctx.font = `${weight} ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
  }
  function width(value, size, weight = 400) { ctx.font = `${weight} ${size}px ${FONT}`; return ctx.measureText(value).width; }
  function chip(label, x, y, color, bg, size = 15, align = "left") {
    const w = width(label, size, 600) + 22;
    const left = align === "right" ? x - w : x;
    fillR(left, y, w, size + 14, (size + 14) / 2, bg);
    text(label, left + 11, y + size + 3, size, color, 600);
    return w;
  }
  function wrap(value, size, max, weight = 400) {
    ctx.font = `${weight} ${size}px ${FONT}`;
    const lines = [];
    let line = "";
    for (const word of value.split(" ")) {
      const next = line ? line + " " + word : word;
      if (line && ctx.measureText(next).width > max) { lines.push(line); line = word; } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }
  function typed(lines, chars) {
    const out = [];
    let left = chars;
    for (const line of lines) {
      if (left <= 0) break;
      out.push(line.slice(0, left));
      left -= line.length + 1;
    }
    return out;
  }
  function panel(r, title, subtitle, focus) {
    ctx.save();
    ctx.shadowColor = "rgb(16 48 43 / 12%)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    fillR(r.x, r.y, r.w, r.h, 16, C.panel);
    ctx.restore();
    rr(r.x, r.y, r.w, r.h, 16);
    ctx.lineWidth = focus ? 2.5 : 1;
    ctx.strokeStyle = focus ? C.teal : C.line;
    ctx.stroke();
    text(title, r.x + 24, r.y + 38, 21, C.ink, 700);
    if (subtitle) text(subtitle, r.x + 24, r.y + 62, 15, C.soft);
  }
  function pulse(x, y, time, color) {
    const k = (time * 1.3) % 1;
    ctx.beginPath();
    ctx.arc(x, y, 8 + k * 22, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 1 - k;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // ---------- header and KPI tiles ----------
  function header(time) {
    text("Intelligent SLA", 40, 58, 28, C.ink, 800);
    text("Dispatch performance · Operations", 262, 58, 18, C.soft, 500);
    const sources = [["ERP", "planned times"], ["Dispatch", "events & delay codes"], ["BI", "baseline"]];
    let x = 1560;
    for (let i = sources.length - 1; i >= 0; i--) {
      const [name, detail] = sources[i];
      const on = time >= 0.5 + i * 0.6;
      const label = `${name} · ${detail}`;
      const w = width(label, 15, 600) + 46;
      x -= w;
      fillR(x, 30, w, 36, 18, on ? C.tealSoft : "#e8efed");
      ctx.beginPath();
      ctx.arc(x + 18, 48, 5, 0, Math.PI * 2);
      ctx.fillStyle = on ? C.teal : C.mute;
      ctx.fill();
      if (on && time < 0.5 + i * 0.6 + 0.8) pulse(x + 18, 48, time, C.teal);
      text(label, x + 32, 53, 15, on ? C.ink : C.mute, 600);
      x -= 12;
    }
  }

  function kpiTiles(time) {
    const shown = prog(time, t.connected, 1);
    const flagged = time >= t.variance;
    const tilesData = [
      ["On-time dispatch · last week", Math.round(rate(lastWeek) * shown) + "%", flagged ? [`${change} pts`, C.alert, C.alertSoft] : null],
      ["Dispatches · last week", String(Math.round(lastWeek.total * shown)), [`Prev. ${previousWeek.total}`, C.soft, "#e8efed"]],
      ["Late dispatches", String(Math.round(late * shown)), flagged ? [`Prev. ${previousLate}`, C.alert, C.alertSoft] : null],
      ["Open actions", time >= t.assign ? "1" : "0", time >= t.assign ? [action.id, C.teal, C.tealSoft] : null],
    ];
    const w = (970 - 3 * 16) / 4;
    tilesData.forEach(([label, value, note], i) => {
      const x = 40 + i * (w + 16), y = 100;
      const hot = (i === 0 || i === 2) && flagged && time < t.propose;
      fillR(x, y, w, 104, 14, C.panel);
      rr(x, y, w, 104, 14);
      ctx.lineWidth = hot ? 2 : 1;
      ctx.strokeStyle = hot ? C.alert : C.line;
      ctx.stroke();
      text(label, x + 18, y + 30, 14, C.soft, 600);
      text(time < t.connected ? "—" : value, x + 18, y + 80, 36, hot ? C.alert : C.ink, 800);
      if (note) chip(note[0], x + w - 14, y + 56, note[1], note[2], 13, "right");
    });
  }

  // ---------- KPI trend ----------
  function trend(time, focus) {
    const r = P.trend;
    panel(r, "On-time dispatch by day", "Last 14 days · % of dispatches on time", focus);
    const left = r.x + 76, right = r.x + r.w - 40, top = r.y + 96, bottom = r.y + r.h - 64;
    const slots = daily.length + 1; // last slot = next weekly report
    const sx = (i) => left + (i + 0.5) * (right - left) / slots;
    const sy = (v) => bottom - (v - 70) / 30 * (bottom - top);
    for (const v of [70, 80, 90, 100]) {
      ctx.beginPath();
      ctx.moveTo(left, sy(v));
      ctx.lineTo(right, sy(v));
      ctx.strokeStyle = "#e3ece9";
      ctx.lineWidth = 1;
      ctx.stroke();
      text(v + "%", left - 12, sy(v) + 5, 13, C.mute, 500, "right");
    }
    daily.forEach((_, i) => text(days[i % 7], sx(i), bottom + 24, 13, C.mute, 600, "center"));
    text("Previous week", (sx(0) + sx(6)) / 2, bottom + 48, 13, C.soft, 600, "center");
    text("Last week", (sx(7) + sx(13)) / 2, bottom + 48, 13, C.soft, 600, "center");
    ctx.beginPath();
    ctx.moveTo((sx(6) + sx(7)) / 2, top - 10);
    ctx.lineTo((sx(6) + sx(7)) / 2, bottom + 34);
    ctx.strokeStyle = C.line;
    ctx.stroke();

    // Baseline
    const base = rate(previousWeek);
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.moveTo(left, sy(base));
    ctx.lineTo(right, sy(base));
    ctx.strokeStyle = C.soft;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
    text(`Baseline ${base}%`, sx(varianceFrom) - 30, sy(base) - 9, 13, C.soft, 700, "right");

    const drawn = prog(time, t.trend + 0.3, t.trendDrawn - t.trend - 0.3) * (daily.length - 1);
    if (time < t.trend) {
      text("Waiting for verified KPI data…", (left + right) / 2, (top + bottom) / 2, 17, C.mute, 500, "center");
      return;
    }
    // Variance band
    const flagged = time >= t.variance;
    if (flagged) {
      const a = prog(time, t.variance, 0.6);
      ctx.globalAlpha = a;
      fillR(sx(varianceFrom) - 18, top - 6, sx(13) - sx(varianceFrom) + 36, bottom - top + 12, 10, C.alertSoft);
      ctx.globalAlpha = 1;
    }
    // Line
    const point = (i) => [sx(i), sy(daily[i])];
    ctx.beginPath();
    ctx.moveTo(...point(0));
    const whole = Math.floor(drawn);
    for (let i = 1; i <= whole; i++) ctx.lineTo(...point(i));
    if (whole < daily.length - 1) {
      const f = drawn - whole, [ax, ay] = point(whole), [bx, by] = point(whole + 1);
      ctx.lineTo(ax + (bx - ax) * f, ay + (by - ay) * f);
    }
    ctx.strokeStyle = C.teal;
    ctx.lineWidth = 3.5;
    ctx.lineJoin = "round";
    ctx.stroke();
    for (let i = 0; i <= whole; i++) {
      const low = flagged && i >= varianceFrom;
      ctx.beginPath();
      ctx.arc(...point(i), low ? 6 : 5, 0, Math.PI * 2);
      ctx.fillStyle = low ? C.alert : C.teal;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = C.panel;
      ctx.stroke();
    }
    if (flagged) {
      const [lx, ly] = point(11);
      if (time < t.query) pulse(lx, ly, time, C.alert);
      const label = `Variance detected · ${change} pts week on week`;
      const w = width(label, 15, 700) + 26;
      const bx = sx(varianceFrom) - 18 + (sx(13) - sx(varianceFrom) + 36 - w) / 2;
      fillR(bx, top - 48, w, 32, 8, C.alert);
      text(label, bx + 13, top - 27, 15, "#fff", 700);
    }
    // Next weekly report slot
    const nx = sx(14);
    ctx.setLineDash([5, 6]);
    rr(nx - 26, top - 6, 52, bottom - top + 12, 10);
    ctx.strokeStyle = time >= t.followUp ? C.teal : C.line;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
    text("Next", nx, bottom + 24, 13, C.mute, 600, "center");
    text("report", nx, bottom + 48, 13, C.mute, 600, "center");
    if (time >= t.followUp) {
      const a = prog(time, t.followUp, 0.6);
      ctx.globalAlpha = a;
      const label = `${action.id} review`;
      const w = width(label, 14, 700) + 20;
      fillR(nx - w + 26, top + 10, w, 28, 8, C.teal);
      text(label, nx - w + 36, top + 29, 14, "#fff", 700);
      ctx.globalAlpha = 1;
    }
  }

  // ---------- shift variance ----------
  function shiftPanel(time, focus) {
    const r = P.shift;
    panel(r, "Shift variance", "On-time % · previous week vs last week", focus);
    const grow = prog(time, t.shifts + 0.4, 1.4);
    const flag = time >= t.shiftFlag;
    const left = r.x + 150, max = r.w - 270;
    shifts.forEach((s, i) => {
      const y = r.y + 88 + i * 54;
      const bad = flag && s === shiftC;
      text(s.name, r.x + 24, y + 16, 17, bad ? C.alert : C.ink, 700);
      text(s.hours, r.x + 24, y + 36, 12, C.mute, 500);
      const before = shiftRate(s, "before"), after = shiftRate(s, "after");
      fillR(left, y, max, 10, 5, "#edf2f0");
      fillR(left, y, max * before / 100 * grow, 10, 5, C.grey);
      fillR(left, y + 16, max, 18, 6, "#edf2f0");
      fillR(left, y + 16, max * after / 100 * grow, 18, 6, bad ? C.alert : C.teal);
      if (grow > 0.98) {
        text(after + "%", left + max + 12, y + 31, 17, bad ? C.alert : C.ink, 800);
        text(after - before + " pts", left + max + 60, y + 31, 13, bad ? C.alert : C.soft, 700);
      }
    });
    fillR(left, r.y + r.h - 28, 18, 8, 4, C.grey);
    text("Previous week", left + 26, r.y + r.h - 19, 12, C.soft, 600);
    fillR(left + 140, r.y + r.h - 30, 18, 12, 4, C.teal);
    text("Last week", left + 166, r.y + r.h - 19, 12, C.soft, 600);
    if (time < t.shifts) {
      ctx.globalAlpha = 0.75;
      fillR(r.x + 1, r.y + 76, r.w - 2, r.h - 77, 14, C.panel);
      ctx.globalAlpha = 1;
    }
  }

  // ---------- delay codes ----------
  function reasonPanel(time, focus) {
    const r = P.reason;
    panel(r, "Why dispatches were late", `Recorded delay codes · ${late} late dispatches last week`, focus);
    const grow = prog(time, t.reasons + 0.4, 1.3);
    const flag = time >= t.reasonFlag;
    const left = r.x + 24, max = r.w - 120;
    reasons.forEach((reason, i) => {
      const y = r.y + 88 + i * 52;
      const top = i === 0 && flag;
      text(reason.label, left, y + 14, 16, top ? C.alert : C.ink, 700);
      fillR(left, y + 24, max, 16, 6, "#edf2f0");
      const full = max * reason.count / late * grow;
      fillR(left, y + 24, full, 16, 6, top ? "#f2a294" : C.grey);
      if (top) fillR(left, y + 24, max * reason.shiftC / late * grow, 16, 6, C.alert);
      if (grow > 0.98) text(`${reason.count} of ${late}`, left + max + 14, y + 38, 15, top ? C.alert : C.ink, 800);
    });
    if (flag) {
      ctx.globalAlpha = prog(time, t.reasonFlag, 0.5);
      chip(`${reasons[0].shiftC} of ${reasons[0].count} on Shift C`, left, r.y + r.h - 44, C.alert, C.alertSoft, 14);
      ctx.globalAlpha = 1;
    }
    if (time < t.reasons) {
      ctx.globalAlpha = 0.75;
      fillR(r.x + 1, r.y + 76, r.w - 2, r.h - 77, 14, C.panel);
      ctx.globalAlpha = 1;
    }
  }

  // ---------- analyst conversation ----------
  function analyst(time, focus) {
    const r = P.analyst;
    panel(r, "Analyst", "Plain-language analysis · Operations role", focus);
    const x = r.x + 24, inner = r.w - 48;
    let y = r.y + 88;
    if (time < t.variance) {
      text(time < t.connected ? "Connecting sources…" : "Watching dispatch KPIs", x, y + 22, 16, C.mute, 500);
      return;
    }
    // Auto flag
    fillR(x, y, inner, 40, 10, C.alertSoft);
    text(`Flag: on-time dispatch ${change} pts, from Wednesday`, x + 14, y + 26, 15, C.alert, 700);
    y += 56;
    if (time < t.query) return;
    // Question bubble (typed)
    const chars = Math.floor((time - t.query) * 16);
    const q = query.slice(0, chars) + (chars < query.length ? "|" : "");
    const qw = Math.min(inner, width(query, 17, 600) + 32);
    fillR(r.x + r.w - 24 - qw, y, qw, 42, 12, C.dark);
    text(q, r.x + r.w - 24 - qw + 16, y + 27, 17, "#f1faf7", 600);
    y += 58;
    if (time < t.shifts) return;
    // Analysis steps
    const steps = [["KPI trend", t.shifts], ["Shift split", t.reasons], ["Delay codes", t.answer]];
    let sx = x;
    for (const [label, done] of steps) {
      const ok = time >= done;
      sx += chip((ok ? "✓ " : "… ") + label, sx, y, ok ? C.teal : C.soft, ok ? C.tealSoft : "#e8efed", 14) + 8;
    }
    y += 46;
    if (time < t.answer) return;
    // Answer (typed)
    const lines = wrap(answer, 17, inner - 32);
    const shown = typed(lines, Math.floor((time - t.answer) * 52));
    const bh = lines.length * 25 + 26;
    fillR(x, y, inner, bh, 12, "#eaf5f1");
    rr(x, y, inner, bh, 12);
    ctx.strokeStyle = C.tealSoft;
    ctx.lineWidth = 1;
    ctx.stroke();
    shown.forEach((line, i) => text(line, x + 16, y + 30 + i * 25, 17, C.ink, 500));
    if (shown.join(" ").length >= answer.length - 1) {
      text("Sources: dispatch events · delay codes · baseline", x + 4, y + bh + 24, 13, C.soft, 600);
    }
  }

  // ---------- recommendation and action ----------
  function actionPanel(time, focus) {
    const r = P.action;
    panel(r, time >= t.assign ? "Action tracker" : "Recommendation", time >= t.assign ? "Approved actions and owners" : "Needs human review before it is used", focus);
    const x = r.x + 24, inner = r.w - 48;
    if (time < t.propose) {
      text("No recommendation yet", x, r.y + 110, 16, C.mute, 500);
      return;
    }
    if (time < t.assign) {
      const approved = time >= t.approve;
      ctx.globalAlpha = prog(time, t.propose, 0.5);
      chip(approved ? "✓ Approved by shift supervisor" : "Proposed · awaiting approval", x, r.y + 82, approved ? C.teal : C.warn, approved ? C.tealSoft : C.warnSoft, 14);
      text(action.task, x, r.y + 140, 19, C.ink, 700);
      text("Why: " + action.why + ".", x, r.y + 168, 14, C.soft, 500);
      // Buttons
      const by = r.y + 196;
      fillR(x, by, 130, 44, 10, approved ? C.teal : C.dark);
      text(approved ? "Approved" : "Approve", x + 65, by + 28, 16, "#fff", 700, "center");
      rr(x + 142, by, 110, 44, 10);
      ctx.strokeStyle = C.line;
      ctx.stroke();
      text("Edit", x + 197, by + 28, 16, C.soft, 600, "center");
      ctx.globalAlpha = 1;
      // Pointer moving to Approve
      if (time > t.propose + 1.2 && time < t.approve + 0.9) {
        const m = prog(time, t.propose + 1.2, t.approve - t.propose - 1.6);
        const px = r.x + r.w - 60 + (x + 80 - (r.x + r.w - 60)) * m;
        const py = r.y + r.h - 20 + (by + 30 - (r.y + r.h - 20)) * m;
        if (time >= t.approve) {
          ctx.globalAlpha = 1 - clamp((time - t.approve) / 0.7);
          ctx.beginPath();
          ctx.arc(px, py, 10 + (time - t.approve) * 40, 0, Math.PI * 2);
          ctx.strokeStyle = C.teal;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + 24);
        ctx.lineTo(px + 7, py + 18);
        ctx.lineTo(px + 17, py + 17);
        ctx.closePath();
        ctx.fillStyle = C.ink;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      return;
    }
    // Ticket
    ctx.globalAlpha = prog(time, t.assign, 0.5);
    text(action.id, x, r.y + 108, 24, C.ink, 800);
    chip(time >= t.followUp ? "Tracking" : "Assigned", r.x + r.w - 24, r.y + 86, C.teal, C.tealSoft, 14, "right");
    const rows = [["Task", action.task], ["Owner", action.owner], ["Due", action.due], ["Review", action.review]];
    rows.forEach(([k, v], i) => {
      const y = r.y + 146 + i * 32;
      text(k, x, y, 14, C.mute, 600);
      text(v, x + 86, y, 15, C.ink, 600);
      if (i < rows.length - 1) fillR(x, y + 12, inner, 1, 0, "#e6eeeb");
    });
    ctx.globalAlpha = 1;
  }

  // ---------- camera ----------
  const view = { x: 0, y: 0, w: W, h: H };
  function cameraAt(time) {
    const i = shots.findLastIndex(([at]) => at <= time);
    const [at, rect] = shots[i];
    const prev = shots[Math.max(0, i - 1)][1];
    const k = i === 0 ? 1 : ease((time - at) / move);
    for (const key of ["x", "y", "w", "h"]) view[key] = prev[key] + (rect[key] - prev[key]) * k;
    // Gentle drift so held shots stay alive.
    const drift = 1 + 0.015 * Math.sin(time * 0.6);
    return { cx: view.x + view.w / 2, cy: view.y + view.h / 2, w: view.w * drift, h: view.h * drift };
  }
  const focusAt = (time) =>
    time < t.trend ? null : time < t.query ? "trend" : time < t.shifts ? "analyst" : time < t.reasons ? "shift"
      : time < t.answer ? "reason" : time < t.propose ? "analyst" : time < t.assign + 1.2 ? "action" : null;

  function draw(time) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Area left free for the overlays (readout on top, caption and chapters below).
    const portrait = cw < ch * 0.9;
    const area = portrait
      ? { x: cw * 0.03, y: ch * 0.14, w: cw * 0.94, h: ch * 0.54 }
      : { x: cw * 0.03, y: ch * 0.09, w: cw * 0.94, h: ch * 0.69 };
    const cam = cameraAt(time);
    const inset = portrait ? 110 : 0; // phones: tighter framing so text stays readable
    const s = Math.min(area.w / (cam.w - inset), area.h / (cam.h - inset));
    const ox = area.x + area.w / 2 - cam.cx * s, oy = area.y + area.h / 2 - cam.cy * s;
    ctx.setTransform(s * dpr, 0, 0, s * dpr, ox * dpr, oy * dpr);
    // Subtle dot grid backdrop
    ctx.fillStyle = "#cfdcd8";
    for (let gx = -400; gx <= W + 400; gx += 40) for (let gy = -400; gy <= H + 400; gy += 40) ctx.fillRect(gx, gy, 2, 2);
    const focus = focusAt(time);
    header(time);
    kpiTiles(time);
    trend(time, focus === "trend");
    analyst(time, focus === "analyst");
    shiftPanel(time, focus === "shift");
    reasonPanel(time, focus === "reason");
    actionPanel(time, focus === "action");
  }

  return {
    draw,
    resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(canvas.clientWidth, 1);
      ch = Math.max(canvas.clientHeight, 1);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    },
    dispose() {},
  };
}
