// import { Megaphone, Bell, Sparkles } from 'lucide-react';
// import React from 'react'
// import { useNavigate } from "react-router-dom";

// function EmptyAnnouncements() {
//   const navigate = useNavigate()
  
//   return (
//     // Fixed viewport lock with a clean, milky-white pearl backdrop
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50 p-6 backdrop-blur-md">
      
//       {/* 1. Soft, Elegant Ambient Pastel Glows */}
//       <div className="absolute top-[30%] left-[35%] -z-10 h-[400px] w-[400px] rounded-full bg-blue-200/40 blur-[130px] animate-pulse [animation-duration:8s]" />
//       <div className="absolute top-[40%] left-[55%] -z-10 h-[350px] w-[350px] rounded-full bg-purple-200/30 blur-[110px] mix-blend-multiply animate-pulse [animation-duration:12s]" />
//       <div className="absolute top-[50%] left-[45%] -z-10 h-[250px] w-[450px] rounded-full bg-cyan-100/40 blur-[90px]" />

//       {/* 2. Frosted Milk-Glass Card Container */}
//       <div className="relative flex max-w-2xl w-full animate-in fade-in zoom-in-95 duration-1000 flex-col items-center px-8 py-16 md:p-20 rounded-3xl border border-white bg-white/70 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        
//         {/* Subtle top edge highlighting */}
//         <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-b from-cyan-200/20 to-transparent opacity-60" />

//         {/* 3. The Broadcast Animation Shell */}
//         <div className="relative mb-10 flex h-28 w-28 items-center justify-center">
//           {/* Pulsing Soundwave Rings */}
//           <div className="absolute inset-0 animate-ping rounded-full bg-cyan-500/10 [animation-duration:3s]" />
//           <div className="absolute -inset-4 animate-ping rounded-full bg-blue-500/5 [animation-duration:4s] [animation-delay:1s]" />
          
//           {/* Main Floating Icon Container */}
//           <div className="relative flex h-20 w-20 animate-bounce [animation-duration:5s] items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-xl shadow-cyan-500/5">
//             <Megaphone className="h-9 w-9 text-cyan-600 drop-shadow-[0_2px_10px_rgba(6,182,212,0.15)]" />
//             <Bell className="absolute -top-1 -right-1 h-5 w-4 text-purple-500 animate-pulse" />
//           </div>
//         </div>

//         {/* 4. Beautiful Soft Charcoal Typography */}
//         <h1 className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-center text-4xl font-black uppercase tracking-wider text-transparent sm:text-5xl md:text-6xl">
//           All quiet on <br /> the news front
//         </h1>

//         {/* 5. Clean, Readable Description */}
//         <p className="mt-6 max-w-md text-center text-base leading-relaxed text-slate-500 md:text-lg">
//           Your feed is completely up to date. We’ll notify you right here as soon as important updates, schedule shifts, or alerts are broadcasted.
//         </p>

//         {/* 6. High-End Border Button with Hover Scale */}
//         <div className="mt-12">
//           <button
//             onClick={() => navigate(-1)}
//             className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-slate-200 bg-white px-8 py-4 text-sm font-semibold tracking-wide text-slate-800 shadow-md transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-lg active:scale-[0.98]"
//           >
//             <span className="relative z-10">Return</span>
//             <Sparkles className="h-4 w-4 text-slate-400 transition-transform group-hover:rotate-12 group-hover:scale-110" />
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default EmptyAnnouncements;






















// import { Button } from "@/components/ui/button";
// import { ArrowLeft } from "lucide-react";
// import React from "react";
// import { useNavigate } from "react-router-dom";

// function EmptyAnnouncements() {
//   const navigate = useNavigate();

//   return (
//     <div className="mx-auto flex min-h-[340px] w-full max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:py-16">
//       <svg
//         viewBox="0 0 120 88"
//         fill="none"
//         className="mb-6 h-20 w-28 sm:h-24 sm:w-32"
//         aria-hidden="true"
//       >
//         <ellipse
//           cx="60"
//           cy="78"
//           rx="36"
//           ry="5"
//           className="fill-green-600/10 dark:fill-green-400/10"
//         />
//         <rect
//           x="32"
//           y="32"
//           width="36"
//           height="22"
//           rx="6"
//           className="fill-green-600 stroke-green-700 dark:fill-green-500 dark:stroke-green-400"
//           strokeWidth="2"
//         />
//         <path
//           d="M68 35L86 24V62L68 51V35Z"
//           className="fill-yellow-400/90 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
//           strokeWidth="2"
//           strokeLinejoin="round"
//         />
//         <path
//           d="M42 54L38 68"
//           className="stroke-zinc-500 dark:stroke-zinc-400"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//         <path
//           d="M94 34C97.5 37 99 40 99 43C99 46 97.5 49 94 52"
//           className="stroke-green-600 dark:stroke-green-400"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//         <path
//           d="M101 27C106.5 31.5 109 37 109 43C109 49 106.5 54.5 101 59"
//           className="stroke-yellow-500 dark:stroke-yellow-400"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//       </svg>

//       <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
//         No announcements yet
//       </h2>

//       <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
//         Your instructor hasn&apos;t posted any announcements for this course yet.
//         Class updates and notices will show up here when shared.
//       </p>

//       <Button
//         type="button"
//         onClick={() => navigate(-1)}
//         className="mt-7 rounded-xl bg-green-600 px-6 font-semibold text-white shadow-sm transition-colors hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
//       >
//         <ArrowLeft className="mr-2 h-4 w-4" />
//         Back to Course
//       </Button>
//     </div>
//   );
// }

// export default EmptyAnnouncements;













import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

function EmptyAnnouncements() {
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

        {/* Handle / Stand */}
        <path
          d="M44 55L40 70"
          className="stroke-zinc-500 dark:stroke-zinc-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Main Horn Body */}
        <rect
          x="32"
          y="33"
          width="36"
          height="22"
          rx="6"
          className="fill-green-600 stroke-green-700 dark:fill-green-500 dark:stroke-green-400"
          strokeWidth="2"
        />

        {/* Flared Speaker Cone */}
        <path
          d="M68 36L88 24V64L68 52V36Z"
          className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sound Wave Arcs */}
        <path
          d="M95 35C98.5 38 100 41 100 44C100 47 98.5 50 95 53"
          className="stroke-emerald-600 dark:stroke-emerald-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M102 28C107.5 32.5 110 38 110 44C110 50 107.5 55.5 102 60"
          className="stroke-yellow-500 dark:stroke-yellow-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
        No announcements yet
      </h2>

      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
        Your instructor hasn&apos;t posted any announcements for this course yet.
        Class updates and notices will show up here when shared.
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

export default EmptyAnnouncements;