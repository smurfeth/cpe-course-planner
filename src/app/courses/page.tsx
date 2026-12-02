// src/app/courses/page.tsx
// Server Component: no "use client" directive here.
import { CourseBoard, LoadTracker } from "../../components/CourseCard";

// CIT-U CPE 1st Sem Load Dataset
const courses = [
  { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
  { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
  { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
  { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#EDE7E3] text-[#16697A]">
      {/* Top Stormy Teal Hero Banner */}
      <div className="bg-gradient-to-r from-[#16697A] via-[#16697A] to-[#489FB5] text-[#EDE7E3] shadow-md">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#82C0CC]">
            CIT-U • Computer Engineering
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
            My CPE Course Load Planner
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#EDE7E3]/90">
            Select your 1st Semester subjects below to calculate your total unit load, filter by subject, and organize your schedule.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#16697A]">
              Available 1st Semester Courses
            </h2>
            <p className="text-sm text-[#16697A]/75">
              Tap any card button to enroll or drop a course from your load.
            </p>
          </div>
          <LoadTracker courses={courses} />
        </div>

        <CourseBoard courses={courses} />
      </main>
    </div>
  );
}