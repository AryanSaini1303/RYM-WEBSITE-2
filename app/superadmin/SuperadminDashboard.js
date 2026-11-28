"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const quickTemplates = [
  {
    label: "Schedule Demo",
    body: "Thank you for your interest in RYM Grenergy. We would be glad to schedule a tailored product demonstration of DivyaDrishti AI 360 for your team.\n\nPlease share two preferred time slots this week along with any site-specific requirements.",
  },
  {
    label: "Technical Scope",
    body: "Thank you for reaching out. Our solution engineering team has reviewed your enquiry and would like to understand your existing camera, sensor, and ERP/CSM integration setup.\n\nCould you share your site count and preferred deployment mode (Cloud, On-Premises, or Hybrid)?",
  },
  {
    label: "Acknowledge",
    body: "Thank you for contacting RYM Grenergy. We have received your enquiry and assigned a solution architect to review your operational requirements. We will follow up with a detailed response shortly.",
  },
];

function getInitials(name) {
  const parts = String(name || "U")
    .trim()
    .split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[parts.length - 1][0] || ""}`.toUpperCase();
}

function statusBadge(status) {
  if (status === "replied") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }
  if (status === "archived") {
    return "border-slate-200 bg-slate-100 text-slate-600";
  }
  return "border-blue-200 bg-blue-50 text-[#2563E8]";
}

export default function SuperadminDashboard({
  adminEmail,
  initialEnquiries,
  mailConfig,
}) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState(initialEnquiries || []);
  const [activeNav, setActiveNav] = useState("all"); // all | new | replied | archived | settings
  const [openedId, setOpenedId] = useState(null);
  const [search, setSearch] = useState("");
  const [replySubject, setReplySubject] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const counts = {
    all: enquiries.filter((i) => i.status !== "archived").length,
    new: enquiries.filter((i) => i.status === "new").length,
    replied: enquiries.filter((i) => i.status === "replied").length,
    archived: enquiries.filter((i) => i.status === "archived").length,
  };

  const filtered = enquiries.filter((item) => {
    const matchesNav =
      activeNav === "all"
        ? item.status !== "archived"
        : item.status === activeNav;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.fullName?.toLowerCase().includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.referenceId?.toLowerCase().includes(q) ||
      item.organisation?.toLowerCase().includes(q) ||
      item.solution?.toLowerCase().includes(q);
    return matchesNav && matchesQuery;
  });

  const openedEnquiry = enquiries.find((i) => i.id === openedId) || null;

  function openEnquiry(item) {
    setOpenedId(item.id);
    setReplySubject(
      `Re: [${item.referenceId}] ${item.enquiryType} — RYM Grenergy`
    );
    setReplyMessage("");
    setFeedback(null);
  }

  async function handleRefresh() {
    setRefreshing(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/superadmin/enquiries");
      if (res.status === 401) {
        router.push("/superadmin/login");
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data.enquiries)) {
        setEnquiries(data.enquiries);
      }
    } finally {
      setRefreshing(false);
    }
  }

  async function handleSendReply(e) {
    e.preventDefault();
    if (!openedEnquiry) return;

    const subjectToSend =
      replySubject.trim() ||
      `Re: [${openedEnquiry.referenceId}] ${openedEnquiry.enquiryType} — RYM Grenergy`;

    setSendingReply(true);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/superadmin/enquiries/${openedEnquiry.id}/reply`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            subject: subjectToSend,
            message: replyMessage,
          }),
        }
      );
      const data = await res.json();

      if (res.status === 401) {
        router.push("/superadmin/login");
        return;
      }

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data?.error || "Failed to send reply.",
        });
        setSendingReply(false);
        return;
      }

      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === openedEnquiry.id ? data.enquiry : item
        )
      );
      setReplyMessage("");
      setFeedback({
        type: "success",
        text: `Reply delivered to ${openedEnquiry.email} via Resend.`,
      });
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending reply.",
      });
    } finally {
      setSendingReply(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/superadmin/logout", { method: "POST" });
    router.push("/superadmin/login");
    router.refresh();
  }

  const navItems = [
    { id: "all", label: "Active Inbox", count: counts.all },
    { id: "new", label: "Pending / New", count: counts.new },
    { id: "replied", label: "Replied", count: counts.replied },
    { id: "archived", label: "Archived", count: counts.archived },
    { id: "settings", label: "Mail & Config", count: null },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F9] text-[#0A192F] lg:flex-row">
      {/* Persistent Left Dark Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between bg-[#071224] text-white lg:w-64 lg:border-r lg:border-white/10">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563E8] to-[#00CBA7] font-heading text-sm font-black text-white">
              R
            </span>
            <div>
              <p className="font-heading text-sm font-black leading-none text-white">
                RYM GRENERGY
              </p>
              <p className="mt-1 font-mono text-[9px] font-bold tracking-[0.2em] text-[#00CBA7]">
                SUPERADMIN
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1 p-4">
            <p className="px-3 pb-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Enquiry Workflow
            </p>
            {navItems.map((nav) => {
              const active = activeNav === nav.id && !openedEnquiry;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(nav.id);
                    setOpenedId(null);
                    setFeedback(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                    active
                      ? "bg-[#2563E8] text-white shadow-md shadow-[#2563E8]/25"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{nav.label}</span>
                  {nav.count !== null && (
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {nav.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Admin Profile & Sign Out */}
        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#00CBA7]">
              Authenticated Admin
            </p>
            <p className="mt-1 truncate font-mono text-[11px] text-slate-200">
              {adminEmail}
            </p>
            <div className="mt-3 flex gap-2">
              <Link
                href="/"
                className="flex-1 rounded-lg border border-white/15 bg-white/5 py-1.5 text-center text-[11px] font-bold text-slate-200 transition hover:bg-white/10"
              >
                Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 rounded-lg bg-[#00CBA7] py-1.5 text-[11px] font-extrabold text-[#0A192F] transition hover:bg-[#3EDE9F]"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Top Utility Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div>
            {openedEnquiry ? (
              <button
                type="button"
                onClick={() => {
                  setOpenedId(null);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#2563E8] hover:underline"
              >
                <span>← Back to Enquiries</span>
              </button>
            ) : (
              <h1 className="font-heading text-xl font-black text-[#0A192F]">
                {navItems.find((n) => n.id === activeNav)?.label}
              </h1>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-bold sm:inline-flex ${
                mailConfig?.configured
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  mailConfig?.configured ? "bg-[#00CBA7]" : "bg-amber-500"
                }`}
              />
              {mailConfig?.configured ? "RESEND ACTIVE" : "RESEND NOT CONFIGURED"}
            </span>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0A192F] shadow-sm transition hover:border-[#2563E8] hover:text-[#2563E8] disabled:opacity-50"
            >
              {refreshing ? "Refreshing..." : "↻ Refresh"}
            </button>
          </div>
        </header>

        {/* Body */}
        <main className="flex-1 p-6 sm:p-8">
          {activeNav === "settings" && !openedEnquiry ? (
            /* Mail & System Config View */
            <div className="mx-auto max-w-3xl space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
                  RESEND &amp; ENVIRONMENT STATUS
                </p>
                <h2 className="mt-2 font-heading text-2xl font-black text-[#0A192F]">
                  Automated Email &amp; Reply Configuration
                </h2>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Contact form submissions automatically trigger an inbound notification and an auto-confirmation email via Resend.
                </p>

                <div className="mt-6 space-y-3 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                    <span className="font-mono text-slate-500">RESEND_API_KEY</span>
                    <span className="font-mono font-bold text-emerald-700">
                      {mailConfig?.configured ? "Configured ✓" : "Missing ✕"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                    <span className="font-mono text-slate-500">RESEND_FROM_EMAIL</span>
                    <span className="font-mono font-bold text-[#0A192F]">
                      {mailConfig?.fromAddress}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F8FAFC] p-4">
                    <span className="font-mono text-slate-500">CONTACT_RECEIVER_EMAIL</span>
                    <span className="font-mono font-bold text-[#0A192F]">
                      {mailConfig?.receiverAddress}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : openedEnquiry ? (
            /* Focused Enquiry Detail & Reply Workspace */
            <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
              {/* Left 8 cols: Thread + Reply Composer */}
              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#0A192F] font-heading text-sm font-black text-[#00CBA7]">
                        {getInitials(openedEnquiry.fullName)}
                      </span>
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
                          {openedEnquiry.referenceId} · {openedEnquiry.enquiryType}
                        </span>
                        <h2 className="mt-1 font-heading text-2xl font-black text-[#0A192F]">
                          {openedEnquiry.fullName}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                          {openedEnquiry.email}
                          {openedEnquiry.phone ? ` · ${openedEnquiry.phone}` : ""}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase ${statusBadge(
                        openedEnquiry.status
                      )}`}
                    >
                      {openedEnquiry.status}
                    </span>
                  </div>

                  {/* Conversation Thread */}
                  <div className="mt-6 space-y-4">
                    <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                        <span className="font-bold uppercase text-slate-600">
                          Inbound Message
                        </span>
                        <span>
                          {new Date(openedEnquiry.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                        {openedEnquiry.requirements}
                      </p>
                    </div>

                    {openedEnquiry.replies?.map((rep) => (
                      <div
                        key={rep.id}
                        className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                          <span className="font-bold text-emerald-800">
                            ✓ Reply Sent · {rep.subject}
                          </span>
                          <span className="text-slate-500">
                            {new Date(rep.sentAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                          {rep.message}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reply Composer Card */}
                <form
                  onSubmit={handleSendReply}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563E8]">
                      Send Reply via Resend
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickTemplates.map((tpl) => (
                        <button
                          key={tpl.label}
                          type="button"
                          onClick={() => setReplyMessage(tpl.body)}
                          className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 font-mono text-[10px] font-semibold text-slate-600 transition hover:border-[#2563E8] hover:text-[#2563E8]"
                        >
                          + {tpl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    required
                    value={
                      replySubject ||
                      `Re: [${openedEnquiry.referenceId}] ${openedEnquiry.enquiryType} — RYM Grenergy`
                    }
                    onChange={(e) => setReplySubject(e.target.value)}
                    placeholder="Subject"
                    className="input bg-[#F8FAFC]"
                  />

                  <textarea
                    rows={5}
                    required
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder={`Write your reply to ${openedEnquiry.fullName} (${openedEnquiry.email})...`}
                    className="input bg-[#F8FAFC]"
                  />

                  {feedback && (
                    <div
                      className={`rounded-xl px-4 py-3 text-xs font-semibold ${
                        feedback.type === "success"
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border border-red-200 bg-red-50 text-red-700"
                      }`}
                    >
                      {feedback.text}
                    </div>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={sendingReply}
                      className="rounded-full bg-[#0A192F] px-7 py-3 text-xs font-extrabold text-white transition hover:bg-[#2563E8] disabled:opacity-60"
                    >
                      {sendingReply ? "Sending..." : "Send Reply Email →"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Right 4 cols: Metadata & Workflow Actions */}
              <div className="space-y-5 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Lead Details
                  </p>
                  <dl className="mt-4 space-y-3 text-xs">
                    <div>
                      <dt className="text-slate-400">Organisation</dt>
                      <dd className="font-bold text-[#0A192F]">
                        {openedEnquiry.organisation || "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Designation</dt>
                      <dd className="font-bold text-[#0A192F]">
                        {openedEnquiry.designation || "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Industry</dt>
                      <dd className="font-bold text-[#0A192F]">
                        {openedEnquiry.industry}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Solution Interest</dt>
                      <dd className="font-bold text-[#2563E8]">
                        {openedEnquiry.solution}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          ) : (
            /* Full-Width Data Table Inbox */
            <div className="space-y-5">
              {/* Search Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search enquiries by name, email, reference ID, organisation, or solution..."
                  className="input max-w-lg bg-white shadow-sm"
                />
                <p className="font-mono text-xs text-slate-500">
                  Showing <strong className="text-[#0A192F]">{filtered.length}</strong>{" "}
                  enquiries
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                {filtered.length === 0 ? (
                  <div className="p-14 text-center text-xs text-slate-500">
                    No enquiries found in this view. Submissions from{" "}
                    <code>/contact</code> will appear here automatically.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          <th className="px-6 py-4">Reference</th>
                          <th className="px-6 py-4">Contact</th>
                          <th className="px-6 py-4">Enquiry &amp; Solution</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Received</th>
                          <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filtered.map((item) => (
                          <tr
                            key={item.id}
                            onClick={() => openEnquiry(item)}
                            className="cursor-pointer transition hover:bg-slate-50/80"
                          >
                            <td className="px-6 py-4 font-mono font-bold text-[#2563E8]">
                              {item.referenceId}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0A192F] font-heading text-[11px] font-black text-[#00CBA7]">
                                  {getInitials(item.fullName)}
                                </span>
                                <div>
                                  <p className="font-bold text-[#0A192F]">
                                    {item.fullName}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {item.email}
                                    {item.organisation
                                      ? ` · ${item.organisation}`
                                      : ""}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="font-semibold text-[#0A192F]">
                                {item.enquiryType}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                {item.solution}
                              </p>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${statusBadge(
                                  item.status
                                )}`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-mono text-[11px] text-slate-500">
                              {new Date(item.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <span className="inline-flex rounded-full bg-[#0A192F] px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#2563E8]">
                                Open →
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
