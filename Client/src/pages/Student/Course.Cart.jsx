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







import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useGetCoursesQuery } from "@/features/api/courseApi";
import Courses from "./Courses";

// Placeholder that mirrors the real course card so the layout doesn't jump
const CourseSkeleton = () => (
  <div className="overflow-hidden rounded-2xl border border-yellow-200/60 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
    <Skeleton className="aspect-video w-full rounded-none" />
    <div className="space-y-4 p-4">
      <div className="space-y-2">
        <Skeleton className="h-4 w-[85%]" />
        <Skeleton className="h-4 w-[60%]" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-4 w-[40%]" />
      </div>
      <div className="flex items-center justify-between border-t border-yellow-200/50 pt-4 dark:border-zinc-700">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-8 w-24 rounded-full" />
      </div>
    </div>
  </div>
);

const CourseCart = () => {
  const { data, isLoading, isError, error, refetch } = useGetCoursesQuery();
  const courses = data?.courses ?? [];

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 md:px-8">
      {/* Heading */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
            Courses
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Pick a course and start learning today.
          </p>
        </div>

        {!isLoading && !isError && courses.length > 0 && (
          <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700 dark:bg-zinc-800 dark:text-green-400">
            {courses.length} {courses.length === 1 ? "course" : "courses"}
          </span>
        )}
      </div>

      {/* Error */}
      {isError && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-200 bg-red-50/60 px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="font-semibold text-red-600">Could not load courses</p>
          <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
            {error?.data?.message || "Check your connection and try again."}
          </p>
          <Button variant="outline" onClick={refetch} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Try again
          </Button>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !isError && courses.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-yellow-300 px-6 py-16 text-center dark:border-zinc-700">
          <span className="rounded-xl bg-gradient-to-br from-yellow-200/60 to-green-200/60 p-3 dark:from-yellow-300/20 dark:to-green-400/20">
            <BookOpen className="h-6 w-6 text-green-700 dark:text-green-400" />
          </span>
          <p className="font-semibold text-zinc-900 dark:text-white">
            No courses yet
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            New courses will appear here as soon as they are published.
          </p>
        </div>
      )}

      {/* Grid */}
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
                  className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/60 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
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
