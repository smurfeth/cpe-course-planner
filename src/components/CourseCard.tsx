"use client";

import { useState, useSyncExternalStore } from "react";
import {
  MAX_UNITS,
  subscribe,
  toggleCourse,
  clearAllCourses,
  getEnrolledSnapshot,
  setSearchQuery,
  getSearchQuery,
  setSortBy,
  getSortBy,
  getLoadSummary,
} from "../lib/planner";

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  units: number;
}

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
}

const EMPTY_SET = new Set<string>();

export function LoadTracker({ courses }: { courses: CourseItem[] }) {
  useSyncExternalStore(subscribe, getEnrolledSnapshot, () => EMPTY_SET);
  const { totalUnits, count, status } = getLoadSummary(courses);
  const percentage = Math.min(100, Math.round((totalUnits / MAX_UNITS) * 100));

  return (
    <div className="w-full rounded-2xl border border-[#82C0CC]/60 bg-white/85 p-4 shadow-sm backdrop-blur-sm sm:w-auto sm:min-w-[300px]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16697A]/75">
            Active Load Status
          </p>
          <p className="text-lg font-extrabold text-[#16697A]">
            {totalUnits} <span className="text-sm font-medium text-[#16697A]/70">/ {MAX_UNITS} Units</span>
          </p>
        </div>
        <span className="rounded-full bg-[#16697A] px-3 py-1 text-xs font-semibold text-[#EDE7E3]">
          {status}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE7E3]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#489FB5] to-[#16697A] transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-[#16697A]/80">
        <span>{count} of {courses.length} courses enrolled</span>
        {count > 0 && (
          <button
            type="button"
            onClick={clearAllCourses}
            className="font-semibold text-[#489FB5] underline hover:text-[#16697A]"
          >
            Reset All
          </button>
        )}
      </div>
    </div>
  );
}

export function CourseBoard({ courses }: { courses: CourseItem[] }) {
  const query = useSyncExternalStore(subscribe, getSearchQuery, () => "");
  const sortBy = useSyncExternalStore(subscribe, getSortBy, () => "default");

  const filtered = courses
    .filter((c) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "units-desc") return b.units - a.units;
      if (sortBy === "units-asc") return a.units - b.units;
      if (sortBy === "code") return a.code.localeCompare(b.code);
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Search & Sort Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#82C0CC]/50 bg-white/80 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by course code or title (e.g. CPE363, Software)..."
            aria-label="Search courses"
            className="w-full rounded-xl border border-[#82C0CC] bg-[#EDE7E3]/40 px-4 py-2.5 text-sm text-[#16697A] placeholder-[#16697A]/50 focus:border-[#16697A] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#489FB5] hover:text-[#16697A]"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-semibold text-[#16697A]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-[#82C0CC] bg-[#EDE7E3]/50 px-3 py-2.5 text-sm font-medium text-[#16697A] focus:border-[#16697A] focus:outline-none"
          >
            <option value="default">Curriculum Order</option>
            <option value="units-desc">Units: High to Low</option>
            <option value="units-asc">Units: Low to High</option>
            <option value="code">Course Code (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#489FB5] bg-white/60 p-10 text-center">
          <p className="text-base font-semibold text-[#16697A]">
            No courses match &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#16697A]/70">
            Try searching for CPEPE361, CPE363, ES085, or CPE463.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((course) => (
            <CourseCard
              key={course.id}
              code={course.code}
              title={course.title}
              units={course.units}
            />
          ))}
        </section>
      )}
    </div>
  );
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Keep local state synced if "Reset All" is clicked in LoadTracker
  const enrolledSet = useSyncExternalStore(subscribe, getEnrolledSnapshot, () => EMPTY_SET);
  const active = isEnrolled && enrolledSet.has(code);

  function handleClick() {
    const nextState = !active;
    setIsEnrolled(nextState);
    toggleCourse(code, nextState);
  }

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border-2 p-5 transition-all duration-200 ${
        active
          ? "border-[#16697A] bg-[#82C0CC]/25 shadow-md -translate-y-0.5"
          : "border-[#82C0CC]/50 bg-white/90 shadow-sm hover:border-[#489FB5] hover:shadow-md"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-lg bg-[#16697A]/10 px-2.5 py-1 font-mono text-xs font-bold tracking-wide text-[#16697A]">
            {code}
          </span>
          <span className="rounded-full bg-[#489FB5]/20 px-2.5 py-0.5 text-xs font-bold text-[#16697A]">
            {units} {units === 1 ? "Unit" : "Units"}
          </span>
        </div>

        <h2 className="mt-4 text-lg font-bold leading-snug text-[#16697A]">
          {title}
        </h2>

        <p className="mt-1.5 text-xs font-medium text-[#16697A]/70">
          {active ? "Added to your semester schedule" : "Available for 1st Sem enrollment"}
        </p>
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        className={`mt-6 min-h-11 w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
          active
            ? "bg-[#489FB5] text-white hover:bg-[#16697A]"
            : "bg-[#16697A] text-[#EDE7E3] hover:bg-[#489FB5] hover:text-white"
        }`}
      >
        {active ? "Enrolled (Click to Drop)" : "Enroll Now"}
      </button>
    </article>
  );
}