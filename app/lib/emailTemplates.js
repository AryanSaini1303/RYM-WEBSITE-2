import { officePhones } from "../data/office";
import { escapeHtml } from "./mailer";

const companyName = "RYM Grenergy Solution Pvt. Ltd.";
const teamName = "RYM Grenergy Team";
const contactEmail = "contact@rym-grenergy.com";
const primaryPhone = officePhones[0];

const timestampFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function formatTimestamp(value) {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime())
    ? `${timestampFormat.format(date)} IST`
    : "Not available";
}

function wrapEmail({ title, preview, body }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background:#eef3f8;color:#0a192f;font-family:Arial,Helvetica,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preview)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#eef3f8;">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <!--[if mso]><table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #dbe5ef;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="border-top:4px solid #00cba7;background:#0a192f;padding:24px;color:#ffffff;">
              <p style="margin:0 0 12px;color:#a9f3e5;font-size:14px;font-weight:bold;">RYM Grenergy</p>
              <h1 style="margin:0;font-size:28px;line-height:1.2;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;font-size:16px;line-height:1.55;overflow-wrap:anywhere;word-break:break-word;">
              ${body}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 24px;border-top:1px solid #dbe5ef;background:#f8fafc;color:#475569;font-size:13px;line-height:1.6;">
              <strong style="color:#0a192f;">${companyName}</strong><br>
              <a href="mailto:${contactEmail}" style="color:#1d4ed8;">${contactEmail}</a><br>
              <a href="tel:${primaryPhone.number}" style="color:#1d4ed8;">${primaryPhone.label}</a>
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function detailsHtml(rows) {
  return `<table width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px;background:#f8fafc;border:1px solid #dbe5ef;border-radius:8px;font-size:14px;line-height:1.45;">
    ${rows.map(([label, value]) => `
      <tr>
        <th scope="row" width="38%" align="left" valign="top" style="padding:8px 10px;color:#475569;font-weight:normal;">${escapeHtml(label)}</th>
        <td valign="top" style="padding:8px 10px;color:#0a192f;font-weight:bold;word-break:break-word;">${escapeHtml(value)}</td>
      </tr>
    `).join("")}
  </table>`;
}

function detailsText(rows) {
  return rows.map(([label, value]) => `${label}: ${value}`).join("\n");
}

function messageHtml(value) {
  return escapeHtml(value).replace(/\r\n?|\n/g, "<br>");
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
  const title = "We’ve received your enquiry";
  const nextStep = "Our team will review the details you shared and get back to you. If you need to add anything, you can reply to this email.";
  const rows = [
    ["Reference", referenceId],
    ["Enquiry type", enquiryType],
    ["Industry", industry],
    ["Solution of interest", solution],
    ["Received", formatTimestamp(createdAt)],
  ];

  return {
    subject: `We’ve received your enquiry [${referenceId}] | RYM Grenergy`,
    html: wrapEmail({
      title,
      preview: "Thanks for contacting RYM Grenergy. Here’s a copy of what you submitted.",
      body: `
        <p style="margin:0 0 12px;">Hello ${escapeHtml(fullName)},</p>
        <p style="margin:0 0 20px;">Thanks for contacting RYM Grenergy. Here’s a copy of your submission.</p>
        ${detailsHtml(rows)}
        <h2 style="margin:0 0 6px;font-size:16px;">Your requirements</h2>
        <p style="margin:0 0 20px;color:#334155;">${messageHtml(requirements)}</p>
        <p style="margin:0 0 20px;">${nextStep}</p>
        <p style="margin:0;">Regards,<br><strong>${teamName}</strong></p>
      `,
    }),
    text: `Hello ${fullName},\n\nThanks for contacting RYM Grenergy. Here’s a copy of your submission.\n\n${detailsText(rows)}\n\nYour requirements\n${requirements}\n\n${nextStep}\n\nRegards,\n${teamName}\n${contactEmail}\n${primaryPhone.label}`,
  };
}

export function buildTeamNotificationEmail({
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
}) {
  const title = "New website enquiry";
  const nextStep = "Reply to this email to contact the person who submitted the enquiry.";
  const rows = [
    ["Reference", referenceId],
    ["Enquiry type", enquiryType],
    ["Name", fullName],
    ["Work email", email],
    ["Phone", phone || "Not provided"],
    ["Designation", designation || "Not provided"],
    ["Organisation", organisation || "Not provided"],
    ["Industry", industry],
    ["Solution of interest", solution],
    ["Received", formatTimestamp(createdAt)],
  ];

  return {
    subject: `[${referenceId}] New website enquiry`,
    html: wrapEmail({
      title,
      preview: "A new submission arrived through the website contact form.",
      body: `
        <p style="margin:0 0 20px;">${nextStep}</p>
        ${detailsHtml(rows)}
        <h2 style="margin:0 0 6px;font-size:16px;">Project scope or operational challenge</h2>
        <p style="margin:0;color:#334155;">${messageHtml(requirements)}</p>
      `,
    }),
    text: `${title}\n\n${nextStep}\n\n${detailsText(rows)}\n\nProject scope or operational challenge\n${requirements}`,
  };
}

export function buildSuperadminReplyEmail({ fullName, referenceId, message }) {
  const title = "Update on your enquiry";
  const rows = [["Reference", referenceId]];

  return {
    html: wrapEmail({
      title,
      preview: "The RYM Grenergy team has replied to your enquiry.",
      body: `
        <p style="margin:0 0 12px;">Hello ${escapeHtml(fullName)},</p>
        <p style="margin:0 0 20px;">${messageHtml(message)}</p>
        ${detailsHtml(rows)}
        <p style="margin:0;">Regards,<br><strong>${teamName}</strong></p>
      `,
    }),
    text: `Hello ${fullName},\n\n${message}\n\n${detailsText(rows)}\n\nRegards,\n${teamName}\n${contactEmail}\n${primaryPhone.label}`,
  };
}
