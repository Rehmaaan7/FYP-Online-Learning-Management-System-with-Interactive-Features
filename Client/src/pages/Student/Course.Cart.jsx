// import React from "react";
// import Courses from "./Courses";
// import { Skeleton } from "@/components/ui/skeleton";
// import { useGetCoursesQuery } from "@/features/api/courseApi";
// import { Link, NavLink, useParams } from "react-router-dom";

// const CourseCart = () => {
//   const { data, isLoading, error } = useGetCoursesQuery();
//   if (isLoading) {
//   }


//   console.log("courses = ", data?.courses)

//   return (
//     <div className="px-4 md:px-8 py-10">
//       {/* Heading */}
//       <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
//         Courses
//       </h1>

//       {/* Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//         {isLoading
//           ? Array.from({ length: 8 }).map((_, index) => (
//               <div
//                 key={index}
//                 className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm space-y-4"
//               >
//                 {/* Image Skeleton */}
//                 <Skeleton className="h-40 w-full rounded-lg" />

//                 {/* Title */}
//                 <Skeleton className="h-4 w-[80%]" />

//                 {/* Subtitle */}
//                 <Skeleton className="h-4 w-[60%]" />

//                 {/* Button */}
//                 <Skeleton className="h-8 w-[40%] rounded-full" />
//               </div>
//             ))
//           : data?.courses?.map((course) => (
//               <Link to={`/courseinfo/${course._id}`} key={course._id}>
//                 <Courses course={course} />
//               </Link>
//             ))}
//       </div>
//     </div>
//   );
// };

// export default CourseCart;







// import React from "react";
// import { Link } from "react-router-dom";
// import { BookOpen, RefreshCw } from "lucide-react";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Button } from "@/components/ui/button";
// import { useGetCoursesQuery } from "@/features/api/courseApi";
// import Courses from "./Courses";

// // Placeholder that mirrors the real course card so the layout doesn't jump
// const CourseSkeleton = () => (
//   <div className="overflow-hidden rounded-2xl border border-yellow-200/60 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
//     <Skeleton className="aspect-video w-full rounded-none" />
//     <div className="space-y-4 p-4">
//       <div className="space-y-2">
//         <Skeleton className="h-4 w-[85%]" />
//         <Skeleton className="h-4 w-[60%]" />
//       </div>
//       <div className="flex items-center gap-3">
//         <Skeleton className="h-8 w-8 rounded-full" />
//         <Skeleton className="h-4 w-[40%]" />
//       </div>
//       <div className="flex items-center justify-between border-t border-yellow-200/50 pt-4 dark:border-zinc-700">
//         <Skeleton className="h-5 w-16" />
//         <Skeleton className="h-8 w-24 rounded-full" />
//       </div>
//     </div>
//   </div>
// );

// const CourseCart = () => {
//   const { data, isLoading, isError, error, refetch } = useGetCoursesQuery();
//   const courses = data?.courses ?? [];

//   return (
//     <section className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
//       {/* Heading */}
//       <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
//         <div>
//           <h1 className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
//             Courses
//           </h1>
//           <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
//             Pick a course and start learning today.
//           </p>
//         </div>

//         {!isLoading && !isError && courses.length > 0 && (
//           <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700 dark:bg-zinc-800 dark:text-green-400">
//             {courses.length} {courses.length === 1 ? "course" : "courses"}
//           </span>
//         )}
//       </div>

//       {/* Error */}
//       {isError && (
//         <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50/60 px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
//           <p className="font-semibold text-red-600">Could not load courses</p>
//           <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
//             {error?.data?.message || "Check your connection and try again."}
//           </p>
//           <Button variant="outline" onClick={refetch} className="gap-2">
//             <RefreshCw className="h-4 w-4" />
//             Try again
//           </Button>
//         </div>
//       )}

//       {/* Empty */}
//       {!isLoading && !isError && courses.length === 0 && (
//         <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-yellow-300 px-6 py-16 text-center dark:border-zinc-700">
//           <span className="rounded-xl bg-gradient-to-br from-yellow-200/60 to-green-200/60 p-3 dark:from-yellow-300/20 dark:to-green-400/20">
//             <BookOpen className="h-6 w-6 text-green-700 dark:text-green-400" />
//           </span>
//           <p className="font-semibold text-zinc-900 dark:text-white">
//             No courses yet
//           </p>
//           <p className="text-sm text-zinc-600 dark:text-zinc-400">
//             New courses will appear here as soon as they are published.
//           </p>
//         </div>
//       )}

//       {/* Grid */}
//       {!isError && (isLoading || courses.length > 0) && (
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//           {isLoading
//             ? Array.from({ length: 8 }).map((_, index) => (
//                 <CourseSkeleton key={index} />
//               ))
//             : courses.map((course) => (
//                 <Link
//                   key={course._id}
//                   to={`/courseinfo/${course._id}`}
//                   className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
//                 >
//                   <Courses course={course} />
//                 </Link>
//               ))}
//         </div>
//       )}
//     </section>
//   );
// };

// export default CourseCart;





















import React from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useGetCoursesQuery } from "@/features/api/courseApi";
import Courses from "./Courses";

const CourseSkeleton = () => (
  <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70 dark:bg-zinc-900 dark:ring-zinc-800">
    <Skeleton className="aspect-video w-full rounded-none bg-zinc-200/80 dark:bg-zinc-800" />
    <div className="space-y-4 p-5">
      <div className="space-y-2">
        <Skeleton className="h-4 w-[85%] bg-zinc-200/80 dark:bg-zinc-800" />
        <Skeleton className="h-4 w-[60%] bg-zinc-200/80 dark:bg-zinc-800" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-8 rounded-full bg-zinc-200/80 dark:bg-zinc-800" />
        <Skeleton className="h-4 w-[42%] bg-zinc-200/80 dark:bg-zinc-800" />
      </div>
      <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
        <Skeleton className="h-5 w-16 bg-zinc-200/80 dark:bg-zinc-800" />
        <Skeleton className="h-8 w-24 rounded-xl bg-zinc-200/80 dark:bg-zinc-800" />
      </div>
    </div>
  </div>
);

const CourseCart = () => {
  const { data, isLoading, isError, error, refetch } = useGetCoursesQuery();
  const courses = data?.courses ?? [];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 md:px-8 md:py-16">
      {/* Editorial Section Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200/70 pb-6 dark:border-zinc-800/80">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
            <span className="h-1.5 w-6 rounded-full bg-yellow-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Catalog
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Courses
          </h1>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Pick a course and start learning at your own pace.
          </p>
        </div>

        {!isLoading && !isError && courses.length > 0 && (
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
            {courses.length} {courses.length === 1 ? "course" : "courses"}
          </span>
        )}
      </div>

      {/* Borderless Error State */}
      {isError && (
        <div className="mx-auto flex min-h-[320px] w-full max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:py-16">
          <svg
            viewBox="0 0 128 92"
            fill="none"
            className="mb-6 h-20 w-28 transition-transform duration-300 ease-out hover:-translate-y-0.5 sm:h-24 sm:w-32"
            aria-hidden="true"
          >
            <ellipse
              cx="62"
              cy="82"
              rx="36"
              ry="4.5"
              className="fill-green-600/10 dark:fill-green-400/10"
            />
            <rect
              x="36"
              y="26"
              width="52"
              height="40"
              rx="8"
              className="fill-zinc-800 stroke-zinc-700 dark:fill-zinc-800 dark:stroke-zinc-600"
              strokeWidth="2"
            />
            <circle
              cx="62"
              cy="46"
              r="11"
              className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
              strokeWidth="2"
            />
            <path
              d="M62 41V47"
              className="stroke-zinc-900"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="62" cy="51.5" r="1.4" className="fill-zinc-900" />
            <path
              d="M95 36C98 38.5 99.5 41 99.5 44C99.5 47 98 49.5 95 52"
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
            Could not load courses
          </h2>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {error?.data?.message ||
              "Something interrupted the connection. Please try refreshing the catalog."}
          </p>
          <Button
            type="button"
            onClick={refetch}
            className="mt-7 rounded-xl bg-green-600 px-6 font-semibold text-white shadow-sm transition-colors hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      )}

      {/* Borderless Empty State */}
      {!isLoading && !isError && courses.length === 0 && (
        <div className="mx-auto flex min-h-[320px] w-full max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:py-16">
          <svg
            viewBox="0 0 128 92"
            fill="none"
            className="mb-6 h-20 w-28 transition-transform duration-300 ease-out hover:-translate-y-0.5 sm:h-24 sm:w-32"
            aria-hidden="true"
          >
            <ellipse
              cx="62"
              cy="82"
              rx="36"
              ry="4.5"
              className="fill-green-600/10 dark:fill-green-400/10"
            />
            <rect
              x="34"
              y="26"
              width="28"
              height="42"
              rx="5"
              className="fill-green-600 stroke-green-700 dark:fill-green-500 dark:stroke-green-400"
              strokeWidth="2"
            />
            <rect
              x="62"
              y="26"
              width="28"
              height="42"
              rx="5"
              className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
              strokeWidth="2"
            />
            <line
              x1="41"
              y1="38"
              x2="55"
              y2="38"
              className="stroke-white dark:stroke-zinc-950"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="41"
              y1="47"
              x2="52"
              y2="47"
              className="stroke-white/80 dark:stroke-zinc-950/70"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="69"
              y1="38"
              x2="83"
              y2="38"
              className="stroke-zinc-900"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="69"
              y1="47"
              x2="79"
              y2="47"
              className="stroke-zinc-800/70"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M96 36C99 38.5 100.5 41 100.5 44C100.5 47 99 49.5 96 52"
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
            No courses published yet
          </h2>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            New courses are being prepared. Check back soon to explore lessons
            and enroll.
          </p>
        </div>
      )}

      {/* Course Grid */}
      {!isError && (isLoading || courses.length > 0) && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <CourseSkeleton key={index} />
              ))
            : courses.map((course) => (
                <Link
                  key={course._id}
                  to={`/courseinfo/${course._id}`}
                  className="group block h-full rounded-2xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-green-400 dark:focus-visible:ring-offset-zinc-950"
                >
                  <Courses course={course} />
                </Link>
              ))}
        </div>
      )}
    </section>
  );
};

export default CourseCart;