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
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit the enquiry as valid JSON." },
      { status: 400 }
    );
  }

  try {
    const fullName = String(body?.fullName || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const designation = String(body?.designation || "").trim();
    const organisation = String(body?.organisation || "").trim();
    const industry = String(body?.industry || "Not specified").trim();
    const enquiryType = String(body?.enquiryType || "General Enquiry").trim();
    const solution = String(body?.solution || "Not Sure Yet").trim();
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

    let saved = false;
    try {
      await addEnquiry(enquiryRecord);
      saved = true;
    } catch (error) {
      console.error("Contact enquiry storage failed:", error.code ?? error.name);
    }

    let teamNotified = false;
    let confirmationSent = false;
    const mailerConfigured = isMailerConfigured();

    if (mailerConfigured) {
      try {
        await sendEmail({
          to: getReceiverAddress(),
          replyTo: email,
          ...buildTeamNotificationEmail(enquiryRecord),
        });
        teamNotified = true;
      } catch {
        console.error("Contact team notification failed:", referenceId);
      }
    }

    if (!saved && !teamNotified) {
      return NextResponse.json(
        {
          error: "We couldn't receive your enquiry right now. Please try again or email contact@rym-grenergy.com.",
        },
        { status: 503 }
      );
    }

    if (mailerConfigured) {
      try {
        await sendEmail({
          to: email,
          replyTo: getReceiverAddress(),
          ...buildAutoConfirmationEmail(enquiryRecord),
        });
        confirmationSent = true;
      } catch {
        console.error("Contact confirmation email failed:", referenceId);
      }
    }

    let emailStatus = "stored_only";
    if (teamNotified) {
      emailStatus = confirmationSent ? "sent" : "team_notified";
    } else if (mailerConfigured) {
      emailStatus = "mail_failed_but_saved";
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
