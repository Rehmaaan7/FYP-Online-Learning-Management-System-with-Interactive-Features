// import { CalendarCheck, Sparkles } from 'lucide-react';
// import React from 'react'
// import { useNavigate } from "react-router-dom";

// function EmptyQuizzes() {
//   const navigate = useNavigate()
  
//   return (
//     // Fixed inset-0 locks this overlay over the entire viewport, perfectly centering it
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/60 p-6 backdrop-blur-sm dark:bg-slate-950/60">
      
//       {/* 1. Moving Mesh Gradients in Background (Amber/Orange Theme) */}
//       <div className="absolute top-1/2 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-amber-500/10 blur-[100px] [animation-duration:6s] dark:bg-amber-500/5" />
//       <div className="absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-orange-400/10 blur-[80px] mix-blend-multiply dark:bg-orange-500/5" />

//       {/* 2. Entrance Animation for the Glassmorphic Card */}
//       <div className="flex max-w-xl animate-in fade-in zoom-in-95 duration-700 flex-col items-center p-8 md:p-14 rounded-3xl border border-slate-200/50 bg-white/70 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:border-slate-800/50 dark:bg-slate-900/70">
        
//         {/* 3. Infinite Floating Icon Wrapper */}
//         <div className="relative mb-8 flex h-24 w-24 items-center justify-center animate-bounce [animation-duration:4s]">
//           {/* Subtle spinning aura */}
//           <div className="absolute inset-0 animate-spin [animation-duration:12s] rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 opacity-25 blur-md" />
          
//           {/* Main Icon Container */}
//           <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
//             <CalendarCheck className="h-9 w-9 text-amber-600 dark:text-amber-400 animate-pulse [animation-duration:3s]" />
//             <Sparkles className="absolute -top-1 -right-1 h-5 w-4 text-orange-400 animate-bounce [animation-duration:2s]" />
//           </div>
//         </div>

//         {/* 4. Beautiful Text Gradient */}
//         <h1 className="bg-gradient-to-b from-slate-950 via-slate-800 to-slate-500 bg-clip-text text-center text-4xl font-black tracking-tight text-transparent sm:text-5xl md:text-6xl dark:from-white dark:via-slate-200 dark:to-slate-500">
//           No quizzes <br /> available yet
//         </h1>

//         {/* 5. Smooth text description */}
//         <p className="mt-6 max-w-md text-base leading-relaxed text-slate-500/90 md:text-lg dark:text-slate-400/90">
//           There are no active tests or evaluations scheduled right now. Relax, review your notes, and check back when a module wraps up!
//         </p>

//         {/* 6. High-end Action Button */}
//         <div className="mt-10">
//           <button
//             onClick={() => navigate(-1)}
//             className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-slate-950 px-8 py-4 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:bg-slate-900 hover:scale-105 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
//           >
//             Return
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default EmptyQuizzes;




























import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

function EmptyQuizzes() {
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
          cx="62"
          cy="82"
          rx="36"
          ry="4.5"
          className="fill-green-600/10 dark:fill-green-400/10"
        />

        {/* Quiz Card Base */}
        <rect
          x="32"
          y="24"
          width="48"
          height="46"
          rx="7"
          className="fill-green-600 stroke-green-700 dark:fill-green-500 dark:stroke-green-400"
          strokeWidth="2"
        />

        {/* Option Rows */}
        <circle
          cx="43"
          cy="38"
          r="3.5"
          className="fill-yellow-400"
        />
        <line
          x1="52"
          y1="38"
          x2="70"
          y2="38"
          className="stroke-white dark:stroke-zinc-950"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle
          cx="43"
          cy="48"
          r="3.5"
          className="fill-white/80 dark:fill-zinc-950/70"
        />
        <line
          x1="52"
          y1="48"
          x2="66"
          y2="48"
          className="stroke-white/80 dark:stroke-zinc-950/70"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <circle
          cx="43"
          cy="58"
          r="3.5"
          className="fill-white/80 dark:fill-zinc-950/70"
        />
        <line
          x1="52"
          y1="58"
          x2="62"
          y2="58"
          className="stroke-white/80 dark:stroke-zinc-950/70"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Yellow Score / Badge */}
        <circle
          cx="88"
          cy="32"
          r="10"
          className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
          strokeWidth="2"
        />
        <path
          d="M84.5 32L87 34.5L91.5 30"
          className="stroke-zinc-900"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle Wave Arcs */}
        <path
          d="M95 50C98 52 99.5 54.5 99.5 57C99.5 59.5 98 62 95 64"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
        No quizzes available yet
      </h2>

      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
        There are no active quizzes or evaluations scheduled right now. Review
        your course notes and check back when new assessments open.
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

export default EmptyQuizzes;