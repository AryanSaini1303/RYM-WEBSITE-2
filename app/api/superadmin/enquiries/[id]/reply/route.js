import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { appendReply, listEnquiries } from "../../../../../lib/enquiriesStore";
import { buildSuperadminReplyEmail } from "../../../../../lib/emailTemplates";
import { getReceiverAddress, isMailerConfigured, sendEmail } from "../../../../../lib/mailer";
import { getSuperadminSession } from "../../../../../lib/superadminAuth";

export async function POST(request, { params }) {
  const session = await getSuperadminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const subject = String(body?.subject || "").trim();
    const message = String(body?.message || "").trim();

    if (!subject || !message) {
      return NextResponse.json(
        { error: "Subject and reply message are required." },
        { status: 400 }
      );
    }

    const enquiries = await listEnquiries();
    const target = enquiries.find((item) => item.id === id);
    if (!target) {
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404 }
      );
    }

    if (!isMailerConfigured()) {
      return NextResponse.json(
        { error: "RESEND_API_KEY is not configured in .env.local." },
        { status: 503 }
      );
    }

    const replyMail = buildSuperadminReplyEmail({
      fullName: target.fullName,
      referenceId: target.referenceId,
      message,
    });

    await sendEmail({
      to: target.email,
      replyTo: getReceiverAddress(),
      subject,
      ...replyMail,
    });

    const replyRecord = {
      id: crypto.randomUUID(),
      subject,
      message,
      sentBy: session.email,
      sentAt: new Date().toISOString(),
    };

    const updated = await appendReply(id, replyRecord);
    return NextResponse.json({ ok: true, enquiry: updated });
  } catch (error) {
    console.error("Superadmin reply error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to send reply email via Resend." },
      { status: 500 }
    );
  }
}
