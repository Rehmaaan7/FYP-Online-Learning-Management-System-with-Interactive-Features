// import React from "react";
// import { Outlet } from "react-router-dom";
// import SideBar from "./SideBar";

// const AdminLayout = () => {
//   return (
//     <div className="flex min-h-screen">
//       <SideBar />

//       <main className="flex-1 bg-gray-50 dark:bg-gray-900 p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;








// import React from "react";
// import { Outlet } from "react-router-dom";
// import SideBar from "./SideBar";

// const AdminLayout = () => {
//   return (
//     <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900 lg:flex-row">
//       <SideBar />

//       <main className="min-w-0 flex-1 p-4 sm:p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;






import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 lg:flex-row">
      <SideBar />

      <main className="min-w-0 flex-1 p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;