import { NextResponse } from "next/server";
import {
  deleteEnquiry,
  updateEnquiryStatus,
} from "../../../../lib/enquiriesStore";
import { getSuperadminSession } from "../../../../lib/superadminAuth";

export async function PATCH(request, { params }) {
  const session = await getSuperadminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const status = String(body?.status || "").trim();

  const updated = await updateEnquiryStatus(id, status);
  if (!updated) {
    return NextResponse.json(
      { error: "Enquiry not found or invalid status." },
      { status: 400 }
    );
  }

  return NextResponse.json({ ok: true, enquiry: updated });
}

export async function DELETE(_request, { params }) {
  const session = await getSuperadminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const removed = await deleteEnquiry(id);
  if (!removed) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
