export function isMailerConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export function getFromAddress() {
  return (
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "RYM Grenergy <onboarding@resend.dev>"
  );
}

export function getReceiverAddress() {
  return (
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    "contact@rym-grenergy.com"
  );
}

export async function sendEmail({ to, subject, html, text, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured in .env.local.");
  }

  const payload = {
    from: getFromAddress(),
    to: Array.isArray(to) ? to : [to],
    subject,
    html,
    text,
  };

  if (replyTo) {
    payload.reply_to = replyTo;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }

  return res.json();
}

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
