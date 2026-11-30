// import { ChartNoAxesColumn, SquareLibrary } from "lucide-react";
// import React from "react";
// import { NavLink } from "react-router-dom";

// const SideBar = () => {
//   const navItem =
//     "flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200";

//   const active =
//     "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md";

//   return (
//     <aside className="hidden lg:flex flex-col w-[260px] min-h-screen border-r">
      
//       <div className="flex flex-col h-[calc(100vh-64px)] mt-16 p-6">
        
//         {/* Logo */}
//         <div className="mb-10">
//           <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
//             LMS Panel
//           </h1>
//           <p className="text-sm text-gray-500">
//             Manage your learning
//           </p>
//         </div>

//         {/* Navigation */}
//         <nav className="flex flex-col gap-3 flex-1">
//           <NavLink
//             to="dashboard"
//             className={({ isActive }) =>
//               `${navItem} ${isActive ? active : ""}`
//             }
//           >
//             <ChartNoAxesColumn size={20} />
//             Dashboard
//           </NavLink>

//           <NavLink
//             to="course"
//             className={({ isActive }) =>
//               `${navItem} ${isActive ? active : ""}`
//             }
//           >
//             <SquareLibrary size={20} />
//             Courses
//           </NavLink>
//         </nav>

//         {/* Footer */}
//         <div className="pt-6 border-t text-xs text-gray-400">
//           © 2026 LMS
//         </div>

//       </div>
//     </aside>
//   );
// };

// export default SideBar;




// import { ChartNoAxesColumn, SquareLibrary } from "lucide-react";
// import React from "react";
// import { NavLink } from "react-router-dom";

// const SideBar = () => {
//   const navItem =
//     "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-zinc-700 transition-all duration-200 hover:bg-green-50 hover:text-green-800";

//   const active =
//     "bg-green-600 text-white shadow-sm hover:bg-green-700 hover:text-white";

//   return (
//     <aside className="hidden w-[260px] shrink-0 border-r border-yellow-200/70 bg-white/95 lg:flex lg:flex-col">
//       <div className="sticky top-14 flex min-h-[calc(100vh-3.5rem)] flex-col p-6">
//         {/* Logo */}
//         <div className="mb-10">
//           <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
//             LMS Panel
//           </h1>
//           <p className="text-sm text-zinc-500">Manage your learning</p>
//         </div>

//         {/* Navigation */}
//         <nav className="flex flex-1 flex-col gap-2">
//           <NavLink
//             to="dashboard"
//             className={({ isActive }) =>
//               `${navItem} ${isActive ? active : ""}`
//             }
//           >
//             <ChartNoAxesColumn size={20} />
//             Dashboard
//           </NavLink>

//           <NavLink
//             to="course"
//             className={({ isActive }) =>
//               `${navItem} ${isActive ? active : ""}`
//             }
//           >
//             <SquareLibrary size={20} />
//             Courses
//           </NavLink>
//         </nav>

//         {/* Footer */}
//         <div className="border-t border-yellow-200/70 pt-6 text-xs text-zinc-400">
//           © 2026 LMS
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default SideBar;












import { ChartNoAxesColumn, SquareLibrary } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

const NAV_LINKS = [
  { to: "dashboard", label: "Dashboard", Icon: ChartNoAxesColumn },
  { to: "course", label: "Courses", Icon: SquareLibrary },
];

const SideBar = () => {
  const desktopNavClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-green-600 text-white shadow-sm hover:bg-green-700 hover:text-white dark:bg-green-600 dark:hover:bg-green-500"
        : "text-zinc-700 hover:bg-green-50 hover:text-green-800 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-green-300"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-green-600 text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
        : "border border-yellow-200/70 bg-white text-zinc-700 hover:bg-green-50 hover:text-green-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-green-300"
    }`;

  return (
    <>
      {/* Mobile & Tablet Nav (< 1024px) */}
      <div className="border-b mt-4 border-yellow-200/70 bg-white/95 px-4 pt-16 pb-3 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95 lg:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                LMS Panel
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Manage your learning
              </p>
            </div>
          </div>

          <nav aria-label="Instructor navigation" className="flex items-center gap-2">
            {NAV_LINKS.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} className={mobileNavClass}>
                <Icon size={18} className="shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop Sidebar (>= 1024px) */}
      <aside className="hidden w-[260px] shrink-0 border-r border-yellow-200/70 bg-white/95 dark:border-zinc-800 dark:bg-zinc-900/95 lg:flex lg:flex-col">
        <div className="sticky top-14 flex min-h-[calc(100vh-3.5rem)] flex-col p-6">
          <div className="mb-10">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              LMS Panel
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Manage your learning
            </p>
          </div>

          <nav aria-label="Instructor sidebar navigation" className="flex flex-1 flex-col gap-2">
            {NAV_LINKS.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} className={desktopNavClass}>
                <Icon size={20} className="shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-yellow-200/70 pt-6 text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
            © 2026 LMS
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideBar;