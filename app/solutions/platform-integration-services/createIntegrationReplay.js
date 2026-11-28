// 2D canvas replay for Platform & Integration Services: an animated architecture flow.
// Field systems (camera, weighbridge, PLC, SCADA) connect through an on-site edge appliance
// into DivyaDrishti AI 360, which connects to the ERP, FOIS (where authorised) and the control room,
// all inside an air-gapped site boundary. All IDs and values are synthetic.
import { onlineAt, record, timing, trace } from "./integrationStory";

const C = {
  ink: "#1d3631",
  muted: "#5d756e",
  faint: "#9db1aa",
  line: "#c9d9d3",
  panel: "#ffffff",
  lane: "#f3f7f5",
  bar: "#15332d",
  accent: "#12735a",
  ok: "#1f9e78",
  okSoft: "#dff4ea",
  warn: "#c47a12",
  warnSoft: "#fdf0d9",
  alert: "#c8473a",
  alertSoft: "#fbe3df",
  lock: "#7d8c88",
  lockSoft: "#eef2f0",
  blue: "#3d5f94",
  blueSoft: "#e6eef8",
};
const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";
const MONO = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ramp = (time, start, end) => clamp((time - start) / (end - start));
const ease = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
const within = (time, windows) => windows.some(([a, b]) => time >= a && time < b);
const T = timing;

// ---------- node definitions ----------
const NODES = {
  cam: { title: `Gate camera ${record.camera}`, sub: "CCTV · RTSP / ONVIF", icon: "camera" },
  wb: { title: `Weighbridge ${record.weighbridge}`, sub: "Load-cell indicator", icon: "scale" },
  plc: { title: `${record.plc} · boom barrier`, sub: "PLC relay I/O", icon: "plc" },
  scada: { title: "SCADA", sub: "Bidirectional tags", icon: "gauge" },
  edge: { title: "Edge appliance", sub: "On site · hardened local network", icon: "server", hub: true },
  ai: { title: "DivyaDrishti AI 360", sub: "AI pipeline running on site", icon: "chip", hub: true },
  erp: { title: "ERP", sub: "SAP / Oracle · custom connector", icon: "db" },
  fois: { title: "FOIS", sub: "Approved interface only", icon: "rail" },
  ops: { title: "Control room", sub: "Role-based dashboard", icon: "monitor" },
  net: { title: "Public internet", sub: "No path from the site", icon: "globe" },
};

const LINKS = [
  ["cam", "edge"],
  ["wb", "edge"],
  ["plc", "edge"],
  ["scada", "edge"],
  ["edge", "ai"],
  ["ai", "erp"],
  ["ai", "fois"],
  ["ai", "ops"],
];

// Landscape design space 1600 x 900; content stays above the caption area.
const LANDSCAPE = {
  w: 1600,
  h: 900,
  boundary: { x: 24, y: 96, w: 1552, h: 556 },
  nodes: {
    net: { x: 1290, y: 20, w: 270, h: 58 },
    cam: { x: 56, y: 132, w: 300, h: 108 },
    wb: { x: 56, y: 254, w: 300, h: 108 },
    plc: { x: 56, y: 376, w: 300, h: 108 },
    scada: { x: 56, y: 498, w: 300, h: 108 },
    edge: { x: 436, y: 190, w: 324, h: 360 },
    ai: { x: 840, y: 190, w: 340, h: 360 },
    erp: { x: 1262, y: 160, w: 286, h: 118 },
    fois: { x: 1262, y: 310, w: 286, h: 118 },
    ops: { x: 1262, y: 460, w: 286, h: 118 },
  },
  traceBox: { x: 430, y: 140, w: 760, h: 470 },
};

// Portrait design space 900 wide; height is fitted to the viewer.
const PORTRAIT = {
  w: 900,
  h: 960,
  boundary: { x: 20, y: 176, w: 860, h: 778 },
  nodes: {
    net: { x: 540, y: 104, w: 340, h: 58 },
    cam: { x: 44, y: 204, w: 398, h: 96 },
    wb: { x: 458, y: 204, w: 398, h: 96 },
    plc: { x: 44, y: 314, w: 398, h: 96 },
    scada: { x: 458, y: 314, w: 398, h: 96 },
    edge: { x: 44, y: 456, w: 812, h: 150 },
    ai: { x: 44, y: 646, w: 812, h: 150 },
    erp: { x: 44, y: 836, w: 260, h: 100 },
    fois: { x: 320, y: 836, w: 260, h: 100 },
    ops: { x: 596, y: 836, w: 260, h: 100 },
  },
  traceBox: { x: 44, y: 204, w: 812, h: 600 },
};

// ---------- what each system shows at a given time ----------
function weightAt(time) {
  const p = ease(ramp(time, T.arrive + 1.5, T.read));
  const wobble = time < T.read ? Math.sin(time * 19) * 140 * (1 - p) : 0;
  return Math.max(0, Math.round((record.grossKg * p + wobble) / 10) * 10).toLocaleString("en-IN") + " kg";
}

function nodeState(id, time) {
  const on = ease(ramp(time, onlineAt[id], onlineAt[id] + 0.5));
  const waiting = time < onlineAt[id];
  const s = { on, status: waiting ? "Waiting" : "Connected", tone: waiting ? "lock" : "ok", value: "", focus: false };
  switch (id) {
    case "cam":
      if (time >= T.arrive && time < T.match) {
        s.status = "Streaming";
        s.value = time >= T.arrive + 1 ? `${record.vehicle} in view` : "Live";
      } else if (!waiting) s.value = "Live";
      s.focus = within(time, [[T.arrive, T.read + 1.5]]);
      break;
    case "wb":
      if (time >= T.arrive + 1.5 && time < T.read) {
        s.status = "Weighing";
        s.tone = "new";
        s.value = weightAt(time);
      } else if (time >= T.read && time < T.post) {
        s.status = "Stable";
        s.value = record.gross;
      } else if (!waiting) s.value = "Idle";
      s.focus = within(time, [[T.arrive + 1.5, T.read + 0.8]]);
      break;
    case "plc":
      if (!waiting) s.value = "Barrier closed";
      if (time >= T.act + 0.9 && time < T.act + 1.6) {
        s.status = "Command in";
        s.tone = "new";
      }
      if (time >= T.act + 1.6 && time < T.post + 4) s.value = "Barrier open";
      s.focus = within(time, [[T.act + 0.9, T.scada]]);
      break;
    case "scada":
      if (!waiting) s.value = "Tags in sync";
      if (time >= T.scada + 0.8 && time < T.scada + 1.5) {
        s.status = "Writing";
        s.tone = "new";
        s.value = `${record.transaction} · Gate open`;
      } else if (time >= T.scada + 1.5 && time < T.post + 2) {
        s.status = "Acknowledged";
        s.value = `${record.transaction} · Gate open`;
      }
      s.focus = within(time, [[T.scada + 0.8, T.post - 1]]);
      break;
    case "edge":
      s.status = waiting ? "Starting" : "On site";
      s.lanes = [
        ["Stream ingest", time < onlineAt.cam ? "—" : within(time, [[T.arrive + 0.5, T.match]]) ? "Frames in" : `${record.camera} · RTSP`, within(time, [[T.arrive + 0.5, T.match]]) ? "active" : ""],
        ["Weighbridge feed", time < onlineAt.wb ? "—" : time >= T.arrive + 1.5 && time < T.read ? weightAt(time) : time >= T.read && time < T.post ? record.gross + " stable" : "Idle", within(time, [[T.arrive + 1.5, T.read + 0.8]]) ? "active" : ""],
        ["PLC & SCADA I/O", time < onlineAt.scada ? "—" : time >= T.act && time < T.scada ? "Relay: OPEN" : time >= T.scada && time < T.scada + 1.5 ? "Tag write" : time >= T.scada + 1.5 && time < T.post ? "SCADA ACK" : "PLC-2 · SCADA", within(time, [[T.act, T.post - 1]]) ? "active" : ""],
        ["Network", "Local only", within(time, [[T.sovereign, T.trace]]) ? "active" : ""],
      ];
      s.focus = within(time, [[0, 3], [T.arrive + 0.5, T.read + 1], [T.act, T.post - 1], [T.sovereign, T.trace]]);
      break;
    case "ai": {
      s.status = waiting ? "Starting" : "Running";
      const pending = time >= T.timeout && time < T.retry + 0.8;
      if (pending) {
        s.status = "1 pending";
        s.tone = "warn";
      }
      const vision =
        time < onlineAt.ai ? "—"
          : time >= T.arrive + 1 && time < T.read - 0.5 ? "Reading plate…"
          : time >= T.read - 0.5 && time < T.post ? `Plate ${record.vehicle}`
          : `Watching ${record.camera}`;
      const rules =
        time < onlineAt.ai ? "—"
          : time >= T.match && time < T.match + 1.6 ? `Matching ${record.shipment}…`
          : time >= T.match + 1.6 && time < T.act ? "Match · in tolerance"
          : time >= T.act && time < T.scada ? "Open barrier"
          : time >= T.scada && time < T.post ? "Update SCADA"
          : "Ready";
      const connector =
        time < onlineAt.erp ? "—"
          : time >= T.match && time < T.match + 1.4 ? `Lookup ${record.shipment}`
          : time >= T.post && time < T.timeout ? `Posting ${record.transaction}`
          : pending && time < T.retry ? "1 in outbox · retry"
          : time >= T.retry && time < T.retry + 0.8 ? `Retry ${record.transaction}`
          : time >= T.retry + 0.8 ? `Receipt ${record.receipt}`
          : "Idle";
      const linked = trace.filter((_, index) => time >= traceTimes[index]).length;
      s.lanes = [
        ["Vision model", vision, within(time, [[T.arrive + 1, T.read + 1]]) ? "active" : ""],
        ["Rules & workflow", rules, within(time, [[T.match, T.post]]) ? "active" : ""],
        ["ERP connector", connector, pending && time < T.retry ? "warn" : within(time, [[T.match, T.match + 1.4], [T.post, T.sovereign]]) ? "active" : ""],
        ["Audit trail", linked ? `${linked} event${linked > 1 ? "s" : ""} · ${record.transaction}` : "Recording", within(time, [[T.trace, T.end]]) ? "active" : ""],
      ];
      s.focus = within(time, [[3.4, 4.4], [T.arrive + 1, T.read + 1], [T.match, T.sovereign + 1.6]]);
      break;
    }
    case "erp":
      if (!waiting) s.value = "Shipments";
      if (time >= T.match && time < T.match + 1.4) {
        s.status = "Lookup";
        s.tone = "new";
        s.value = record.shipment;
      } else if (time >= T.post + 0.4 && time < T.timeout) {
        s.status = "Receiving";
        s.tone = "new";
        s.value = record.transaction;
      } else if (time >= T.timeout && time < T.retry) {
        s.status = "No reply";
        s.tone = "warn";
        s.value = "Link timed out";
      } else if (time >= T.retry + 0.8 && time < T.end) {
        s.status = "Posted";
        s.value = `Receipt ${record.receipt}`;
      }
      s.focus = within(time, [[4.2, 5], [T.match, T.match + 1.6], [T.post, T.retry + 1.6]]);
      break;
    case "fois":
      if (!waiting) {
        s.status = "Authorised";
        s.value = "Rake data";
      }
      s.focus = within(time, [[4.9, 5.7]]);
      break;
    case "ops":
      if (!waiting) s.value = "Gate 2";
      if (time >= T.match + 2 && time < T.timeout) {
        s.status = "Matched";
        s.value = `${record.vehicle} · ${record.shipment}`;
      } else if (time >= T.timeout && time < T.retry + 1.6) {
        s.status = "ERP pending";
        s.tone = "warn";
        s.value = `${record.transaction} in outbox`;
      } else if (time >= T.retry + 1.6) {
        s.status = "Confirmed";
        s.value = `${record.transaction} closed`;
      }
      s.focus = within(time, [[5.6, 6.4], [T.match + 2, T.match + 3], [T.timeout, T.retry], [T.retry + 1.6, T.sovereign]]);
      break;
    case "net":
      s.on = 1;
      s.status = "No path";
      s.tone = within(time, [[T.sovereign, T.trace]]) ? "alert" : "lock";
      s.focus = within(time, [[T.sovereign, T.trace]]);
      break;
    default:
      break;
  }
  return s;
}

const traceTimes = [T.arrive + 1, T.read, T.match + 2, T.act + 1.6, T.scada + 1.5, T.timeout, T.retry + 0.8];

// Packets moving along links: [from, to, start, duration, label, tone].
const PACKETS = [
  ["erp", "ai", T.match + 0.2, 1.1, record.shipment, "new"],
  ["ai", "ops", T.match + 1.6, 0.8, "Matched", "ok"],
  ["ai", "edge", T.act, 0.9, "OPEN", "new"],
  ["edge", "plc", T.act + 0.9, 0.7, "OPEN", "new"],
  ["ai", "edge", T.scada, 0.8, record.transaction, "new"],
  ["edge", "scada", T.scada + 0.8, 0.7, record.transaction, "new"],
  ["scada", "edge", T.scada + 1.5, 0.8, "ACK", "ok"],
  ["ai", "erp", T.post + 0.3, 1.2, record.transaction, "new"],
  ["ai", "ops", T.timeout + 0.2, 0.8, "Pending", "warn"],
  ["ai", "erp", T.retry, 0.8, "Retry " + record.transaction, "warn"],
  ["erp", "ai", T.retry + 0.8, 0.8, record.receipt, "ok"],
  ["ai", "ops", T.retry + 1.6, 0.8, "Confirmed", "ok"],
];

// Continuous streams (unlabelled dots): [from, to, start, end, tone].
const STREAMS = [
  ["cam", "edge", T.arrive + 0.3, T.match - 0.5, "ok"],
  ["wb", "edge", T.arrive + 1.5, T.read + 0.6, "new"],
  ["edge", "ai", T.arrive + 0.8, T.read + 0.8, "ok"],
];

export function createIntegrationReplay(canvas) {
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
  function fit(value, maxWidth, size, weight = 500, family = FONT) {
    font(size, weight, family);
    if (ctx.measureText(value).width <= maxWidth) return value;
    let cut = value;
    while (cut.length > 1 && ctx.measureText(cut + "…").width > maxWidth) cut = cut.slice(0, -1);
    return cut.trimEnd() + "…";
  }
  const TONES = {
    ok: [C.okSoft, C.accent, C.ok],
    warn: [C.warnSoft, C.warn, C.warn],
    lock: [C.lockSoft, C.lock, C.lock],
    new: [C.blueSoft, C.blue, C.blue],
    alert: [C.alertSoft, C.alert, C.alert],
  };
  function pill(label, x, y, tone = "ok", align = "left", size = 12) {
    const [bg, fg] = TONES[tone];
    font(size, 700);
    const w = ctx.measureText(label).width + 20;
    const left = align === "right" ? x - w : x;
    fillRR(left, y, w, size + 11, (size + 11) / 2, bg);
    text(label, left + 10, y + size + 3.5, size, fg, 700);
    return w;
  }
  function shadowPanel(x, y, w, h, r = 14) {
    ctx.save();
    ctx.shadowColor = "rgba(16, 48, 43, 0.14)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    fillRR(x, y, w, h, r, C.panel);
    ctx.restore();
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

  // Simple line icons in a 28 x 28 box.
  function icon(kind, x, y, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const line = (points) => {
      ctx.beginPath();
      points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.stroke();
    };
    switch (kind) {
      case "camera":
        strokeRR(3, 7, 17, 11, 2.5, color, 2);
        line([[20, 10], [25, 7], [25, 18], [20, 15]]);
        line([[9, 18], [9, 24], [4, 24]]);
        break;
      case "scale":
        strokeRR(2, 17, 24, 6, 2, color, 2);
        strokeRR(8, 5, 12, 8, 2, color, 2);
        line([[14, 13], [14, 17]]);
        break;
      case "plc":
        strokeRR(5, 3, 18, 22, 2.5, color, 2);
        for (let i = 0; i < 3; i++) {
          line([[2, 8 + i * 6], [5, 8 + i * 6]]);
          line([[23, 8 + i * 6], [26, 8 + i * 6]]);
        }
        ctx.beginPath();
        ctx.arc(14, 9, 2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "gauge":
        ctx.beginPath();
        ctx.arc(14, 17, 11, Math.PI, 0);
        ctx.stroke();
        line([[14, 17], [20, 10]]);
        line([[3, 21], [25, 21]]);
        break;
      case "server":
        strokeRR(3, 3, 22, 9, 2, color, 2);
        strokeRR(3, 16, 22, 9, 2, color, 2);
        ctx.beginPath();
        ctx.arc(8, 7.5, 1.6, 0, Math.PI * 2);
        ctx.arc(8, 20.5, 1.6, 0, Math.PI * 2);
        ctx.fill();
        break;
      case "chip":
        strokeRR(6, 6, 16, 16, 3, color, 2);
        for (let i = 0; i < 3; i++) {
          const p = 9 + i * 5;
          line([[p, 2], [p, 6]]);
          line([[p, 22], [p, 26]]);
          line([[2, p], [6, p]]);
          line([[22, p], [26, p]]);
        }
        text("AI", 14, 17.5, 8.5, color, 800, "center");
        break;
      case "db":
        ctx.beginPath();
        ctx.ellipse(14, 6, 10, 3.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        line([[4, 6], [4, 22]]);
        line([[24, 6], [24, 22]]);
        ctx.beginPath();
        ctx.ellipse(14, 22, 10, 3.5, 0, 0, Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(14, 14, 10, 3.5, 0, 0, Math.PI);
        ctx.stroke();
        break;
      case "rail":
        strokeRR(6, 3, 16, 17, 4, color, 2);
        line([[6, 12], [22, 12]]);
        line([[9, 20], [5, 26]]);
        line([[19, 20], [23, 26]]);
        break;
      case "monitor":
        strokeRR(2, 4, 24, 15, 2, color, 2);
        line([[14, 19], [14, 24]]);
        line([[8, 24], [20, 24]]);
        line([[6, 15], [11, 10], [15, 13], [22, 7]]);
        break;
      case "globe":
        ctx.beginPath();
        ctx.arc(14, 14, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(14, 14, 5, 11, 0, 0, Math.PI * 2);
        ctx.stroke();
        line([[3, 14], [25, 14]]);
        break;
      default:
        break;
    }
    ctx.restore();
  }

  // ---------- geometry for links ----------
  function anchors(a, b) {
    const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
    const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
    const dx = bc.x - ac.x;
    const dy = bc.y - ac.y;
    // Horizontal when the boxes do not overlap horizontally.
    const horizontal = a.x + a.w <= b.x || b.x + b.w <= a.x;
    if (horizontal) {
      const p0 = { x: dx > 0 ? a.x + a.w : a.x, y: ac.y };
      const p1 = { x: dx > 0 ? b.x : b.x + b.w, y: bc.y };
      const k = (p1.x - p0.x) * 0.5;
      return [p0, { x: p0.x + k, y: p0.y }, { x: p1.x - k, y: p1.y }, p1];
    }
    const p0 = { x: ac.x, y: dy > 0 ? a.y + a.h : a.y };
    const p1 = { x: bc.x, y: dy > 0 ? b.y : b.y + b.h };
    const k = (p1.y - p0.y) * 0.5;
    return [p0, { x: p0.x, y: p0.y + k }, { x: p1.x, y: p1.y - k }, p1];
  }
  function bez(seg, u) {
    const [p0, c0, c1, p1] = seg;
    const v = 1 - u;
    return {
      x: v * v * v * p0.x + 3 * v * v * u * c0.x + 3 * v * u * u * c1.x + u * u * u * p1.x,
      y: v * v * v * p0.y + 3 * v * v * u * c0.y + 3 * v * u * u * c1.y + u * u * u * p1.y,
    };
  }
  function strokeSeg(seg, color, widthPx, dash, offset = 0) {
    const [p0, c0, c1, p1] = seg;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = widthPx;
    ctx.lineCap = "round";
    if (dash) {
      ctx.setLineDash(dash);
      ctx.lineDashOffset = offset;
    }
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.bezierCurveTo(c0.x, c0.y, c1.x, c1.y, p1.x, p1.y);
    ctx.stroke();
    ctx.restore();
  }
  function dot(p, r, color, glow = true) {
    ctx.save();
    if (glow) {
      ctx.fillStyle = color;
      ctx.globalAlpha *= 0.22;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha /= 0.22;
    }
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- scene pieces ----------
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

  function boundary(L, time) {
    const b = L.boundary;
    const focus = ease(ramp(time, T.sovereign, T.sovereign + 0.6)) * (1 - ease(ramp(time, T.trace - 0.4, T.trace + 0.2)));
    ctx.save();
    fillRR(b.x, b.y, b.w, b.h, 22, `rgba(255, 255, 255, ${0.28 + focus * 0.22})`);
    if (focus > 0) {
      ctx.save();
      ctx.shadowColor = "rgba(31, 158, 120, 0.45)";
      ctx.shadowBlur = 18 + Math.sin(time * 5) * 6;
      strokeRR(b.x, b.y, b.w, b.h, 22, `rgba(31, 158, 120, ${focus})`, 3);
      ctx.restore();
    }
    ctx.setLineDash([10, 7]);
    strokeRR(b.x, b.y, b.w, b.h, 22, focus > 0.5 ? C.ok : "#8fb0a6", 2);
    ctx.setLineDash([]);
    // Boundary tab.
    const label = "SITE NETWORK · AIR-GAPPED";
    font(12.5, 800);
    const tw = ctx.measureText(label).width + 46;
    fillRR(b.x + 22, b.y - 14, tw, 28, 14, focus > 0.5 ? C.accent : C.bar);
    lockIcon(b.x + 36, b.y - 7, "#bff0de");
    text(label, b.x + 56, b.y + 4.5, 12.5, "#e9faf3", 800);
    if (focus > 0) {
      ctx.globalAlpha = focus;
      const note = "Video, models and records stay inside";
      font(13, 700);
      const nw = ctx.measureText(note).width + 34;
      fillRR(b.x + 22 + tw + 10, b.y - 14, nw, 28, 14, C.okSoft);
      check(b.x + 22 + tw + 22, b.y - 5, C.accent, 0.85);
      text(note, b.x + 22 + tw + 38, b.y + 4.5, 13, C.accent, 700);
    }
    ctx.restore();
  }

  function card(id, r, s) {
    const n = NODES[id];
    const { x, y, w, h } = r;
    const [, fg, strong] = TONES[s.tone];
    ctx.save();
    ctx.globalAlpha *= 0.45 + 0.55 * s.on;
    shadowPanel(x, y, w, h);
    if (s.focus) {
      ctx.save();
      ctx.shadowColor = s.tone === "warn" ? "rgba(196,122,18,.35)" : s.tone === "alert" ? "rgba(200,71,58,.35)" : "rgba(31,158,120,.35)";
      ctx.shadowBlur = 16;
      strokeRR(x, y, w, h, 14, strong, 2.5);
      ctx.restore();
    }
    const compact = h < 70;
    const tile = compact ? 34 : 40;
    const tx = x + 12;
    const ty = compact ? y + (h - tile) / 2 : y + 14;
    fillRR(tx, ty, tile, tile, 10, s.on > 0.5 ? (s.tone === "lock" ? C.lockSoft : TONES[s.tone][0]) : C.lockSoft);
    icon(n.icon, tx + (tile - 28) / 2, ty + (tile - 28) / 2, s.on > 0.5 ? fg : C.lock);
    const left = tx + tile + 12;
    if (compact) {
      const pw = pill(s.status, x + w - 12, y + (h - 23) / 2, s.tone, "right");
      text(fit(n.title, x + w - 24 - pw - left, 15, 700), left, y + h / 2 - 2, 15, C.ink, 700);
      text(fit(n.sub, x + w - 24 - pw - left, 12), left, y + h / 2 + 15, 12, C.muted);
      ctx.restore();
      return;
    }
    if (n.hub) {
      const pw = pill(s.status, x + w - 14, y + 16, s.tone, "right");
      text(fit(n.title, x + w - 28 - pw - left, 17, 750), left, y + 33, 17, C.ink, 750);
      text(fit(n.sub, w - (left - x) - 14, 12.5), left, y + 52, 12.5, C.muted);
      lanes(s.lanes, x, y, w, h);
    } else {
      text(fit(n.title, x + w - 14 - left, 16, 700), left, y + 32, 16, C.ink, 700);
      text(fit(n.sub, x + w - 14 - left, 12.5), left, y + 51, 12.5, C.muted);
      const pw = pill(s.status, x + 14, y + h - 36, s.tone);
      if (s.value) text(fit(s.value, w - 42 - pw, 14, 600, MONO), x + w - 14, y + h - 19, 14, C.ink, 600, "right", MONO);
    }
    ctx.restore();
  }

  function lanes(list, x, y, w, h) {
    const vertical = h > 220;
    const top = y + 72;
    const gap = 8;
    const count = list.length;
    list.forEach(([label, value, state], index) => {
      let lx, ly, lw, lh;
      if (vertical) {
        lh = (h - 72 - 14 - gap * (count - 1)) / count;
        lx = x + 14;
        ly = top + index * (lh + gap);
        lw = w - 28;
      } else {
        lw = (w - 28 - gap * (count - 1)) / count;
        lh = h - 72 - 14;
        lx = x + 14 + index * (lw + gap);
        ly = top;
      }
      const tone = state === "warn" ? "warn" : state === "active" ? "ok" : null;
      fillRR(lx, ly, lw, lh, 10, tone === "warn" ? C.warnSoft : tone === "ok" ? C.okSoft : C.lane);
      if (tone) fillRR(lx, ly + 8, 4, lh - 16, 2, tone === "warn" ? C.warn : C.ok);
      const pad = 14;
      const midY = ly + lh / 2;
      text(fit(label.toUpperCase(), lw - pad * 2, 11, 700), lx + pad, midY - 5, 11, C.muted, 700);
      text(fit(value, lw - pad * 2, 15, 650, MONO), lx + pad, midY + 15, 15, tone === "warn" ? C.warn : C.ink, 650, "left", MONO);
    });
  }

  function linkLayer(L, time) {
    for (const [a, b] of LINKS) {
      const on = Math.min(nodeState(a, time).on, nodeState(b, time).on);
      const seg = anchors(L.nodes[a], L.nodes[b]);
      const broken = (a === "ai" && b === "erp") && time >= T.timeout && time < T.retry;
      const busy =
        PACKETS.some(([f, t2, start, dur]) => ((f === a && t2 === b) || (f === b && t2 === a)) && time >= start && time < start + dur) ||
        STREAMS.some(([f, t2, start, end]) => f === a && t2 === b && time >= start && time < end);
      strokeSeg(seg, "rgba(143, 176, 166, 0.45)", 2, [4, 6]);
      if (on <= 0) continue;
      // Draw-in during Connect.
      ctx.save();
      ctx.globalAlpha = on;
      const color = broken ? C.warn : busy ? C.ok : "#7fb8a4";
      strokeSeg(seg, color, busy || broken ? 3 : 2.2, broken ? [6, 8] : [8, 7], busy ? -time * 40 : 0);
      ctx.restore();
      if (broken) {
        const mid = bez(seg, 0.5);
        dot(mid, 11, C.warn, true);
        text("!", mid.x, mid.y + 5.5, 15, "#ffffff", 800, "center");
      }
    }
  }

  function packetLayer(L, time) {
    for (const [from, to, start, end, tone] of STREAMS) {
      if (time < start || time >= end + 0.9) continue;
      const seg = anchors(L.nodes[from], L.nodes[to]);
      for (let k = 0; k < 4; k++) {
        const born = start + k * 0.22;
        const age = ((time - born) % 0.9 + 0.9) % 0.9;
        const cycleStart = time - age;
        if (cycleStart < start || cycleStart >= end) continue;
        dot(bez(seg, age / 0.9), 4.5, TONES[tone][2], false);
      }
    }
    for (const [from, to, start, dur, label, tone] of PACKETS) {
      if (time < start || time >= start + dur) continue;
      const seg = anchors(L.nodes[from], L.nodes[to]);
      const p = bez(seg, ease((time - start) / dur));
      dot(p, 7, TONES[tone][2]);
    }
  }

  function packetLabels(L, time) {
    for (const [from, to, start, dur, label, tone] of PACKETS) {
      if (time < start || time >= start + dur) continue;
      const seg = anchors(L.nodes[from], L.nodes[to]);
      const p = bez(seg, ease((time - start) / dur));
      font(12, 700, MONO);
      const w = ctx.measureText(label).width + 18;
      fillRR(p.x - w / 2, p.y - 36, w, 23, 11.5, TONES[tone][2]);
      text(label, p.x, p.y - 20, 12, "#ffffff", 700, "center", MONO);
    }
  }

  // Sovereign chapter: an outbound attempt stops at the boundary.
  function blockedAttempt(L, time) {
    if (time < T.sovereign || time >= T.trace) return;
    const from = L.nodes.edge;
    const to = L.nodes.net;
    const seg = anchors(from, to);
    const by = L.boundary.y;
    // Find where the path meets the boundary line.
    let cross = 1;
    for (let u = 0; u <= 1; u += 0.01) {
      if (bez(seg, u).y <= by) {
        cross = u;
        break;
      }
    }
    const fade = 1 - ease(ramp(time, T.trace - 0.5, T.trace));
    ctx.save();
    ctx.globalAlpha = fade;
    strokeSeg(seg, "rgba(200, 71, 58, 0.35)", 2, [4, 6]);
    const u = cross * ease(ramp(time, T.sovereign + 0.5, T.sovereign + 1.6));
    const p = bez(seg, u);
    if (u < cross - 0.001) dot(p, 6.5, C.alert);
    else {
      const hit = bez(seg, cross);
      dot(hit, 13, C.alert);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(hit.x - 5, hit.y - 5);
      ctx.lineTo(hit.x + 5, hit.y + 5);
      ctx.moveTo(hit.x + 5, hit.y - 5);
      ctx.lineTo(hit.x - 5, hit.y + 5);
      ctx.stroke();
      pill("Outbound blocked", hit.x + 20, hit.y - 11.5, "alert");
    }
    ctx.restore();
  }

  function tracePanel(L, time) {
    const a = ease(ramp(time, T.trace, T.trace + 0.5)) * (1 - ease(ramp(time, T.end - 0.5, T.end)));
    if (a <= 0) return;
    const { x, y, w, h } = L.traceBox;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.save();
    ctx.shadowColor = "rgba(16, 48, 43, 0.28)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    fillRR(x, y, w, h, 16, C.panel);
    ctx.restore();
    ctx.save();
    rr(x, y, w, h, 16);
    ctx.clip();
    ctx.fillStyle = C.bar;
    ctx.fillRect(x, y, w, 54);
    ctx.restore();
    text(`Transaction trace · ${record.transaction}`, x + 22, y + 34, 17, "#ffffff", 700);
    pill("Reconciled", x + w - 16, y + 15, "ok", "right");
    const rowH = (h - 54 - 20) / trace.length;
    trace.forEach(([clockLabel, what, detail, tone], index) => {
      const rowA = ease(ramp(time, T.trace + 0.35 + index * 0.32, T.trace + 0.7 + index * 0.32));
      if (rowA <= 0) return;
      const ry = y + 64 + index * rowH;
      ctx.save();
      ctx.globalAlpha *= rowA;
      ctx.translate((1 - rowA) * 14, 0);
      if (index % 2 === 0) fillRR(x + 12, ry, w - 24, rowH - 4, 8, "#f6f9f8");
      const mid = ry + (rowH - 4) / 2;
      dot({ x: x + 32, y: mid }, 6, tone === "warn" ? C.warn : C.ok, false);
      if (index < trace.length - 1) {
        ctx.fillStyle = C.line;
        ctx.fillRect(x + 31, mid + 8, 2, rowH - 12);
      }
      const narrow = w < 700;
      text(clockLabel, x + 50, mid + 5, 13, C.muted, 600, "left", MONO);
      const whatX = x + (narrow ? 130 : 148);
      const detailX = x + w - 22;
      font(13.5, 600);
      const detailW = Math.min(ctx.measureText(detail).width, w * 0.36);
      text(fit(what, detailX - detailW - 18 - whatX, 15, 700), whatX, mid + 5, 15, C.ink, 700);
      text(fit(detail, w * 0.36, 13.5, 600), detailX, mid + 5, 13.5, tone === "warn" ? C.warn : C.accent, 600, "right");
      ctx.restore();
    });
    ctx.restore();
  }

  function scene(L, time) {
    boundary(L, time);
    linkLayer(L, time);
    packetLayer(L, time);
    blockedAttempt(L, time);
    for (const id of Object.keys(L.nodes)) card(id, L.nodes[id], nodeState(id, time));
    packetLabels(L, time);
    tracePanel(L, time);
  }

  function landscape(time) {
    const L = LANDSCAPE;
    const s = Math.min(width / L.w, height / L.h);
    ctx.save();
    ctx.translate((width - L.w * s) / 2, (height - L.h * s) / 2);
    ctx.scale(s, s);
    scene(L, time);
    ctx.restore();
  }

  function portrait(time) {
    const L = PORTRAIT;
    const s = width / L.w;
    const usable = height / s;
    // Keep the layout above the caption; shrink it if the viewer is short.
    const fitScale = Math.min(1, Math.max(0.55, (usable - 210) / L.h));
    ctx.save();
    ctx.scale(s, s);
    ctx.translate((L.w - L.w * fitScale) / 2, 0);
    ctx.scale(fitScale, fitScale);
    scene(L, time);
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
