"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export const solutionNav = [
  { href: "/solutions/computer-vision", label: "Computer Vision & Video Analytics", tag: "Industrial Vision", num: "01" },
  { href: "/solutions/weighbridge-ai", label: "Weighbridge AI", tag: "Revenue Protection", num: "02" },
  { href: "/solutions/rail-yard-management", label: "Rail Yard Management", tag: "Rail Logistics", num: "03" },
  { href: "/solutions/yardwise", label: "YardWise", tag: "Spatial Operations", num: "04" },
  { href: "/solutions/intellexa-ai", label: "Intellexa AI", tag: "Document Intelligence", num: "05" },
  { href: "/solutions/nexora-one", label: "Nexora One", tag: "Enterprise Automation", num: "06" },
  { href: "/solutions/intelligent-analyst", label: "Intelligent SLA / AI Business Analyst", tag: "Decision Intelligence", num: "07" },
  { href: "/solutions/mmlp-spatial-operations", label: "MMLP & Spatial Operations", tag: "Multimodal Logistics", num: "08" },
  { href: "/solutions/platform-integration-services", label: "Platform & Integration Services", tag: "System Integration", num: "09" },
];

export const mainNav = [
  { href: "/", label: "Home", num: "01" },
  { href: "/platform", label: "Platform", num: "02" },
  // 03 is Solutions dropdown
  { href: "/industries", label: "Industries", num: "04" },
  { href: "/case-studies", label: "Case Studies", num: "05" },
  { href: "/company", label: "Company", num: "06" },
  { href: "/insights", label: "Insights", num: "07" },
  { href: "/contact", label: "Contact", num: "08" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSolutionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0" aria-label="RYM Grenergy home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0A192F] font-heading text-lg font-black text-white shadow-md transition-transform duration-200 group-hover:scale-105">
            R
          </span>
          <span className="hidden sm:block">
            <span className="block font-heading text-sm sm:text-base font-black leading-none text-[#0A192F]">
              RYM GRENERGY
            </span>
            <span className="mt-1 block font-mono text-[7px] sm:text-[8px] font-bold tracking-[0.2em] text-[#2563E8]">
              INDUSTRIAL INTELLIGENCE
            </span>
          </span>
        </Link>

        {/* Desktop Navigation across the panel */}
        <nav className="hidden items-center gap-1.5 lg:gap-3 xl:gap-4 text-[12px] font-bold text-slate-600 lg:flex" aria-label="Primary navigation">
          {/* 01 Home */}
          <Link
            href="/"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Home
          </Link>

          {/* 02 Platform */}
          <Link
            href="/platform"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/platform") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Platform
          </Link>

          {/* 03 Solutions Mega Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls="solutions-mega-menu"
              onClick={() => setSolutionsOpen((prev) => !prev)}
              onMouseEnter={() => setSolutionsOpen(true)}
              className={`flex items-center gap-1 whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
                pathname.startsWith("/solutions") ? "text-[#2563E8] bg-blue-50/60" : ""
              }`}
            >
              <span>Solutions</span>
              <svg
                aria-hidden="true"
                className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180 text-[#2563E8]" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {solutionsOpen && (
              <div
                id="solutions-mega-menu"
                onMouseLeave={() => setSolutionsOpen(false)}
                className="absolute left-1/2 top-full z-50 mt-3 w-[720px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300/60 ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-slate-50/70 rounded-t-xl">
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
                      DivyaDrishti Modular Solutions
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-extrabold text-[#0A192F]">
                      Purpose-built operational intelligence modules (01 - 09)
                    </p>
                  </div>
                  <Link
                    href="/#solutions"
                    onClick={() => setSolutionsOpen(false)}
                    className="font-mono text-[10px] font-bold text-[#2563E8] hover:underline"
                  >
                    View Grid →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-1.5 p-2">
                  {solutionNav.map((solution) => (
                    <Link
                      key={solution.href}
                      href={solution.href}
                      onClick={() => setSolutionsOpen(false)}
                      className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-blue-50"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 font-mono text-[10px] font-bold text-slate-500 transition-colors group-hover:bg-[#2563E8] group-hover:text-white">
                        {solution.num}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-[#0A192F] transition-colors group-hover:text-[#2563E8] leading-tight">
                          {solution.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9px] text-slate-400">
                          {solution.tag}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 04 Industries */}
          <Link
            href="/industries"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/industries") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Industries
          </Link>

          {/* 05 Case Studies */}
          <Link
            href="/case-studies"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/case-studies") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Case Studies
          </Link>

          {/* 06 Company */}
          <Link
            href="/company"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/company") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Company
          </Link>

          {/* 07 Insights */}
          <Link
            href="/insights"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/insights") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Insights
          </Link>

          {/* 08 Contact */}
          <Link
            href="/contact"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/contact") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* 09 Book a Demo (Primary CTA Direct) */}
        <div className="hidden items-center gap-2 lg:flex shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#2563E8]"
          >
            <span>Book a Demo</span>
            <span className="text-[#00CBA7]">→</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-lg font-bold text-[#0A192F] lg:hidden"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Drawer (All 01-09 Navigation Items) */}
      {mobileMenuOpen && (
        <nav className="border-t border-slate-200 bg-white px-5 py-5 lg:hidden animate-in fade-in slide-in-from-top-2 duration-150" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-7xl gap-1 text-sm font-semibold">
            {/* 01 Home */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Home</span>
              <span className="font-mono text-[10px] text-slate-400">01</span>
            </Link>

            {/* 02 Platform */}
            <Link
              href="/platform"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/platform") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Platform</span>
              <span className="font-mono text-[10px] text-slate-400">02</span>
            </Link>

            {/* 03 Solutions (Collapsible with all 9 modules) */}
            <div>
              <button
                type="button"
                aria-expanded={solutionsOpen}
                onClick={() => setSolutionsOpen((open) => !open)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-slate-50"
              >
                <span>Solutions (Mega Menu)</span>
                <span className="font-mono text-[10px] text-[#2563E8]">
                  03 {solutionsOpen ? "▲" : "▼"}
                </span>
              </button>

              {solutionsOpen && (
                <div className="my-1 grid gap-1 rounded-xl bg-slate-50 p-2 border border-slate-100">
                  {solutionNav.map((solution) => (
                    <Link
                      key={solution.href}
                      href={solution.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setSolutionsOpen(false);
                      }}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold text-slate-700 hover:bg-white hover:text-[#2563E8]"
                    >
                      <span>{solution.label}</span>
                      <span className="font-mono text-[9px] text-slate-400">{solution.num}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 04 Industries */}
            <Link
              href="/industries"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/industries") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Industries</span>
              <span className="font-mono text-[10px] text-slate-400">04</span>
            </Link>

            {/* 05 Case Studies */}
            <Link
              href="/case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/case-studies") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Case Studies</span>
              <span className="font-mono text-[10px] text-slate-400">05</span>
            </Link>

            {/* 06 Company */}
            <Link
              href="/company"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/company") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Company</span>
              <span className="font-mono text-[10px] text-slate-400">06</span>
            </Link>

            {/* 07 Insights */}
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/insights") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Insights</span>
              <span className="font-mono text-[10px] text-slate-400">07</span>
            </Link>

            {/* 08 Contact */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/contact") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Contact</span>
              <span className="font-mono text-[10px] text-slate-400">08</span>
            </Link>

            {/* 09 Book a Demo (Primary CTA Direct) */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 flex items-center justify-between rounded-xl bg-[#0A192F] px-4 py-3 text-center text-sm font-bold text-white shadow-sm"
            >
              <span>09 Book a Demo</span>
              <span className="text-[#00CBA7]">→</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
