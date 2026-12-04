"use client";

import Image from "next/image";
import { useState } from "react";
import ScrollReveal from "../components/ScrollReveal";
import { currentEmployees, employeeDepartments } from "../data/team";

function matchesDepartment(employee, department) {
  return department === "All" ||
    employee.department === department ||
    (department === "Leadership" && employee.isLeadership);
}

const departmentCounts = Object.fromEntries(
  employeeDepartments.map((department) => [
    department,
    currentEmployees.filter((employee) => matchesDepartment(employee, department)).length,
  ]),
);

export default function EmployeeDirectory() {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const query = searchQuery.trim().toLowerCase();
  const filteredEmployees = currentEmployees.filter((employee) => {
    const { name, role, department, location } = employee;
    const matchesQuery = [name, role, department, location].some(
      (field) => field?.toLowerCase().includes(query),
    );
    return matchesDepartment(employee, selectedDepartment) && matchesQuery;
  });

  const groups = new Map();
  for (const employee of filteredEmployees) {
    const group =
      selectedDepartment === "All"
        ? employee.isLeadership
          ? "Leadership"
          : employee.department
        : selectedDepartment;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(employee);
  }

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-[76rem]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <ScrollReveal>
            <h2 id="team-heading" className="font-heading text-4xl leading-tight font-bold sm:text-5xl">
              Current Employees
            </h2>
          </ScrollReveal>

          <div className="w-full sm:w-72">
            <label htmlFor="employee-search" className="sr-only">
              Search current employees
            </label>
            <input
              id="employee-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name, role, or location"
              className="input"
            />
          </div>
        </div>

        <div role="group" aria-label="Filter by department" className="mt-6 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
          {employeeDepartments.map((department) => {
            const active = selectedDepartment === department;
            return (
              <button
                key={department}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedDepartment(department)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-[#2563E8] hover:text-[#2563E8]"
                }`}
              >
                {department}
                <span className={`text-xs tabular-nums ${active ? "text-[#A9F3E5]" : "text-slate-500"}`}>
                  {departmentCounts[department] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <p role="status" className="sr-only">
          {filteredEmployees.length} of {currentEmployees.length} employees shown
        </p>
        {filteredEmployees.length > 0 ? (
          <div className="mt-8 space-y-10">
            {Array.from(groups, ([group, employees]) => (
              <div key={group}>
                <h3 className="border-b border-slate-200 pb-3 font-heading text-2xl font-semibold">{group}</h3>
                <ul className={`mt-4 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 ${group === "Leadership" ? "" : "grid-cols-2"}`}>
                  {employees.map((employee) => (
                    <li
                      key={employee.id}
                      className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="relative aspect-[4/5] shrink-0 overflow-hidden bg-slate-100">
                        {employee.image ? (
                          <Image
                            src={employee.image}
                            alt=""
                            fill
                            sizes={`(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 640px) 48vw, ${group === "Leadership" ? "calc(100vw - 40px)" : "calc(50vw - 26px)"}`}
                            className={`object-cover ${employee.imageClassName ?? "object-top"}`}
                          />
                        ) : (
                          <span aria-hidden="true" className="grid h-full place-items-center font-heading text-4xl font-black text-slate-600">
                            {employee.initials}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col border-t border-slate-100 p-3 sm:p-4">
                        <h4 className="font-heading text-lg leading-snug font-semibold sm:text-xl">
                          {employee.name ?? employee.role}
                        </h4>
                        {employee.name && (
                          <p className="mt-1 text-sm font-semibold text-[#1D4ED8]">{employee.role}</p>
                        )}
                        {employee.focus && (
                          <p className="mt-3 text-sm leading-6 text-slate-600">{employee.focus}</p>
                        )}
                        {employee.location && (
                          <p className="mt-3 text-sm text-slate-600">{employee.location}</p>
                        )}
                        {employee.linkedinUrl && (
                          <a
                            href={employee.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${employee.name}, ${employee.role} on LinkedIn (opens in a new tab)`}
                            className="mt-auto inline-flex min-h-11 self-start items-center rounded-sm pt-2 text-sm font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                          >
                            LinkedIn
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="font-heading text-xl font-bold text-[#0A192F]">No matching employees</p>
            <button
              type="button"
              onClick={() => {
                setSelectedDepartment("All");
                setSearchQuery("");
              }}
              className="mt-4 min-h-11 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
