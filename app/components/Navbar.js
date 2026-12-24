"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import BrandLogo from "./BrandLogo";

const suites = [
  {
    href: "/solutions/computer-vision",
    label: "Computer Vision Suite",
    description: "AI vision for safety, quality and security.",
    icon: "M4 3l18 7-3 6-17-7z M17 12l3-3 M11 13l-2 5H2 M2 15v6",
  },
  {
    href: "/solutions/weighbridge-ai",
    label: "Logistics & Fleet Suite",
    description: "AI-powered logistics, weighbridge and fleet tracking.",
    icon: "M4 17H1V5h14v12H8 M15 8h5l3 5v4h-2 M15 17h2 M6 15a2 2 0 1 0 .01 0 M19 15a2 2 0 1 0 .01 0",
  },
  {
    href: "/platform#systems",
    label: "IoT & Sensor Suite",
    description: "Real-time data from assets and environment.",
    icon: "M12 11l-4 11h8z M12 7a2 2 0 1 0 .01 0 M7 5q-4 4 0 8 M17 5q4 4 0 8 M4 2q-6 7 0 14 M20 2q6 7 0 14",
  },
  {
    href: "/solutions/platform-integration-services#capabilities",
    label: "SCADA & Plant Suite",
    description: "Monitor, control and optimize plant and machinery operations.",
    icon: "M2 21V12l6-5v5l6-5v5l3-3V3h4l1 18z M6 16v1 M10 16v1 M14 16v1 M18 16v1",
  },
  {
    href: "/solutions/intellexa-ai",
    label: "Intelligent Document Suite",
    description: "Capture, classify and extract insights from documents.",
    icon: "M4 2h10l6 6v14H4z M14 2v6h6 M8 8h2 M8 12h8 M8 16h8",
  },
  {
    href: "/solutions/rail-yard-management",
    label: "Rail & Yard Management",
    description: "Rail yard automation, rake tracking and multi-modal logistics.",
    icon: "M5 18V6q0-2 2-2h10q2 0 2 2v12z M10 4V2h4v2 M5 7h14 M5 12h14 M8 15h1 M15 15h1 M8 18l-4 4 M16 18l4 4 M6 20h12",
  },
  {
    href: "/solutions/intelligent-analyst",
    label: "AI Business Observatory",
    description: "Dashboards, analytics and AI-driven decision support.",
    icon: "M2 21v-5h3v5z M8 21V12h3v9z M14 21V8h3v13z M20 21V3h3v18z",
  },
  {
    href: "/solutions/platform-integration-services",
    label: "Platform & Integrations",
    description: "APIs and connectors to integrate with existing enterprise systems (ERP/CRM/FOIS).",
    icon: "M2 6h6a3 3 0 1 1 5 0h5v5a3 3 0 1 1 0 5v5h-5a3 3 0 1 0-5 0H2v-5a3 3 0 1 0 0-5z",
  },
];

function SuiteLinks({ onSelect }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {suites.map(({ href, label, description, icon }) => (
        <Link
          key={href}
          href={href}
          onClick={onSelect}
          className="flex cursor-pointer items-center rounded-2xl bg-[#f2f9f5] py-3 pr-3 text-[#080e55] transition-colors hover:bg-emerald-100 focus-visible:outline-green-700"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" className="mx-4 size-8 shrink-0 text-green-700 lg:mx-6 lg:size-10">
            <path d={icon} />
          </svg>
          <span className="border-l-2 border-green-500 pl-4">
            <span className="block font-heading text-base leading-tight font-extrabold lg:text-lg">{label}</span>
            <span className="mt-0.5 block text-sm leading-tight font-medium">{description}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export const resourcesNav = [
  {
    href: "/case-studies",
    label: "Case Studies",
    tag: "Field Proofs & ROI",
    description: "Verified industrial deployments, KPI metrics, and sector outcomes",
    num: "01",
  },
  {
    href: "/insights",
    label: "Insights",
    tag: "News & Research",
    description: "Whitepapers, technical explainers, awards, and company updates",
    num: "02",
  },
];

export const mainNav = [
  { href: "/", label: "Home", num: "01" },
  { href: "/platform", label: "Platform", num: "02" },
  // 03 is Solutions dropdown
  { href: "/industries", label: "Industries", num: "04" },
  // 05 is Resources dropdown (Case Studies & Insights)
  { href: "/company", label: "Company", num: "06" },
  { href: "/life-at-rym", label: "Life at RYM", num: "07" },
  { href: "/contact", label: "Contact", num: "08" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const mobileSolutionsRef = useRef(null);
  const dropdownRef = useRef(null);
  const resourcesDropdownRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        !dropdownRef.current?.contains(event.target) &&
        !mobileSolutionsRef.current?.contains(event.target)
      ) {
        setSolutionsOpen(false);
      }
      if (resourcesDropdownRef.current && !resourcesDropdownRef.current.contains(event.target)) {
        setResourcesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isResourcesActive =
    pathname.startsWith("/case-studies") || pathname.startsWith("/insights");

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563E8]" aria-label="RYM Grenergy home">
          <BrandLogo alt="" className="w-32 sm:w-40" sizes="(min-width: 640px) 160px, 128px" eager />
        </Link>

        {/* Desktop Navigation across the panel */}
        <nav className="hidden items-center gap-1 lg:gap-2 xl:gap-3.5 text-[12px] font-bold text-slate-600 lg:flex" aria-label="Primary navigation">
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
          <div
            ref={dropdownRef}
            className="flex h-18 items-center"
            onMouseLeave={() => setSolutionsOpen(false)}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setSolutionsOpen(false);
                dropdownRef.current.querySelector("button").focus();
              }
            }}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls="solutions-mega-menu"
              onClick={(event) => {
                setResourcesOpen(false);
                const openedByHover = event.detail > 0 && window.matchMedia("(hover: hover)").matches;
                setSolutionsOpen((prev) => openedByHover || !prev);
              }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                setResourcesOpen(false);
                setSolutionsOpen(true);
              }}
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
              <div id="solutions-mega-menu" className="absolute top-[calc(100%-1.25rem)] left-1/2 z-50 w-[min(880px,94vw)] -translate-x-1/2 pt-7">
                <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                  <SuiteLinks onSelect={() => setSolutionsOpen(false)} />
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

          {/* 05 Resources Dropdown (Case Studies & Insights) */}
          <div
            className="relative"
            ref={resourcesDropdownRef}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-controls="resources-menu"
              onClick={() => {
                setSolutionsOpen(false);
                setResourcesOpen((prev) => !prev);
              }}
              onMouseEnter={() => {
                setSolutionsOpen(false);
                setResourcesOpen(true);
              }}
              className={`flex items-center gap-1 whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
                isResourcesActive ? "text-[#2563E8] bg-blue-50/60" : ""
              }`}
            >
              <span>Resources</span>
              <svg
                aria-hidden="true"
                className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
                  resourcesOpen ? "rotate-180 text-[#2563E8]" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {resourcesOpen && (
              <div id="resources-menu" className="absolute left-0 top-full z-50 w-60 pt-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-300/50 ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-1 duration-150">
                  {resourcesNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setResourcesOpen(false)}
                      className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-blue-50 ${
                        isActive(item.href) ? "bg-blue-50/70" : ""
                      }`}
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-slate-100 font-mono text-[10px] font-bold text-slate-500 transition-colors group-hover:bg-[#2563E8] group-hover:text-white">
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs font-bold leading-tight text-[#0A192F] group-hover:text-[#2563E8]">
                          {item.label}
                        </span>
                        <span className="block font-mono text-[9px] text-slate-400">
                          {item.tag}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 06 Company */}
          <Link
            href="/company"
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/company") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Company
          </Link>

          {/* 07 Life at RYM */}
          <Link
            href="/life-at-rym"
            aria-current={isActive("/life-at-rym") ? "page" : undefined}
            className={`whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
              isActive("/life-at-rym") ? "text-[#2563E8] bg-blue-50/60" : ""
            }`}
          >
            Life at RYM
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
        <nav className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-5 lg:hidden animate-in fade-in slide-in-from-top-2 duration-150" aria-label="Mobile navigation">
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

            {/* 03 Solutions (Collapsible with all 8 modules) */}
            <div ref={mobileSolutionsRef}>
              <button
                type="button"
                aria-expanded={solutionsOpen}
                onClick={() => setSolutionsOpen((open) => !open)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-slate-50"
              >
                <span>Solutions</span>
                <span className="font-mono text-[10px] text-[#2563E8]">
                  03 {solutionsOpen ? "▲" : "▼"}
                </span>
              </button>

              {solutionsOpen && (
                <SuiteLinks
                  onSelect={() => {
                    setMobileMenuOpen(false);
                    setSolutionsOpen(false);
                  }}
                />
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

            {/* 05 Resources (Collapsible: Case Studies & Insights) */}
            <div>
              <button
                type="button"
                aria-expanded={resourcesOpen}
                onClick={() => setResourcesOpen((open) => !open)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left ${isResourcesActive ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
              >
                <span>Resources (Case Studies &amp; Insights)</span>
                <span className="font-mono text-[10px] text-[#2563E8]">
                  05 {resourcesOpen ? "▲" : "▼"}
                </span>
              </button>

              {resourcesOpen && (
                <div className="my-1 grid gap-1 rounded-xl bg-slate-50 p-2 border border-slate-100">
                  {resourcesNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setResourcesOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold hover:bg-white hover:text-[#2563E8] ${
                        isActive(item.href) ? "bg-white text-[#2563E8]" : "text-slate-700"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[9px] text-slate-400">{item.num}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 06 Company */}
            <Link
              href="/company"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/company") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Company</span>
              <span className="font-mono text-[10px] text-slate-400">06</span>
            </Link>

            {/* 07 Life at RYM */}
            <Link
              href="/life-at-rym"
              aria-current={isActive("/life-at-rym") ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isActive("/life-at-rym") ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
            >
              <span>Life at RYM</span>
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
