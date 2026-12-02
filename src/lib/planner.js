// src/lib/planner.js
export const MAX_UNITS = 12;

let enrolledCodes = new Set();
let searchQuery = "";
let sortBy = "default"; // "default" | "units-desc" | "units-asc" | "code"
const listeners = new Set();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function toggleCourse(code, isEnrolled) {
  const next = new Set(enrolledCodes);
  if (isEnrolled) {
    next.add(code);
  } else {
    next.delete(code);
  }
  enrolledCodes = next;
  emit();
}

export function clearAllCourses() {
  enrolledCodes = new Set();
  emit();
}

export function getEnrolledSnapshot() {
  return enrolledCodes;
}

export function setSearchQuery(q) {
  searchQuery = q;
  emit();
}

export function getSearchQuery() {
  return searchQuery;
}

export function setSortBy(mode) {
  sortBy = mode;
  emit();
}

export function getSortBy() {
  return sortBy;
}

export function getLoadSummary(courses) {
  let totalUnits = 0;
  let count = 0;
  for (const c of courses) {
    if (enrolledCodes.has(c.code)) {
      totalUnits += c.units;
      count += 1;
    }
  }

  let status = "No Courses Selected";
  if (totalUnits > 0 && totalUnits <= 5) status = "Light Load";
  else if (totalUnits >= 6 && totalUnits <= 9) status = "Balanced Load";
  else if (totalUnits >= 10) status = "Full Load";

  return { totalUnits, count, status };
}