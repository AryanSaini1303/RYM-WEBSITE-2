"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import BrandLogo from "./BrandLogo";

export const solutionNav = [
  { href: "/solutions/computer-vision", label: "Computer Vision & Video Analytics", tag: "Industrial Vision", num: "01" },
  { href: "/solutions/weighbridge-ai", label: "Weighbridge AI", tag: "Revenue Protection", num: "02" },
  { href: "/solutions/rail-yard-management", label: "Rail Yard Management", tag: "Rail Logistics", num: "03" },
  { href: "/solutions/yardwise", label: "YardWise", tag: "Spatial Operations", num: "04" },
  { href: "/solutions/intellexa-ai", label: "Intellexa AI", tag: "Document Intelligence", num: "05" },
  { href: "/solutions/intelligent-analyst", label: "Intelligent SLA / AI Business Analyst", tag: "Decision Intelligence", num: "06" },
  { href: "/solutions/mmlp-spatial-operations", label: "MMLP & Spatial Operations", tag: "Multimodal Logistics", num: "07" },
  { href: "/solutions/platform-integration-services", label: "Platform & Integration Services", tag: "System Integration", num: "08" },
];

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

export const peopleNav = [
  {
    href: "/life-at-rym",
    label: "Life at RYM",
    tag: "Culture & Workspaces",
    description: "Engineering ethos, Gurugram & IIT Roorkee hubs, and team values",
    num: "01",
  },
  {
    href: "/employees",
    label: "Current Employees",
    tag: "People Directory",
    description: "Meet the builders and operational leaders behind DivyaDrishti AI 360",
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
  // 07 is People dropdown (Life at RYM & Current Employees)
  { href: "/contact", label: "Contact", num: "08" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(false);
  const dropdownRef = useRef(null);
  const resourcesDropdownRef = useRef(null);
  const peopleDropdownRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSolutionsOpen(false);
      }
      if (resourcesDropdownRef.current && !resourcesDropdownRef.current.contains(event.target)) {
        setResourcesOpen(false);
      }
      if (peopleDropdownRef.current && !peopleDropdownRef.current.contains(event.target)) {
        setPeopleOpen(false);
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

  const isPeopleActive =
    pathname.startsWith("/life-at-rym") || pathname.startsWith("/employees");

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
            className="relative"
            ref={dropdownRef}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              aria-controls="solutions-mega-menu"
              onClick={() => {
                setResourcesOpen(false);
                setPeopleOpen(false);
                setSolutionsOpen((prev) => !prev);
              }}
              onMouseEnter={() => {
                setResourcesOpen(false);
                setPeopleOpen(false);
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
              <div id="solutions-mega-menu" className="absolute left-0 top-full z-50 w-[500px] pt-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-300/50 ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="grid grid-cols-2 gap-1">
                    {solutionNav.map((solution) => (
                      <Link
                        key={solution.href}
                        href={solution.href}
                        onClick={() => setSolutionsOpen(false)}
                        className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors duration-150 hover:bg-blue-50 ${
                          isActive(solution.href) ? "bg-blue-50/70" : ""
                        }`}
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-slate-100 font-mono text-[10px] font-bold text-slate-500 transition-colors group-hover:bg-[#2563E8] group-hover:text-white">
                          {solution.num}
                        </span>
                        <div className="min-w-0">
                          <span className="block truncate text-xs font-bold leading-tight text-[#0A192F] group-hover:text-[#2563E8]">
                            {solution.label}
                          </span>
                          <span className="block font-mono text-[9px] text-slate-400">
                            {solution.tag}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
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
                setPeopleOpen(false);
                setResourcesOpen((prev) => !prev);
              }}
              onMouseEnter={() => {
                setSolutionsOpen(false);
                setPeopleOpen(false);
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

          {/* 07 People Dropdown (Life at RYM & Current Employees) */}
          <div
            className="relative"
            ref={peopleDropdownRef}
            onMouseLeave={() => setPeopleOpen(false)}
          >
            <button
              type="button"
              aria-expanded={peopleOpen}
              aria-controls="people-menu"
              onClick={() => {
                setSolutionsOpen(false);
                setResourcesOpen(false);
                setPeopleOpen((prev) => !prev);
              }}
              onMouseEnter={() => {
                setSolutionsOpen(false);
                setResourcesOpen(false);
                setPeopleOpen(true);
              }}
              className={`flex items-center gap-1 whitespace-nowrap px-2 py-1.5 rounded-lg transition-colors duration-200 hover:text-[#2563E8] ${
                isPeopleActive ? "text-[#2563E8] bg-blue-50/60" : ""
              }`}
            >
              <span>People</span>
              <svg
                aria-hidden="true"
                className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
                  peopleOpen ? "rotate-180 text-[#2563E8]" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {peopleOpen && (
              <div id="people-menu" className="absolute left-0 top-full z-50 w-60 pt-2">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-300/50 ring-1 ring-slate-900/5 animate-in fade-in slide-in-from-top-1 duration-150">
                  {peopleNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setPeopleOpen(false)}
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

            {/* 03 Solutions (Collapsible with all 8 modules) */}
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

            {/* 07 People (Collapsible: Life at RYM & Current Employees) */}
            <div>
              <button
                type="button"
                aria-expanded={peopleOpen}
                onClick={() => setPeopleOpen((open) => !open)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left ${isPeopleActive ? "bg-blue-50 text-[#2563E8]" : "hover:bg-slate-50"}`}
              >
                <span>People (Life at RYM &amp; Team)</span>
                <span className="font-mono text-[10px] text-[#2563E8]">
                  07 {peopleOpen ? "▲" : "▼"}
                </span>
              </button>

              {peopleOpen && (
                <div className="my-1 grid gap-1 rounded-xl bg-slate-50 p-2 border border-slate-100">
                  {peopleNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setPeopleOpen(false);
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
