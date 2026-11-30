// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const HeroSection = () => {
//   const navigate = useNavigate()
//   const [searchQuery, setSearchQuery] =useState("")

//   const searchHandler = (e)=>{
//     e.preventDefault()
//     if (searchQuery.trim() !== "") {
//       navigate(`/course/search?query=${searchQuery}`)
//     }
//     setSearchQuery("")
//   }
//   return (
//     <div className="mt-16 py-12 px-4 flex justify-center">
//       <div className="w-full max-w-4xl text-center space-y-6">
        
//         {/* Heading */}
//         <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
//           Explore Courses & Upgrade Your Skills
//         </h1>

//         {/* Description */}
//         <p className="text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
//           Learn in-demand skills, grow your knowledge, and connect with expert instructors.
//         </p>

        
//         <form onSubmit={searchHandler} className="flex items-center max-w-xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-sm overflow-hidden">
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e)=>setSearchQuery(e.target.value)}
//             placeholder="Search courses..."
//             className="flex-1 px-4 py-2 outline-none bg-transparent text-gray-800 dark:text-white"
//           />
//           <button type="submit" className="px-5 py-2 bg-blue-600 text-white hover:bg-blue-700 transition">
//             Search
//           </button>
//         </form>

        
//         <button onClick={()=>navigate(`/course/search?query=${""}`)} className="px-6 py-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition">
//           Explore Courses
//         </button>

//       </div>
//     </div>
//   );
// };

// export default HeroSection;




import { Search } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const searchHandler = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed !== "") {
      navigate(`/course/search?query=${encodeURIComponent(trimmed)}`);
    }
    setSearchQuery("");
  };

  return (
    <section className="mt-16 bg-gradient-to-br from-green-50/70 via-white to-yellow-50/50 px-4 py-14 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/30">
      <div className="mx-auto w-full max-w-4xl space-y-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-4xl">
          Explore Courses &amp; Upgrade Your Skills
        </h1>

        <p className="mx-auto max-w-xl text-base text-zinc-600 dark:text-zinc-400">
          Learn in-demand skills, grow your knowledge, and connect with expert
          instructors.
        </p>

        <form
          onSubmit={searchHandler}
          className="mx-auto flex max-w-xl items-center overflow-hidden rounded-full border border-yellow-200/80 bg-white shadow-sm focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-900 dark:focus-within:border-green-500"
        >
          <Search className="ml-4 h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="submit"
            className="shrink-0 bg-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
          >
            Search
          </button>
        </form>

        <div>
          <button
            type="button"
            onClick={() => navigate("/course/search?query=")}
            className="rounded-full border border-yellow-300 bg-yellow-50/80 px-6 py-2 text-sm font-semibold text-green-800 transition-colors hover:border-green-600 hover:bg-green-600 hover:text-white dark:border-green-800 dark:bg-green-950/60 dark:text-green-300 dark:hover:border-green-600 dark:hover:bg-green-600 dark:hover:text-white"
          >
            Explore Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;