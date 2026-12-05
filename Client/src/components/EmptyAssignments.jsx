
// import { FileSpreadsheet, Sparkles } from 'lucide-react';
// import React from 'react'
// import { useNavigate } from "react-router-dom";

// function EmptyAssignments() {
//     const navigate = useNavigate()
//   return(
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/60 p-6 backdrop-blur-sm dark:bg-slate-950/60">
    
//     {/* 1. Moving Mesh Gradients in Background */}
//     <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-emerald-500/10 blur-[100px] [animation-duration:6s] dark:bg-emerald-500/5" />
//     <div className="absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-teal-400/10 blur-[80px] mix-blend-multiply dark:bg-teal-500/5" />

//     {/* 2. Entrance Animation for the Glassmorphic Card */}
//     <div className="flex max-w-xl animate-in fade-in zoom-in-95 duration-700 flex-col items-center p-8 md:p-14 rounded-3xl border border-slate-200/50 bg-white/70 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:border-slate-800/50 dark:bg-slate-900/70">
      
//       {/* 3. Infinite Floating Icon Wrapper */}
//       <div className="relative mb-8 flex h-24 w-24 items-center justify-center animate-bounce [animation-duration:4s]">
//         {/* Subtle spinning aura (using emerald/teal accents for assignments) */}
//         <div className="absolute inset-0 animate-spin [animation-duration:12s] rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 opacity-25 blur-md" />
        
//         {/* Main Icon Container */}
//         <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
//           <FileSpreadsheet className="h-9 w-9 text-emerald-600 dark:text-emerald-400 animate-pulse [animation-duration:3s]" />
//           <Sparkles className="absolute -top-1 -right-1 h-5 w-4 text-amber-400 animate-bounce [animation-duration:2s]" />
//         </div>
//       </div>

//       {/* 4. Beautiful Text Gradient with Slide-Up Entrance Effect */}
//       <h1 className="bg-gradient-to-b from-slate-950 via-slate-800 to-slate-500 bg-clip-text text-center text-4xl font-black tracking-tight text-transparent sm:text-5xl md:text-6xl dark:from-white dark:via-slate-200 dark:to-slate-500">
//         No assignments <br /> posted yet
//       </h1>

//       {/* 5. Smooth text description */}
//       <p className="mt-6 max-w-md text-base leading-relaxed text-slate-500/90 md:text-lg dark:text-slate-400/90">
//         You are completely caught up! Once your instructor publishes assignments or instructions about assignments, they will appear right here.
//       </p>

//       {/* 6. High-end Action Button with scale-on-click */}
//       <div className="mt-10">
//         <button
//         onClick={(()=>navigate(-1))}
//          className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:bg-slate-900 hover:scale-105 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100">
//           Return 
//         </button>
//       </div>

//     </div>
//   </div>
// )
// }
// export default EmptyAssignments





















import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

function EmptyAssignments() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex min-h-[340px] w-full max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:py-16">
      <svg
        viewBox="0 0 128 92"
        fill="none"
        className="mb-6 h-20 w-28 transition-transform duration-300 ease-out hover:-translate-y-0.5 sm:h-24 sm:w-32"
        aria-hidden="true"
      >
        {/* Ground Shadow */}
        <ellipse
          cx="64"
          cy="82"
          rx="36"
          ry="4.5"
          className="fill-green-600/10 dark:fill-green-400/10"
        />

        {/* Back Document Sheet */}
        <rect
          x="44"
          y="18"
          width="42"
          height="52"
          rx="7"
          className="fill-yellow-100 stroke-yellow-400 dark:fill-yellow-950/70 dark:stroke-yellow-500/50"
          strokeWidth="2"
        />

        {/* Main Document Sheet */}
        <rect
          x="34"
          y="24"
          width="44"
          height="52"
          rx="7"
          className="fill-white stroke-green-600 dark:fill-zinc-900 dark:stroke-green-400"
          strokeWidth="2"
        />

        {/* Checklist Lines */}
        <line
          x1="44"
          y1="38"
          x2="68"
          y2="38"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="44"
          y1="48"
          x2="64"
          y2="48"
          className="stroke-zinc-400 dark:stroke-zinc-500"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="44"
          y1="58"
          x2="58"
          y2="58"
          className="stroke-zinc-400 dark:stroke-zinc-500"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Yellow Accent Badge */}
        <circle
          cx="86"
          cy="30"
          r="9"
          className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
          strokeWidth="2"
        />
        <path
          d="M83 30L85.2 32.2L89.2 28.2"
          className="stroke-zinc-900"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
        No assignments yet
      </h2>

      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
        You&apos;re all caught up for now. Once your instructor publishes new
        assignments or instructions, they will appear right here.
      </p>

      <Button
        type="button"
        onClick={() => navigate(-1)}
        className="mt-7 rounded-xl bg-green-600 px-6 font-semibold text-white shadow-sm transition-colors hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Course
      </Button>
    </div>
  );
}

export default EmptyAssignments;