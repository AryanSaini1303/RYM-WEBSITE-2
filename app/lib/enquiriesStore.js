import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "enquiries.json");

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.writeFile(STORE_PATH, "[]", "utf8");
  }
}

export async function listEnquiries() {
  await ensureStore();
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeEnquiries(items) {
  await ensureStore();
  const tmpPath = `${STORE_PATH}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(items, null, 2), "utf8");
  await fs.rename(tmpPath, STORE_PATH);
}

export async function addEnquiry(entry) {
  const items = await listEnquiries();
  const next = [entry, ...items];
  await writeEnquiries(next);
  return entry;
}

export async function appendReply(enquiryId, replyRecord) {
  const items = await listEnquiries();
  let updated = null;
  const next = items.map((item) => {
    if (item.id !== enquiryId) return item;
    updated = {
      ...item,
      status: "replied",
      updatedAt: replyRecord.sentAt,
      replies: [...(item.replies || []), replyRecord],
    };
    return updated;
  });

  if (!updated) return null;
  await writeEnquiries(next);
  return updated;
}

export async function updateEnquiryStatus(enquiryId, status) {
  const allowed = new Set(["new", "replied", "archived"]);
  if (!allowed.has(status)) return null;

  const items = await listEnquiries();
  let updated = null;
  const next = items.map((item) => {
    if (item.id !== enquiryId) return item;
    updated = {
      ...item,
      status,
      updatedAt: new Date().toISOString(),
    };
    return updated;
  });

  if (!updated) return null;
  await writeEnquiries(next);
  return updated;
}

export async function deleteEnquiry(enquiryId) {
  const items = await listEnquiries();
  const next = items.filter((item) => item.id !== enquiryId);
  if (next.length === items.length) return false;
  await writeEnquiries(next);
  return true;
}
