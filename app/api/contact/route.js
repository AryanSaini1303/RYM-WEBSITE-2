import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { addEnquiry } from "../../lib/enquiriesStore";
import {
  buildAutoConfirmationEmail,
  buildTeamNotificationEmail,
} from "../../lib/emailTemplates";
import {
  getReceiverAddress,
  isMailerConfigured,
  sendEmail,
} from "../../lib/mailer";

export async function POST(request) {
  try {
    const body = await request.json();

    const fullName = String(body?.fullName || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const designation = String(body?.designation || "").trim();
    const organisation = String(body?.organisation || "").trim();
    const industry = String(body?.industry || "Not specified").trim();
    const enquiryType = String(body?.enquiryType || "General Enquiry").trim();
    const solution = String(body?.solution || "DivyaDrishti AI 360").trim();
    const requirements = String(body?.requirements || "").trim();
    const consent = Boolean(body?.consent);

    if (!fullName || !email || !requirements || !consent) {
      return NextResponse.json(
        {
          error:
            "Full name, work email, requirements, and privacy consent are required.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `RYM-${crypto.randomInt(1000, 9999)}`;
    const createdAt = new Date().toISOString();

    const enquiryRecord = {
      id: crypto.randomUUID(),
      referenceId,
      fullName,
      email,
      phone,
      designation,
      organisation,
      industry,
      enquiryType,
      solution,
      requirements,
      status: "new",
      createdAt,
      updatedAt: createdAt,
      replies: [],
    };

    await addEnquiry(enquiryRecord);

    let emailStatus = "stored_only";

    if (isMailerConfigured()) {
      const receiver = getReceiverAddress();

      try {
        if (receiver) {
          const teamMail = buildTeamNotificationEmail(enquiryRecord);
          await sendEmail({
            to: receiver,
            replyTo: email,
            ...teamMail,
          });
        }

        const autoReply = buildAutoConfirmationEmail(enquiryRecord);
        await sendEmail({
          to: email,
          ...autoReply,
        });

        emailStatus = "sent";
      } catch (mailErr) {
        console.error("Resend send error:", mailErr);
        emailStatus = "mail_failed_but_saved";
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      emailStatus,
    });
  } catch (error) {
    console.error("Contact POST error:", error);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now." },
      { status: 500 }
    );
  }
}
