"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { currentEmployees, employeeDepartments } from "../data/team";

export default function EmployeesPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const departmentCounts = useMemo(() => {
    const counts = { All: currentEmployees.length };
    for (const dept of employeeDepartments) {
      if (dept !== "All") {
        counts[dept] = currentEmployees.filter((emp) => emp.department === dept).length;
      }
    }
    return counts;
  }, []);

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentEmployees.filter((employee) => {
      const matchesDept =
        selectedDepartment === "All" || employee.department === selectedDepartment;
      const matchesQuery =
        !q ||
        employee.name.toLowerCase().includes(q) ||
        employee.role.toLowerCase().includes(q) ||
        employee.department.toLowerCase().includes(q) ||
        employee.location.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [selectedDepartment, searchQuery]);

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#0A192F]">
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-[#00CBA7]"
      />

      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#071224] text-white py-20 sm:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,232,0.28),transparent_40%),radial-gradient(circle_at_80%_75%,rgba(0,203,167,0.16),transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#00CBA7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00CBA7]" />
              People Directory · Current Employees
            </div>

            <h1 className="heading-on-dark mt-6 font-heading text-4xl font-black leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
              The people building industrial intelligence at RYM.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Meet the current employees, engineers, and operational leaders turning edge computer vision, spatial analytics, and enterprise integrations into live industrial systems.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/life-at-rym"
                className="rounded-full bg-[#00CBA7] px-6 py-3.5 text-xs font-extrabold text-[#071224] shadow-md transition hover:bg-[#3EDE9F]"
              >
                Explore Life at RYM →
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-extrabold text-white backdrop-blur transition hover:bg-white/10"
              >
                Join Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Name Index & Filter Controls */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563E8]">
                Active Team Roster
              </p>
              <h2 className="mt-2 font-heading text-2xl font-black text-[#0A192F] sm:text-3xl">
                Current Employees ({currentEmployees.length})
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Filter by department or search by name and role.
              </p>
            </div>

            <div className="w-full lg:w-72">
              <label htmlFor="employee-search" className="sr-only">
                Search current employees
              </label>
              <input
                id="employee-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, role, or location..."
                className="input bg-slate-50"
              />
            </div>
          </div>

          {/* Department Filter Pills */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            {employeeDepartments.map((dept) => {
              const active = selectedDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDepartment(dept)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-[#0A192F] text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-[#2563E8] hover:text-[#2563E8]"
                  }`}
                >
                  <span>{dept}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? "bg-[#00CBA7] text-[#071224]" : "bg-white text-slate-500"
                    }`}
                  >
                    {departmentCounts[dept] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Employee Cards Grid */}
        {filteredEmployees.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {filteredEmployees.map((employee, index) => (
              <motion.article
                key={employee.id}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl"
              >
                <div className="relative h-72 overflow-hidden bg-[#0A192F]">
                  {employee.image ? (
                    <Image
                      src={employee.image}
                      alt={`${employee.name} — ${employee.role}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover ${employee.objectPos || "object-top"} transition duration-500 group-hover:scale-105`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0A192F] via-[#13294B] to-[#2563E8]/50">
                      <span className="grid h-24 w-24 place-items-center rounded-3xl border border-white/15 bg-white/10 font-heading text-3xl font-black text-[#00CBA7] backdrop-blur-sm">
                        {employee.initials}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/85 via-[#0A192F]/15 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#0A192F]/75 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-md">
                    {employee.department}
                  </span>

                  <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-[#0A192F]/75 px-2.5 py-1 font-mono text-[10px] font-bold text-[#00CBA7] backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="heading-on-dark font-heading text-xl font-black text-white">
                      {employee.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#00CBA7]">
                      {employee.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between bg-white p-6">
                  <p className="text-xs leading-6 text-slate-600">{employee.focus}</p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-[10px] font-bold text-slate-400">
                    <span>{employee.location}</span>
                    <span className="text-[#2563E8]">ACTIVE</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-heading text-xl font-bold text-[#0A192F]">
              No matching employees found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search filter or selecting a different department.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedDepartment("All");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-[#0A192F] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#2563E8]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Scannable Name Directory Table */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-5 sm:px-8">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#2563E8]">
              Directory Index
            </p>
            <h3 className="mt-1 font-heading text-xl font-black text-[#0A192F]">
              Current Team Members at a Glance
            </h3>
          </div>

          <div className="divide-y divide-slate-100">
            {currentEmployees.map((employee, idx) => (
              <div
                key={employee.id}
                className="flex flex-col gap-3 px-6 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#0A192F] font-mono text-xs font-bold text-[#00CBA7]">
                    {employee.initials}
                  </span>
                  <div>
                    <p className="font-heading text-base font-bold text-[#0A192F]">
                      {employee.name}
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      {employee.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[10px] font-bold text-[#2563E8]">
                    {employee.department}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[10px] font-semibold text-slate-600">
                    {employee.location}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#2563E8] px-5 py-16 text-white sm:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100">
              Growing Together
            </p>
            <h2 className="heading-on-dark mt-2 font-heading text-3xl font-black sm:text-4xl">
              Want to see how our team works day-to-day?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Explore our engineering culture, Gurugram &amp; IIT Roorkee hubs, and open opportunities on the Life at RYM page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/life-at-rym"
              className="rounded-full bg-[#071224] px-6 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:bg-black"
            >
              Visit Life at RYM →
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3.5 text-xs font-extrabold text-[#0A192F] shadow-sm transition hover:bg-slate-100"
            >
              Careers &amp; Enquiries
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
