import { NextResponse } from "next/server";
import { listEnquiries } from "../../../lib/enquiriesStore";
import { getSuperadminSession } from "../../../lib/superadminAuth";

export async function GET() {
  const session = await getSuperadminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enquiries = await listEnquiries();
  return NextResponse.json({ enquiries });
}
