"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";

export default function SuperadminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/superadmin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Authentication failed.");
        setLoading(false);
        return;
      }

      router.push("/superadmin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071224] px-5 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(37,99,232,0.24),transparent_45%),radial-gradient(circle_at_75%_75%,rgba(0,203,167,0.16),transparent_45%)]"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0A192F]/90 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        <div className="mb-5">
          <BrandLogo className="w-32" sizes="128px" onDark eager />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#00CBA7]">
            PROTECTED ACCESS
          </span>
          <Link
            href="/"
            className="font-mono text-[10px] font-semibold text-slate-400 hover:text-white"
          >
            ← Site Home
          </Link>
        </div>

        <h1 className="heading-on-dark mt-4 font-heading text-3xl font-black text-white">
          Superadmin Portal
        </h1>
        <p className="mt-2 text-xs leading-5 text-slate-300">
          Sign in with the configured superadmin email and password to view contact enquiries and send replies via Resend.
        </p>

        <form onSubmit={handleLogin} className="mt-7 space-y-4">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Superadmin Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@rym-grenergy.com"
              className="w-full rounded-xl border border-white/15 bg-[#071224] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00CBA7]"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-white/15 bg-[#071224] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00CBA7]"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#00CBA7] px-6 py-3.5 text-xs font-extrabold text-[#0A192F] shadow-lg transition hover:bg-[#3EDE9F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Verifying Credentials..." : "Sign In to Superadmin →"}
          </button>
        </form>
      </div>
    </main>
  );
}
