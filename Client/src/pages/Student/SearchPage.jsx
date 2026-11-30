// import React, { useState } from 'react'
// import FilterCourses from './FilterCourses'
// import SearchResult from './SearchResult'
// import { useGetSearchedCoursesQuery } from '@/features/api/courseApi'
// import { useSearchParams } from 'react-router-dom'

// const SearchPage = () => {
//     const [searchParams] = useSearchParams()
   
//     const [selectedCategories,setSelectedCategories] = useState([])
//     const [sort, setSort] = useState("")
//      const query = searchParams.get("query")
//      const {data, isLoading, isSuccess} = useGetSearchedCoursesQuery({
//         searchQeury:query,
//         categories:selectedCategories,
//         sort
//     })
    
    

//     const FilterCoursesHandler = (checkedCategories, priceToSort)=>{
//         setSelectedCategories(checkedCategories)
//         setSort(priceToSort)
//     }


    
   
//     const Empty = !isLoading && data?.courses?.length === 0
//   return (
//   <div className="mt-20 px-4 sm:px-6 lg:px-10">
//     <div className="mb-6">
//       <p className="text-sm sm:text-base">
//         Search results for{" "}
//         <span className="font-bold text-blue-400 italic underline break-words">
//           {query}
//         </span>
//       </p>
//     </div>

//     <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
//       <FilterCourses FilterCoursesHandler={FilterCoursesHandler} />

//       <div className="flex-1 space-y-4">
//         {isLoading ? (
//           Array.from({ length: 3 }).map((_, index) => (
//             <CourseSkeleton key={index} />
//           ))
//         ) : Empty ? (
//           <CourseNotFound />
//         ) : (
//           data?.courses?.map((course) => (
//             <SearchResult
//               key={course._id}
//               course={course}
//             />
//           ))
//         )}
//       </div>
//     </div>
//   </div>
// );
// }

// export default SearchPage

// const CourseSkeleton = ()=>{
//    return(
//      <div>
//         <h1>
//             Loading...
//         </h1>
//     </div>
//    )
// }


// const CourseNotFound = () => {
//   return (
//     <div className="flex justify-center items-center py-20">
//       <h1 className="text-lg sm:text-xl font-semibold text-center">
//         Course not found
//       </h1>
//     </div>
//   );
// };














import React, { useState } from "react";
import FilterCourses from "./FilterCourses";
import SearchResult from "./SearchResult";
import { useGetSearchedCoursesQuery } from "@/features/api/courseApi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, SearchX } from "lucide-react";

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState("");

  const query = searchParams.get("query") || "";

const { data, isLoading, isError, refetch } =
  useGetSearchedCoursesQuery({
    searchQuery: query,
    categories: selectedCategories,
    sort,
  });

  const FilterCoursesHandler = (checkedCategories, priceToSort) => {
    setSelectedCategories(checkedCategories);
    setSort(priceToSort);
  };

  const resetAllHandler = () => {
    setSelectedCategories([]);
    setSort("");
    setSearchParams({});
  };

  const courses = Array.isArray(data?.courses) ? data.courses : [];
  const isEmpty = !isLoading && !isError && courses.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:px-6">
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

            <div className="min-w-0">
              <p className="text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
                {query.trim() ? (
                  <>
                    Search results for{" "}
                    <span className="font-bold italic text-green-700 underline break-words dark:text-green-400">
                      {query}
                    </span>
                  </>
                ) : (
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    All Courses
                  </span>
                )}
              </p>
              {!isLoading && !isError && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {courses.length}{" "}
                  {courses.length === 1 ? "course" : "courses"} found
                </p>
              )}
            </div>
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

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className="w-full shrink-0 lg:w-64 xl:w-72">
            <FilterCourses FilterCoursesHandler={FilterCoursesHandler} />
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <CourseSkeleton key={index} />
              ))
            ) : isError ? (
              <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <CardContent className="flex flex-col items-center justify-center space-y-3 py-14 text-center">
                  <p className="text-base font-semibold text-red-600 dark:text-red-400">
                    Failed to load courses.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={refetch}
                    className="border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
                  >
                    Try Again
                  </Button>
                </CardContent>
              </Card>
            ) : isEmpty ? (
              <CourseNotFound
                hasActiveFilters={
                  Boolean(query.trim()) ||
                  selectedCategories.length > 0 ||
                  Boolean(sort)
                }
                onReset={resetAllHandler}
              />
            ) : (
              courses.map((course) => (
                <SearchResult key={course._id} course={course} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;

const CourseSkeleton = () => {
  return (
    <Card className="overflow-hidden rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <CardContent className="flex animate-pulse flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div className="h-40 w-full shrink-0 rounded-xl bg-green-100/70 dark:bg-zinc-800 sm:h-32 sm:w-52" />

        <div className="flex-1 space-y-3">
          <div className="h-5 w-3/4 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-full rounded-md bg-zinc-100 dark:bg-zinc-800/80" />
          <div className="h-4 w-1/3 rounded-md bg-zinc-100 dark:bg-zinc-800/80" />
          <div className="flex items-center gap-2 pt-1">
            <div className="h-6 w-20 rounded-full bg-yellow-100/80 dark:bg-zinc-800" />
            <div className="h-6 w-16 rounded-full bg-green-100/80 dark:bg-zinc-800" />
          </div>
        </div>

        <div className="h-6 w-20 shrink-0 rounded-md bg-zinc-200 dark:bg-zinc-800 sm:self-start" />
      </CardContent>
    </Card>
  );
};

const CourseNotFound = ({ hasActiveFilters, onReset }) => {
  return (
    <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <CardContent className="flex flex-col items-center justify-center space-y-3 px-4 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100/80 text-green-800 dark:bg-zinc-800 dark:text-yellow-300">
          <SearchX className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 sm:text-xl">
          Course not found
        </h2>
        <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
          We couldn&apos;t find any courses matching your current search or
          filters.
        </p>
        {hasActiveFilters && (
          <Button
            type="button"
            onClick={onReset}
            className="mt-2 bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
          >
            Clear Filters &amp; Show All
          </Button>
        )}
      </CardContent>
    </Card>
  );
};