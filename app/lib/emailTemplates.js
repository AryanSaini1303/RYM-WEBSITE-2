import { escapeHtml } from "./mailer";

function formatTimestamp(isoString) {
  try {
    return new Date(isoString || Date.now()).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });
  } catch {
    return new Date().toUTCString();
  }
}

function wrapEmailShell({ badge, title, subtitle, bodyHtml }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#EEF2F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0A192F;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#EEF2F7;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #CBD5E1;">
          <!-- Header -->
          <tr>
            <td style="background-color:#071224;padding:28px 32px;border-bottom:3px solid #00CBA7;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td valign="middle" width="44" style="padding-right:14px;">
                    <div style="width:40px;height:40px;line-height:40px;text-align:center;border-radius:10px;background-color:#2563E8;color:#FFFFFF;font-size:18px;font-weight:900;">
                      R
                    </div>
                  </td>
                  <td valign="middle">
                    <p style="margin:0;font-family:monospace;font-size:10px;font-weight:700;letter-spacing:2px;color:#00CBA7;text-transform:uppercase;">
                      ${escapeHtml(badge)}
                    </p>
                    <p style="margin:3px 0 0;font-size:12px;font-weight:700;color:#CBD5E1;letter-spacing:0.5px;">
                      RYM GRENERGY · DIVYADRISHTI AI 360
                    </p>
                  </td>
                </tr>
              </table>
              <h1 style="margin:18px 0 0;font-size:22px;line-height:1.3;font-weight:800;color:#FFFFFF;">
                ${escapeHtml(title)}
              </h1>
              ${
                subtitle
                  ? `<p style="margin:6px 0 0;font-size:13px;color:#94A3B8;">${escapeHtml(subtitle)}</p>`
                  : ""
              }
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;font-size:14px;line-height:1.65;color:#1E293B;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F8FAFC;padding:22px 32px;border-top:1px solid #E2E8F0;font-size:12px;line-height:1.6;color:#64748B;">
              <p style="margin:0;font-weight:700;color:#0A192F;">RYM Grenergy Solution Pvt. Ltd.</p>
              <p style="margin:4px 0 0;">Gurugram / NCR, Haryana, India · TIDES Business Incubator, IIT Roorkee, Uttarakhand</p>
              <p style="margin:4px 0 0;font-family:monospace;font-size:11px;color:#475569;">
                +91 820 005 5645 · +91 99289 27887 · contact@rym-grenergy.com
              </p>
              <p style="margin:10px 0 0;font-size:10px;letter-spacing:1px;text-transform:uppercase;color:#94A3B8;">
                Incubated at TIDES IIT Roorkee · DPIIT Recognized
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function buildInfoTable(rows) {
  const trs = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-size:12px;font-weight:700;color:#64748B;width:36%;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:9px 14px;border-bottom:1px solid #E2E8F0;font-size:13px;font-weight:600;color:#0A192F;vertical-align:top;">
            ${escapeHtml(value)}
          </td>
        </tr>
      `
    )
    .join("");

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;margin:18px 0 22px;">
      ${trs}
    </table>
  `;
}

export function buildAutoConfirmationEmail({
  fullName,
  referenceId,
  enquiryType,
  solution,
  industry,
  requirements,
  createdAt,
}) {
  const safeName = escapeHtml(fullName);
  const safeReq = escapeHtml(requirements).replace(/\n/g, "<br/>");
  const timestamp = formatTimestamp(createdAt);

  const summaryTable = buildInfoTable([
    ["Reference ID", referenceId],
    ["Enquiry Type", enquiryType],
    ["Solution Interest", solution],
    ["Industry Sector", industry],
    ["Logged At", `${timestamp} IST`],
  ]);

  const html = wrapEmailShell({
    badge: "AUTOMATED ENQUIRY CONFIRMATION",
    title: "We've received your enquiry.",
    subtitle: `Reference ID: ${referenceId}`,
    bodyHtml: `
      <p style="margin:0 0 14px;">Hello <strong>${safeName}</strong>,</p>
      <p style="margin:0 0 18px;">
        Thank you for contacting <strong>RYM Grenergy Solution Pvt. Ltd.</strong> Your enquiry has been logged and assigned to our solutions engineering team.
      </p>

      ${summaryTable}

      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;font-weight:700;color:#2563E8;text-transform:uppercase;letter-spacing:1.2px;">
        Your Submitted Requirements
      </p>
      <div style="background-color:#F8FAFC;border-left:3px solid #00CBA7;border-radius:0 8px 8px 0;padding:12px 16px;color:#334155;font-size:13px;margin-bottom:24px;">
        ${safeReq}
      </div>

      <p style="margin:0 0 10px;font-size:14px;font-weight:800;color:#0A192F;">What happens next</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
        <tr>
          <td style="padding:8px 0;font-size:13px;color:#334155;">
            <strong style="color:#2563E8;font-family:monospace;">01</strong> &nbsp;A solution architect reviews your operational and integration requirements.
          </td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:13px;color:#334155;">
            <strong style="color:#2563E8;font-family:monospace;">02</strong> &nbsp;We reply directly to this email thread with technical scope or demo slots.
          </td>
        </tr>
        <tr>
          <td style="padding:8px 0;font-size:13px;color:#334155;">
            <strong style="color:#2563E8;font-family:monospace;">03</strong> &nbsp;Need urgent assistance? Call us at <strong>+91 820 005 5645</strong>.
          </td>
        </tr>
      </table>

      <p style="margin:0;">Best regards,<br/><strong>RYM Grenergy Solutions Team</strong></p>
    `,
  });

  const text = `Hello ${fullName},\n\nThank you for contacting RYM Grenergy Solution Pvt. Ltd. Your enquiry has been logged.\n\nReference ID: ${referenceId}\nEnquiry Type: ${enquiryType}\nSolution Interest: ${solution}\nIndustry Sector: ${industry}\nLogged At: ${timestamp} IST\n\nYour Submitted Requirements:\n${requirements}\n\nWhat happens next:\n01. A solution architect reviews your operational and integration requirements.\n02. We reply directly to this email thread with technical scope or demo slots.\n03. For urgent assistance, call +91 820 005 5645.\n\nBest regards,\nRYM Grenergy Solutions Team`;

  return {
    subject: `Enquiry Confirmed [${referenceId}] — RYM Grenergy`,
    html,
    text,
  };
}

export function buildTeamNotificationEmail(enquiry) {
  const {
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
    createdAt,
  } = enquiry;

  const timestamp = formatTimestamp(createdAt);

  const leadTable = buildInfoTable([
    ["Reference ID", referenceId],
    ["Full Name", fullName],
    ["Work Email", email],
    ["Phone", phone || "Not provided"],
    ["Designation", designation || "Not provided"],
    ["Organisation", organisation || "Not provided"],
    ["Industry Sector", industry],
    ["Enquiry Type", enquiryType],
    ["Solution Interest", solution],
    ["Submitted At", `${timestamp} IST`],
  ]);

  const html = wrapEmailShell({
    badge: "NEW INBOUND ENQUIRY · ACTION REQUIRED",
    title: `${enquiryType}: ${fullName}`,
    subtitle: `${organisation || industry} · Ref ${referenceId}`,
    bodyHtml: `
      <p style="margin:0 0 14px;">
        A new enquiry was submitted via the RYM Grenergy website contact form. Reply directly to this email or respond from the <strong>/superadmin</strong> console.
      </p>

      ${leadTable}

      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;font-weight:700;color:#2563E8;text-transform:uppercase;letter-spacing:1.2px;">
        Operational Requirements
      </p>
      <div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:14px 16px;color:#0A192F;font-size:13px;">
        ${escapeHtml(requirements).replace(/\n/g, "<br/>")}
      </div>
    `,
  });

  const text = `New Contact Enquiry (${referenceId})\n\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nDesignation: ${designation || "N/A"}\nOrganisation: ${organisation || "N/A"}\nIndustry: ${industry}\nEnquiry Type: ${enquiryType}\nSolution: ${solution}\nSubmitted At: ${timestamp} IST\n\nRequirements:\n${requirements}`;

  return {
    subject: `[${referenceId}] New ${enquiryType} — ${fullName}`,
    html,
    text,
  };
}

export function buildSuperadminReplyEmail({ fullName, referenceId, message }) {
  const safeName = escapeHtml(fullName);
  const safeMsg = escapeHtml(message).replace(/\n/g, "<br/>");

  const html = wrapEmailShell({
    badge: `RESPONSE FROM RYM GRENERGY · ${referenceId}`,
    title: "Update on your enquiry",
    subtitle: `Reference ID: ${referenceId}`,
    bodyHtml: `
      <p style="margin:0 0 16px;">Hello <strong>${safeName}</strong>,</p>

      <div style="background-color:#F8FAFC;border-left:3px solid #2563E8;border-radius:0 10px 10px 0;padding:16px 18px;color:#1E293B;font-size:14px;line-height:1.7;margin-bottom:24px;">
        ${safeMsg}
      </div>

      <p style="margin:0 0 16px;font-size:13px;color:#475569;">
        You can reply directly to this email if you would like to share site layouts, camera counts, or preferred meeting times.
      </p>

      <p style="margin:0;">Best regards,<br/><strong>RYM Grenergy Solutions Team</strong></p>
    `,
  });

  const text = `Hello ${fullName},\n\n${message}\n\nReference ID: ${referenceId}\n\nBest regards,\nRYM Grenergy Solutions Team`;

  return { html, text };
}
