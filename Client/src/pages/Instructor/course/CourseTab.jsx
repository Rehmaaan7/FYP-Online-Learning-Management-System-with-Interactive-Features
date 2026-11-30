// import React from 'react'
// import { NavLink } from 'react-router-dom'
// import CourseEdit from './CourseEdit'

// const CourseTab = () => {
//   return (
//     <div className='mt-20'>
//      <div className='flex justify-between'>
//         <h1 className='font-bold'>edit your course contents</h1>
//         <NavLink className={"hover:text-blue-600 underline"} to={"lectures"}> go to lectures</NavLink>
//         <NavLink className={"hover:text-blue-600 underline"} to={"assignments"}> go to assignments</NavLink>
//         <NavLink className={"hover:text-blue-600 underline"} to={"quizzes"}> go to quizzes</NavLink>
//         <NavLink className={"hover:text-blue-600 underline"} to={"forum"}> go to forum</NavLink>
//         <NavLink className={"hover:text-blue-600 underline"} to={"announcements"}> go to announcements</NavLink>
        
//      </div>
//      <div>
//         <CourseEdit />
//      </div>
//     </div>
//   )
// }

// export default CourseTab












import React from "react";
import { NavLink } from "react-router-dom";
import CourseEdit from "./CourseEdit";

const COURSE_TABS = [
  { label: "go to lectures", to: "lectures" },
  { label: "go to assignments", to: "assignments" },
  { label: "go to quizzes", to: "quizzes" },
  { label: "go to forum", to: "forum" },
  { label: "go to announcements", to: "announcements" },
];

const tabLinkClass = ({ isActive }) =>
  `inline-flex items-center justify-center rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? "border-green-600 bg-green-600 text-white shadow-sm"
      : "border-yellow-200/80 bg-white text-green-800 hover:bg-green-50"
  }`;

const CourseTab = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between md:px-6">
          <h1 className="text-lg font-bold tracking-tight text-zinc-900">
            edit your course contents
          </h1>

          <nav
            aria-label="Course content sections"
            className="flex flex-wrap items-center gap-2"
          >
            {COURSE_TABS.map(({ label, to }) => (
              <NavLink key={to} to={to} className={tabLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div>
          <CourseEdit />
        </div>
      </div>
    </div>
  );
};

export default CourseTab;