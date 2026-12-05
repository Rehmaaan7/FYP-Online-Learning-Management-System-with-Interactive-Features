// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { useGetCoursesQuery } from "@/features/api/courseApi";
// import React from "react";

// const Courses = ({course}) => {
  
  
//   return (
//     <Card className="overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800">
      
//       {/* Image */}
//       <div className="relative">
//         <img
//           src={course?.thumbnail || "https://images.pexels.com/photos/7715724/pexels-photo-7715724.jpeg"}
//           // 
//           alt="course"
//           className="w-full h-40 object-cover"
//         />

//         {/* Badge on image */}
//         <Badge className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow">
//           {course?.level}
//         </Badge>
//       </div>

//       {/* Content */}
//       <CardContent className="p-4 space-y-4">
        
//         {/* Title */}
//         <h1 className="font-semibold text-lg text-gray-900 dark:text-white line-clamp-2">
//         {course?.title}
//         </h1>

//         {/* Instructor */}
//         <div className="flex items-center gap-3">
//           <Avatar className="h-8 w-8">
//             <AvatarImage
//               src={course.creator?.photoUrl ||  "https://github.com/shadcn.png"}
             
//               alt="instructor"
//             />
//             <AvatarFallback>CN</AvatarFallback>
//           </Avatar>
//           <p className="text-sm text-gray-600 dark:text-gray-300">
//             {course?.creator?.name}
//           </p>
//         </div>

//         {/* Price + CTA */}
//         <div className="flex items-center justify-between pt-2">
//           <span className="text-blue-600 font-bold text-lg">
//             Rs {course?.price}
//           </span>

//           <button className="text-sm px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition">
//             Enroll
//           </button>
//         </div>

//       </CardContent>
//     </Card>
//   );
// };

// export default Courses;









import React from "react";
import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const FALLBACK_THUMBNAIL =
  "https://images.pexels.com/photos/7715724/pexels-photo-7715724.jpeg";
const FALLBACK_AVATAR = "https://github.com/shadcn.png";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

const formatPrice = (price) => {
  const value = Number(price);
  return value > 0 ? `Rs ${value.toLocaleString()}` : "Free";
};

// NOTE: this card is wrapped in a <Link> by the parent, so it must not
// contain a <button> or another link (that is invalid HTML). The
// "Enroll" pill is a styled <span> instead.
const Courses = ({ course }) => {
  const creator = course?.creator;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-yellow-200/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none dark:border-zinc-700 dark:bg-zinc-900">
      {/* Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-green-50 dark:bg-zinc-800">
        <img
          src={course?.thumbnail || FALLBACK_THUMBNAIL}
          alt={course?.title ? `${course.title} thumbnail` : "Course thumbnail"}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />

        {course?.level && (
          <Badge className="absolute right-3 top-3 rounded-full border-0 bg-yellow-300 px-2.5 py-1 text-xs font-semibold capitalize text-green-900 shadow hover:bg-yellow-300">
            {course?.level}
          </Badge>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex flex-1 flex-col gap-4 p-4">
        <h2 className="line-clamp-2 min-h-[3.5rem] text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
          {course?.title}
        </h2>

        {/* Instructor */}
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={creator?.photoUrl || FALLBACK_AVATAR}
              
              alt={creator?.name || "Instructor"}
              className="object-cover"
            />
            {console.log("creator photo url = " ,creator?.photoUrl)}
            <AvatarFallback className="bg-green-100 text-xs font-semibold text-green-800 dark:bg-zinc-700 dark:text-green-300">
              {getInitials(creator?.name)}
            </AvatarFallback>
          </Avatar>
          <p className="truncate text-sm text-zinc-600 dark:text-zinc-300">
            {creator?.name || "Instructor"}
          </p>
        </div>

        {/* Price + CTA */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-yellow-200/50 pt-4 dark:border-zinc-700">
          <span className="text-lg font-bold text-green-700 dark:text-green-400">
            {formatPrice(course?.price)}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-4 py-1.5 text-sm font-medium text-green-700 transition-colors group-hover:bg-green-600 group-hover:text-white dark:bg-zinc-800 dark:text-green-400 dark:group-hover:bg-green-600 dark:group-hover:text-white">
            Enroll
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default Courses;
