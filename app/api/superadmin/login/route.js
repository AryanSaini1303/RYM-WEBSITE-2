import { NextResponse } from "next/server";
import {
  createSessionToken,
  isSuperadminConfigured,
  SESSION_COOKIE_NAME,
  verifySuperadminCredentials,
} from "../../../lib/superadminAuth";

export async function POST(request) {
  try {
    if (!isSuperadminConfigured()) {
      return NextResponse.json(
        {
          error:
            "Superadmin credentials are not configured in environment variables.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const email = String(body?.email || "").trim();
    const password = String(body?.password || "");

    if (!verifySuperadminCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid superadmin email or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(email);
    const response = NextResponse.json({ ok: true });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication failed." },
      { status: 500 }
    );
  }
}
