
// import { Badge } from '@/components/ui/badge'
// import React from 'react'
// import { Link } from 'react-router-dom'

// const SearchResult = ({course}) => {
    
//   return (
//     <div className="w-full">
//   <Link
//     to={`/courseinfo/${course._id}`}
//     className="block w-full"
//   >
//     <div className="flex flex-col md:flex-row gap-4 border-b border-gray-300 dark:border-zinc-700 py-4 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all rounded-lg">
//       <img
//         src={course?.thumbnail}
//         alt=""
//         className="h-40 sm:h-36 md:h-32 w-full md:w-56 object-cover rounded"
//       />

//       <div className="flex flex-col gap-2 md:ml-4 lg:ml-8 flex-1">
//         <h1 className="font-semibold text-base sm:text-lg">
//           {course?.title}
//         </h1>

//         <p className="text-sm text-gray-600 dark:text-gray-400">
//           {course?.subTitle}
//         </p>

//         <p className="text-sm">
//           Instructor: {course?.creator?.name}
//           {console.log(course?.creator?.name)}

//         </p>

//         <Badge className="w-fit mt-1">
//           {course?.level}
//         </Badge>
//       </div>
//     </div>
//   </Link>
// </div>
//   //  <div>
    
//   //     <Link to={`/courseinfo/${course._id}`}
//   //     className='flex flex-col md:flex-row gap-4 w-full md:w-auto'>
//   //        <div className='flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-300 py-4'>
//   //       <img src={course?.thumbnail} alt="" className='h-32 w-full md:w-56 object-cover rounded'/>

     
//   //     <div className='flex flex-col gap-2 ml-10'>
//   //       <h1>{course?.title}</h1>
//   //       <p>{course?.subTitle} </p>
//   //       <p>instructor: {course?.creator?.name} </p>
//   //       <Badge className='w-fit mt-2 md:mt-0' > {course?.level}</Badge>



//   //     </div>
       
//   //   </div>
//   //    </Link>
   
//   //  </div>
//   )
// }

// export default SearchResult

















import { Badge } from "@/components/ui/badge";
import React from "react";
import { Link } from "react-router-dom";

const SearchResult = ({ course }) => {
  const instructorName =
    typeof course?.creator === "object"
      ? course?.creator?.name || "Instructor"
      : "Instructor";

  return (
    <div className="w-full">
      <Link
        to={`/courseinfo/${course._id}`}
        className="group block w-full rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm transition-all hover:border-green-400 hover:bg-green-50/40 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600 dark:hover:bg-zinc-800/70"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
          {course?.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course?.title || "Course thumbnail"}
              className="h-44 w-full shrink-0 rounded-xl border border-yellow-200/60 object-cover dark:border-zinc-700 sm:h-40 md:h-32 md:w-56"
            />
          ) : (
            <div className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl border border-yellow-200/60 bg-green-50/60 text-xs font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 sm:h-40 md:h-32 md:w-56">
              No Thumbnail
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h2 className="truncate text-base font-bold text-zinc-900 transition-colors group-hover:text-green-700 dark:text-zinc-100 dark:group-hover:text-green-400 sm:text-lg">
              {course?.title}
            </h2>

            {course?.subTitle && (
              <p className="line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                {course.subTitle}
              </p>
            )}

            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              <span className="font-medium text-zinc-500 dark:text-zinc-400">
                Instructor:
              </span>{" "}
              <span className="font-semibold text-green-800 dark:text-green-400">
                {instructorName}
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {course?.level && (
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-950">
                  {course.level}
                </Badge>
              )}
              {course?.category && (
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-950/70 dark:text-yellow-300 dark:hover:bg-yellow-950/70">
                  {course.category}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between border-t border-yellow-200/60 pt-3 dark:border-zinc-800 md:flex-col md:items-end md:justify-center md:border-t-0 md:pt-0">
            <span className="text-base font-bold text-zinc-900 dark:text-zinc-100 sm:text-lg">
              {Number(course?.price) > 0 ? `Rs ${course.price}` : "Free"}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default SearchResult;
