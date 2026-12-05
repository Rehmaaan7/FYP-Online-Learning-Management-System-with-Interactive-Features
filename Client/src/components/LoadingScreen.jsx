// import React from "react";

// const LoadingScreen = () => {
//   return (
//     <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
//       <div className="flex flex-col items-center space-y-6">

//         {/* Spinner */}
//         <div className="relative">
//           <div className="h-16 w-16 rounded-full border-4 border-gray-600 border-t-blue-500 animate-spin"></div>
//           <div className="absolute inset-0 h-16 w-16 rounded-full bg-blue-500 opacity-20 blur-xl animate-pulse"></div>
//         </div>

//         {/* Text */}
//         <div className="text-center">
//           <h1 className="text-xl font-semibold text-white tracking-wide">
//             Loading your experience
//           </h1>
//           <p className="text-gray-400 text-sm mt-1">
//             Please wait while we fetch the data...
//           </p>
//         </div>

//         {/* Dots animation */}
//         <div className="flex space-x-2 mt-2">
//           <span className="h-2 w-2 bg-blue-500 rounded-full animate-bounce"></span>
//           <span className="h-2 w-2 bg-blue-500 rounded-full animate-bounce delay-150"></span>
//           <span className="h-2 w-2 bg-blue-500 rounded-full animate-bounce delay-300"></span>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default LoadingScreen;




















import React from "react";

function LoadingScreen({
  title = "Loading your course",
  message = "Syncing lessons, schedules, and updates...",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-zinc-50 px-4 py-14 text-center text-zinc-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100 sm:px-6"
    >
      <div className="flex w-full max-w-md flex-col items-center">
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

          {/* Track Ring */}
          <circle
            cx="62"
            cy="44"
            r="24"
            className="stroke-zinc-200 dark:stroke-zinc-800"
            strokeWidth="3"
          />

          {/* Rotating Primary Arc */}
          <path
            d="M62 20A24 24 0 0 1 86 44"
            className="origin-[62px_44px] animate-spin stroke-green-600 dark:stroke-green-400"
            style={{ animationDuration: "1s" }}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Rotating Secondary Accent Arc */}
          <path
            d="M86 44A24 24 0 0 1 68 67.3"
            className="origin-[62px_44px] animate-spin stroke-yellow-400 dark:stroke-yellow-300"
            style={{ animationDuration: "1.6s" }}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Center Emblem */}
          <rect
            x="49"
            y="31"
            width="26"
            height="26"
            rx="7"
            className="fill-green-600 stroke-green-700 dark:fill-green-500 dark:stroke-green-400"
            strokeWidth="2"
          />

          {/* Inner Mark */}
          <path
            d="M57 44L60.5 47.5L68 40"
            className="stroke-white dark:stroke-zinc-950"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Yellow Satellite Dot */}
          <circle
            cx="87"
            cy="25"
            r="5.5"
            className="fill-yellow-400 stroke-yellow-500 dark:fill-yellow-400 dark:stroke-yellow-300"
            strokeWidth="2"
          />

          {/* Signal Arcs */}
          <path
            d="M96 36C98.5 38.5 100 41 100 44C100 47 98.5 49.5 96 52"
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M102.5 30C107 34 109 39 109 44C109 49 107 54 102.5 58"
            className="stroke-yellow-500 dark:stroke-yellow-400"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
          {title}
        </h1>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          {message}
        </p>

        {/* Clean Progress Track */}
        <div
          className="mt-6 h-1.5 w-44 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 sm:w-52"
          aria-hidden="true"
        >
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-green-600 via-emerald-500 to-yellow-400 dark:from-green-500 dark:via-emerald-400 dark:to-yellow-300" />
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;