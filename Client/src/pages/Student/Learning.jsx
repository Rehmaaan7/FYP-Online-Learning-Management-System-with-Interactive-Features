// import { Skeleton } from "@/components/ui/skeleton";
// import React from "react";
// import Courses from "./Courses";

// const Learning = () => {
//   const isLoading = false;
//   const learningCourses = []; 

//   return (
//     <div className="py-20 px-6">
      
      
//       <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-green-700 via-amber-500 to-green-600 bg-clip-text text-transparent">
//         My Learning
//       </h1>

      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        
//         {isLoading ? (
//           Array.from({ length: 8 }).map((_, index) => (
//             <div
//               key={index}
//               className="p-4 rounded-2xl backdrop-blur-lg bg-white/60 dark:bg-gray-800/50 border border-white/30 shadow-lg space-y-4"
//             >
//               <Skeleton className="h-40 w-full rounded-xl" />
//               <Skeleton className="h-4 w-[80%]" />
//               <Skeleton className="h-4 w-[60%]" />
//               <Skeleton className="h-8 w-[40%] rounded-full" />
//             </div>
//           ))
//         ) : learningCourses.length === 0 ? (
          
         
//           <div className="col-span-full flex flex-col items-center justify-center py-20 rounded-2xl backdrop-blur-lg bg-white/60 dark:bg-gray-800/50 border border-white/30 shadow-lg">
//             <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
//               No courses yet
//             </h2>
//             <p className="text-sm text-gray-500 mt-2">
//               You are not enrolled in any course
//             </p>
//           </div>

//         ) : (
          
          
//           learningCourses.map((_, index) => (
//             <div
//               key={index}
//               className="rounded-2xl backdrop-blur-lg bg-white/60 dark:bg-gray-800/50 border border-white/30 shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
//             >
//               <Courses />
//             </div>
//           ))

//         )}
//       </div>
//     </div>
//   );
// };

// export default Learning;























import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, BookOpen } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import Courses from "./Courses";

const Learning = () => {
  const navigate = useNavigate();

  // Replace with your RTK Query hook when wiring enrolled courses
  const isLoading = false;
  const learningCourses = [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="shrink-0 border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>

            <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
              <BookOpen
                size={28}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              My Learning
            </h1>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
          >
            Back
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <Card
                key={index}
                className="overflow-hidden rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <CardContent className="space-y-4 p-4">
                  <Skeleton className="h-40 w-full rounded-xl bg-green-100/70 dark:bg-zinc-800" />
                  <Skeleton className="h-4 w-[80%] bg-zinc-200 dark:bg-zinc-800" />
                  <Skeleton className="h-4 w-[60%] bg-zinc-100 dark:bg-zinc-800/80" />
                  <Skeleton className="h-8 w-[40%] rounded-full bg-yellow-100/80 dark:bg-zinc-800" />
                </CardContent>
              </Card>
            ))
          ) : learningCourses.length === 0 ? (
            <Card className="col-span-full rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="flex flex-col items-center justify-center space-y-3 px-4 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100/80 text-green-800 dark:bg-zinc-800 dark:text-yellow-300">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 sm:text-xl">
                  No courses yet
                </h2>
                <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
                  You are not enrolled in any course yet. Explore available
                  courses to start learning.
                </p>
                <Button
                  type="button"
                  onClick={() => navigate("/course/search?query=")}
                  className="mt-2 bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
                >
                  Explore Courses
                </Button>
              </CardContent>
            </Card>
          ) : (
            learningCourses.map((course, index) => (
              <div
                key={course?._id || index}
                className="rounded-2xl border border-yellow-200/70 bg-white shadow-sm transition-all duration-200 hover:border-green-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
              >
                <Courses course={course} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Learning;