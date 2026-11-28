// 2D board for the Nexora One replay: CRM, HRM, ERP and a dashboard joined by
// one workflow layer. The same order record travels between them.
import { auditTrail, clock, crew, order, shortfall, summary, timing as t } from "./orderReplay";

const C = {
  bg: "#e2ebe8",
  dot: "#c6d7d2",
  card: "#ffffff",
  head: "#173430",
  ink: "#1d3833",
  muted: "#5d746d",
  soft: "#eef4f2",
  line: "#d8e4e0",
  mint: "#5fe0b0",
  teal: "#1f7a6a",
  okBg: "#dcf4ea",
  warn: "#c47a12",
  warnLine: "#f0a23b",
  warnBg: "#fbeed6",
  idle: "#b7c9c3",
};
const CW = 260; // card size in design units
const CH = 300;
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const clamp01 = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => {
  const x = clamp01(n);
  return x * x * (3 - 2 * x);
};
const span = (time, a, b) => ease((time - a) / (b - a));

const systems = [
  { tag: "CRM", title: "Sales pipeline", start: 0, draw: drawCrm },
  { tag: "HRM", title: "Shift roster", start: t.roster, draw: drawHrm },
  { tag: "ERP", title: "Stock and dispatch", start: t.stock, draw: drawErp },
  { tag: "BI", title: "Operations view", start: t.review, draw: drawBoard },
];

function stateOf(index, time) {
  const next = systems[index + 1]?.start ?? Infinity;
  if (time < systems[index].start) return "pending";
  if (index === 0 && time >= t.shared) return "done";
  return time < next ? "active" : "done";
}
const focusAt = (time) => systems.findLastIndex((item) => time >= item.start);

// Record hops along the workflow layer: [from, to, start, end, label].
const hops = [
  [0, 1, t.shared, t.sharedDone - 0.2, order.id],
  [0, 2, t.shared + 0.2, t.sharedDone, order.id],
  [1, 2, t.crewReady, t.crewReady + 1, "Crew ready"],
  [2, 0, t.dispatch + 0.1, t.dispatch + 1.3, "Dispatched"],
  [0, 3, t.review, t.reviewDone - 0.2, ""],
  [1, 3, t.review + 0.1, t.reviewDone - 0.1, ""],
  [2, 3, t.review + 0.2, t.reviewDone, ""],
];

export function createBusinessWorkflow(canvas) {
  const ctx = canvas.getContext("2d");
  const family = getComputedStyle(canvas).fontFamily || "system-ui, sans-serif";
  let width = 1;
  let height = 1;

  const font = (size, weight = 500, mono = false) => `${weight} ${size}px ${mono ? MONO : family}`;
  const g = {
    ctx,
    text(label, x, y, size, color = C.ink, weight = 500, align = "left", mono = false) {
      ctx.font = font(size, weight, mono);
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.fillText(label, x, y);
    },
    box(x, y, w, h, r, fill, stroke, lineWidth = 1) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    },
    pill(label, xRight, y, tone) {
      const colors = {
        ok: [C.okBg, C.teal],
        warn: [C.warnBg, C.warn],
        idle: [C.soft, C.muted],
      }[tone];
      ctx.font = font(10, 650);
      const w = ctx.measureText(label).width + 16;
      g.box(xRight - w, y, w, 19, 9.5, colors[0]);
      g.text(label, xRight - w / 2, y + 13.2, 10, colors[1], 650, "center");
    },
    wrap(label, maxWidth, size) {
      ctx.font = font(size);
      const lines = [];
      let line = "";
      for (const word of label.split(" ")) {
        const next = line ? line + " " + word : word;
        if (ctx.measureText(next).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      if (line) lines.push(line);
      return lines;
    },
  };

  function layout() {
    const narrow = width < 700;
    const top = narrow ? 60 : 66;
    const bottom = narrow ? 156 : 152;
    const room = Math.max(120, height - top - bottom);
    if (narrow) {
      const nodeW = 54;
      const x = 14 + nodeW + 16;
      const s = Math.min((width - x - 14) / CW, room / CH);
      const y = top + (room - CH * s) / 2;
      return { narrow, s, nodeW, x, y };
    }
    const gap = 18 * Math.min(1, width / 1100);
    const s = Math.min((width - 56 - gap * 3) / (CW * 4), room / (CH + 64));
    const total = CW * s * 4 + gap * 3;
    const x0 = (width - total) / 2;
    const y = top + (room - (CH + 64) * s) / 2;
    const xs = systems.map((_, index) => x0 + index * (CW * s + gap));
    return { narrow, s, xs, y, busY: y + CH * s + 38 * s };
  }

  function background() {
    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = C.dot;
    for (let y = 11; y < height; y += 22) {
      for (let x = 11; x < width; x += 22) ctx.fillRect(x, y, 1.4, 1.4);
    }
  }

  function card(index, time, x, y, s, alpha = 1) {
    const item = systems[index];
    const state = stateOf(index, time);
    const active = state === "active";
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha * (state === "pending" ? 0.6 : 1);
    ctx.shadowColor = active ? "rgb(31 122 106 / 34%)" : "rgb(16 48 43 / 14%)";
    ctx.shadowBlur = (active ? 26 : 12) * s;
    ctx.shadowOffsetY = 6 * s;
    g.box(0, 0, CW, CH, 12, C.card);
    ctx.shadowColor = "transparent";
    if (active) {
      const pulse = 0.55 + 0.45 * Math.sin(time * 4);
      g.box(-1, -1, CW + 2, CH + 2, 13, null, `rgb(95 224 176 / ${0.55 + 0.4 * pulse})`, 2.5);
    }
    ctx.beginPath();
    ctx.roundRect(0, 0, CW, 40, [12, 12, 0, 0]);
    ctx.fillStyle = C.head;
    ctx.fill();
    const lit = state !== "pending";
    g.box(10, 10, 40, 20, 10, lit ? C.mint : "#3b5852");
    g.text(item.tag, 30, 24, 10.5, lit ? C.head : "#c9dfd8", 800, "center");
    g.text(item.title, 58, 25, 13, "#ffffff", 650);
    if (state === "done") {
      g.box(CW - 30, 10, 20, 20, 10, C.mint);
      ctx.strokeStyle = C.head;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(CW - 25, 20);
      ctx.lineTo(CW - 21.5, 23.5);
      ctx.lineTo(CW - 15, 16.5);
      ctx.stroke();
    } else if (active) {
      ctx.globalAlpha *= 0.6 + 0.4 * Math.sin(time * 6);
      g.box(CW - 47, 16, 8, 8, 4, C.mint);
      ctx.globalAlpha = alpha;
      g.text("Live", CW - 12, 24, 10.5, C.mint, 700, "right");
    } else {
      g.text("Waiting", CW - 12, 24, 10.5, "#9fb9b1", 600, "right");
    }
    ctx.save();
    item.draw(g, time, state);
    ctx.restore();
    ctx.restore();
  }

  // Path between two systems along the workflow layer.
  function route(from, to, L) {
    if (L.narrow) {
      const cx = 14 + L.nodeW / 2;
      return [[cx, nodeY(from, L)], [cx, nodeY(to, L)]];
    }
    const half = (CW * L.s) / 2;
    const bottom = L.y + CH * L.s;
    const a = L.xs[from] + half;
    const b = L.xs[to] + half;
    return [[a, bottom], [a, L.busY], [b, L.busY], [b, bottom]];
  }
  const nodeY = (index, L) => L.y + (CH * L.s * (index + 0.5)) / 4;

  function pointOn(path, p) {
    const lengths = path.slice(1).map(([x, y], i) => Math.hypot(x - path[i][0], y - path[i][1]));
    let left = p * lengths.reduce((sum, n) => sum + n, 0);
    for (let i = 0; i < lengths.length; i++) {
      if (left <= lengths[i] || i === lengths.length - 1) {
        const k = lengths[i] ? Math.min(1, left / lengths[i]) : 0;
        return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
      }
      left -= lengths[i];
    }
    return path[0];
  }

  function packets(time, L) {
    for (const [from, to, start, end, label] of hops) {
      if (time < start || time > end + 0.25) continue;
      const p = span(time, start, end);
      const path = route(from, to, L);
      // trail
      ctx.strokeStyle = "rgb(95 224 176 / 55%)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let k = 0; k <= 12; k++) {
        const [x, y] = pointOn(path, Math.max(0, p - 0.18 + (k / 12) * 0.18));
        if (k) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();
      const [x, y] = pointOn(path, p);
      ctx.shadowColor = C.mint;
      ctx.shadowBlur = 14;
      g.box(x - 6, y - 6, 12, 12, 6, C.mint);
      ctx.shadowColor = "transparent";
      g.box(x - 3, y - 3, 6, 6, 3, "#ffffff");
      if (label && !L.narrow) {
        ctx.font = font(10.5, 700);
        const w = ctx.measureText(label).width + 14;
        g.box(x - w / 2, y + 10, w, 19, 9.5, C.head);
        g.text(label, x, y + 23.5, 10.5, C.mint, 700, "center");
      }
    }
  }

  function wideBoard(time, L) {
    const half = (CW * L.s) / 2;
    const bottom = L.y + CH * L.s;
    const a = L.xs[0] + half;
    const b = L.xs[3] + half;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#b5c9c3";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(a, L.busY);
    ctx.lineTo(b, L.busY);
    ctx.stroke();
    // flowing dashes on the layer once the order is shared
    if (time >= t.shared) {
      ctx.setLineDash([6, 12]);
      ctx.lineDashOffset = -time * 30;
      ctx.strokeStyle = "rgb(31 122 106 / 70%)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(a, L.busY);
      ctx.lineTo(b, L.busY);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    systems.forEach((_, index) => {
      const x = L.xs[index] + half;
      const lit = stateOf(index, time) !== "pending" || (index < 3 && time >= t.sharedDone && index > 0);
      ctx.strokeStyle = lit ? C.teal : C.idle;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, bottom);
      ctx.lineTo(x, L.busY);
      ctx.stroke();
      g.box(x - 5, L.busY - 5, 10, 10, 5, lit ? C.teal : C.idle);
    });
    // layer label
    const label = "Nexora One · one connected workflow layer";
    const size = Math.max(10, 12 * L.s);
    ctx.font = font(size, 700);
    const w = ctx.measureText(label).width + 26;
    const mid = (L.xs[1] + L.xs[2] + CW * L.s) / 2;
    g.box(mid - w / 2, L.busY - size - 2, w, size * 2 + 4, size + 2, C.head);
    g.text(label, mid, L.busY + size * 0.36, size, "#ffffff", 700, "center");
    systems.forEach((_, index) => card(index, time, L.xs[index], L.y, L.s));
  }

  function narrowBoard(time, L) {
    const cx = 14 + L.nodeW / 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#b5c9c3";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, nodeY(0, L));
    ctx.lineTo(cx, nodeY(3, L));
    ctx.stroke();
    const focus = focusAt(time);
    systems.forEach((item, index) => {
      const y = nodeY(index, L);
      const state = stateOf(index, time);
      const on = index === focus;
      g.box(14, y - 15, L.nodeW, 30, 15, on ? C.head : state === "pending" ? "#f3f7f6" : C.okBg, on ? C.mint : C.line, on ? 2 : 1);
      g.text(item.tag, cx, y + 4.5, 11.5, on ? C.mint : state === "pending" ? C.muted : C.teal, 800, "center");
      if (on) {
        ctx.strokeStyle = C.mint;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(14 + L.nodeW + 2, y);
        ctx.lineTo(L.x - 3, y);
        ctx.stroke();
      }
    });
    const fade = span(time, systems[focus].start, systems[focus].start + 0.4);
    card(focus, time, L.x, L.y, L.s, focus ? fade : 1);
  }

  return {
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    },
    draw(time) {
      background();
      const L = layout();
      if (L.narrow) narrowBoard(time, L);
      else wideBoard(time, L);
      packets(time, L);
    },
    setView() {},
    dispose() {},
  };
}

// ---- Card bodies (design units, 260 x 300) ----

function rows(g, items, y0) {
  items.forEach(([label, value, color], k) => {
    const y = y0 + k * 24;
    if (k) {
      g.ctx.fillStyle = C.line;
      g.ctx.fillRect(12, y - 16, 236, 1);
    }
    g.text(label, 12, y, 11, C.muted);
    g.text(value, 248, y, 11.5, color || C.ink, 700, "right");
  });
}

function drawCrm(g, time) {
  const columns = ["Lead", "Proposal", "Won"];
  columns.forEach((name, k) => {
    const x = 10 + k * 82;
    g.box(x, 50, 76, 128, 8, C.soft);
    g.text(name, x + 8, 66, 10.5, C.muted, 700);
  });
  const appear = span(time, 0, t.leadIn + 0.4);
  const move = span(time, t.proposal, t.proposal + 0.7) + span(time, t.won, t.won + 0.7);
  const x = 13 + 82 * move;
  const y = 74 - 10 * (1 - appear);
  const won = time >= t.won + 0.5;
  g.ctx.globalAlpha *= appear;
  g.box(x, y, 70, 96, 7, won ? C.okBg : "#ffffff", won ? C.mint : "#cfe0da", won ? 1.6 : 1);
  g.text(order.id, x + 7, y + 17, 11, C.ink, 800);
  g.text(order.required + " × PA-24", x + 7, y + 33, 10, C.ink, 600);
  g.text("Industrial", x + 7, y + 49, 9.5, C.muted);
  g.text("buyer", x + 7, y + 61, 9.5, C.muted);
  if (time >= t.assigned) {
    const pop = span(time, t.assigned, t.assigned + 0.3);
    g.ctx.globalAlpha *= pop;
    g.box(x + 6, y + 70, 58, 18, 9, C.teal);
    g.text("Solutions", x + 35, y + 82.5, 9.5, "#ffffff", 700, "center");
  }
  g.ctx.globalAlpha = 1;
  const stage = time < t.proposal ? "Lead" : time < t.won ? "Proposal" : "Won";
  const next =
    time >= t.dispatch + 1.3 ? ["Dispatched ✓", C.teal]
      : time >= t.won ? ["Sales order", C.ink]
        : time >= t.proposal ? ["Proposal review", C.ink]
          : time >= t.assigned ? ["Qualify need", C.ink]
            : ["—", C.muted];
  rows(g, [
    ["Owner", time >= t.assigned ? "Solutions team" : "Unassigned", time >= t.assigned ? C.ink : C.muted],
    ["Stage", stage, stage === "Won" ? C.teal : C.ink],
    ["Order status", next[0], next[1]],
  ], 200);
  if (time >= t.won + 0.3) {
    g.ctx.globalAlpha *= span(time, t.won + 0.3, t.won + 0.7);
    g.box(10, 262, 240, 28, 7, C.okBg);
    g.text(`✓ Sales order ${order.id} created`, 130, 280.5, 11.5, C.teal, 700, "center");
  }
}

function drawHrm(g, time, state) {
  g.text(`${order.shift} · dispatch crew`, 12, 62, 11, C.muted, 600);
  if (time >= t.sharedDone) g.text("Linked to " + order.id, 248, 62, 10.5, C.teal, 700, "right");
  crew.forEach(([initials, name, role], k) => {
    const y = 72 + k * 43;
    const ok = time >= t.crewChecks[k];
    g.box(10, y, 240, 37, 7, ok ? "#f3fbf7" : "#f7faf9");
    g.box(16, y + 6, 25, 25, 12.5, ok ? C.okBg : "#e2ebe8");
    g.text(initials, 28.5, y + 22.5, 9.5, ok ? C.teal : C.muted, 800, "center");
    g.text(name, 49, y + 16, 11.5, C.ink, 700);
    g.text(role, 49, y + 30, 10, C.muted);
    if (ok) g.pill("✓ Present", 244, y + 9, "ok");
    else if (state === "active") g.pill("Checking…", 244, y + 9, "idle");
    else g.text("—", 238, y + 23, 11, C.muted, 600, "right");
  });
  const ready = time >= t.crewReady;
  g.box(10, 254, 240, 34, 8, ready ? C.okBg : C.soft);
  g.text(
    ready ? `✓ Attendance verified · ${crew.length} of ${crew.length}` : state === "active" ? "Matching roster to attendance…" : "Waiting for the order",
    130, 275.5, 11.5, ready ? C.teal : C.muted, 700, "center",
  );
}

function drawErp(g, time, state) {
  g.text(order.item, 12, 62, 12, C.ink, 700);
  g.text(order.id, 248, 62, 10.5, C.muted, 600, "right");
  const seg = (240 - 23 * 2) / 24;
  const short = time >= t.short;
  for (let k = 0; k < order.required; k++) {
    const x = 10 + k * (seg + 2);
    let fill = C.line;
    if (k < order.available && time >= t.stock) fill = C.teal;
    if (k >= order.available && time >= t.received + (k - order.available) * 0.08) fill = C.mint;
    else if (k >= order.available && short) fill = C.warnBg;
    g.box(x, 70, seg, 16, 2, fill, k >= order.available && short && fill === C.warnBg ? C.warnLine : null, 1);
  }
  const received = time >= t.received + 0.5;
  g.text(received ? `${order.required} / ${order.required} ready to pick` : `${order.available} / ${order.required} ready to pick`, 12, 104, 11, C.ink, 600);
  if (short) g.text(received ? "Gap closed" : `${shortfall} short`, 248, 104, 11, received ? C.teal : C.warn, 700, "right");

  // purchase request
  const raised = time >= t.prRaised;
  g.ctx.globalAlpha = raised ? 1 : state === "pending" ? 0.6 : 0.45;
  g.box(10, 114, 240, 50, 8, "#f5f8f7", C.line);
  g.text(`${order.purchaseRequest} · ${shortfall} units`, 20, 134, 12, C.ink, 700);
  g.text(
    time >= t.approved ? `Approved by Purchasing · ${clock(t.approved)}` : raised ? "Sent to Purchasing for approval" : "Purchase request",
    20, 152, 9.5, C.muted,
  );
  if (time >= t.received) g.pill("Received", 242, 123, "ok");
  else if (time >= t.approved) g.pill("Approved", 242, 123, "ok");
  else if (raised) g.pill("Raised", 242, 123, "warn");
  g.ctx.globalAlpha = 1;

  // dispatch
  const released = time >= t.dispatch;
  g.text("Dispatch " + order.dispatchNote, 12, 186, 12, C.ink, 700);
  if (released) g.pill("Released", 248, 173, "ok");
  else if (short) g.pill("On hold", 248, 173, "warn");
  [["Order", time >= t.won], ["Crew", time >= t.crewReady], ["Stock", time >= t.received + 0.5]].forEach(([name, ok], k) => {
    const x = 10 + k * 82;
    g.box(x, 196, 76, 24, 6, ok ? C.okBg : C.soft);
    g.text((ok ? "✓ " : "○ ") + name, x + 38, 212, 10.5, ok ? C.teal : C.muted, 700, "center");
  });

  // billing
  const billed = time >= t.billing;
  g.ctx.globalAlpha = billed ? 1 : 0.5;
  g.box(10, 232, 240, 56, 8, "#f5f8f7", C.line);
  g.text("Invoice draft", 20, 255, 12, C.ink, 700);
  g.text(`Linked to ${order.id} and ${order.dispatchNote}`, 20, 273, 9.5, C.muted);
  if (billed) g.pill("Drafted", 242, 242, "ok");
  g.ctx.globalAlpha = 1;
}

function drawBoard(g, time, state) {
  const on = state !== "pending";
  [["Order", "Dispatched"], ["Crew", `${crew.length} / ${crew.length}`], ["Stock", `${order.required} / ${order.required}`]].forEach(([label, value], k) => {
    const x = 10 + k * 82;
    const show = on && time >= t.reviewDone + k * 0.15;
    g.box(x, 50, 76, 46, 7, C.soft);
    g.text(label, x + 8, 66, 9.5, C.muted, 600);
    g.text(show ? value : "—", x + 8, 86, 12, show ? C.teal : C.muted, 800);
  });
  g.box(10, 104, 240, 84, 8, on ? "#eaf6f1" : C.soft, on ? "#a7e4cd" : null);
  g.text("✦ AI-assisted summary", 20, 121, 10.5, on ? C.teal : C.muted, 700);
  if (time >= t.summary) {
    const shown = summary.slice(0, Math.floor(summary.length * clamp01((time - t.summary) / 2.2)));
    g.wrap(shown, 220, 11).slice(0, 4).forEach((line, k) => g.text(line, 20, 139 + k * 14, 11, C.ink, 500));
  } else if (on) {
    g.text("Reading connected records…", 20, 140, 11, C.muted);
  }
  g.text("Audit trail", 12, 208, 10.5, C.muted, 700);
  auditTrail.forEach(([stamp, event, owner], k) => {
    const y = 226 + k * 16;
    const show = time >= t.audit + k * 0.35;
    if (!show) {
      g.box(12, y - 9, 236, 10, 3, "#f1f5f4");
      return;
    }
    g.text(clock(stamp), 12, y, 9.5, C.muted, 600, "left", true);
    g.text(event, 66, y, 10.5, C.ink, 700);
    g.text(owner, 248, y, 10, C.teal, 600, "right");
  });
}
