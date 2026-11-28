import { Resend } from "resend";

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export function getFromEmail() {
  return (
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "RYM Grenergy <onboarding@resend.dev>"
  );
}

export function getReceiverEmail() {
  return process.env.CONTACT_RECEIVER_EMAIL?.trim() || "";
}
