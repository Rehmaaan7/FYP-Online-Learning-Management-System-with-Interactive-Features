// import { Edit } from 'lucide-react'
// import React from 'react'
// import { NavLink } from 'react-router-dom'

// const Lectures = ({lecture, index }) => {
//   return (
//     <div className='flex justify-between bg-gray-100'>
//      <h1> lecture - {index+1} {lecture.title} </h1>
//      <NavLink to={lecture._id}>
//       <Edit 
     
//      />
//      </NavLink>
     
//     </div>
//   )
// }

// export default Lectures











import { Edit } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const Lectures = ({ lecture, index }) => {
  const title = lecture?.lectureTitle || lecture?.title || "";

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-yellow-200/70 bg-green-50/40 px-4 py-3 transition-colors hover:bg-green-50/80">
      <h1 className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-900">
        <span className="font-semibold text-green-800">
          lecture - {index + 1}
        </span>{" "}
        {title}
      </h1>

      <NavLink
        to={lecture._id}
        aria-label={`Edit lecture ${index + 1}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-green-700 transition-colors hover:bg-green-100 hover:text-green-900"
      >
        <Edit className="h-4 w-4" />
      </NavLink>
    </div>
  );
};

export default Lectures;