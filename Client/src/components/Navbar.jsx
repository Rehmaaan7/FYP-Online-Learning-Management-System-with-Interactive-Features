// import React, { useEffect } from "react";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "./ui/dropdown-menu";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet";
// import { Button } from "./ui/button";
// import { Menu, School } from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
// import DarkMode from "./dark";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useLogOutUserMutation } from "@/features/api/apiAuth";
// import { toast } from "sonner";
// import { useSelector } from "react-redux";

// const Navbar = () => {
//   const { user } = useSelector((state) => state.auth);
//   const navigate = useNavigate();
//   const [logOutUser, { data, isSuccess }] = useLogOutUserMutation();

//   const logOutHandler = async () => {
//    try {
//     const res = await logOutUser().unwrap();
//     if (res) {
//       toast.success(res?.message || "Logged out successfully");
//     }
//     navigate("/login");
//   } catch (error) {
//     toast.error(error?.data?.message || "Logout failed");
//   }
//   };

//   return (
//     <div className="w-full fixed top-0 left-0 z-50 backdrop-blur-lg bg-white/70 dark:bg-zinc-900/70 border-b border-yellow-200/40 dark:border-zinc-700 shadow-md">
//       <div className="hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-3 items-center justify-between">
//         <div className="hidden md:flex items-center gap-2 lg:gap-3">
//           <div className="p-2 rounded-xl bg-gradient-to-br from-yellow-200/60 to-green-200/60 shadow-sm">
//             <School className="w-6 h-6 text-green-700" />
//           </div>

//           <NavLink to={"/"}>
//             <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-green-700 via-yellow-600 to-green-600 bg-clip-text text-transparent">
//               LMS
//             </h1>
//           </NavLink>
//         </div>

//         <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
//           {user ? (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button className="bg-white/80 dark:bg-zinc-800 text-green-700 dark:text-green-400 border border-yellow-200 dark:border-zinc-700 hover:bg-green-50 dark:hover:bg-zinc-700 transition-all duration-300 rounded-xl px-2 sm:px-4 shadow-sm">
//                   <Avatar>
//                     <AvatarImage
//                       src={user?.photoUrl || "https://github.com/shadcn.png"}
//                       alt="@shadcn"
//                       className="grayscale"
//                     />
//                     <AvatarFallback>CN</AvatarFallback>
//                   </Avatar>
//                 </Button>
//               </DropdownMenuTrigger>

//               <DropdownMenuContent className="w-44 sm:w-48 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-yellow-200 dark:border-zinc-700 shadow-xl rounded-xl">
//                 <DropdownMenuLabel className="text-green-800 dark:text-green-400">
//                   My Account
//                 </DropdownMenuLabel>

//                 <DropdownMenuSeparator />

//                 <DropdownMenuGroup>
//                   <DropdownMenuItem className="cursor-pointer hover:bg-green-50 dark:hover:bg-zinc-800">
//                     <NavLink to={"/profile"}>Edit Profile</NavLink>
//                   </DropdownMenuItem>

//                   <DropdownMenuItem className="cursor-pointer hover:bg-yellow-50 dark:hover:bg-zinc-800">
//                     <NavLink to={"/learning"}>My Learning</NavLink>
//                   </DropdownMenuItem>

//                   <DropdownMenuItem
//                     onClick={logOutHandler}
//                     className="cursor-pointer text-red-500 hover:bg-red-50 dark:hover:bg-zinc-800"
//                   >
//                     Log Out
//                   </DropdownMenuItem>
//                 </DropdownMenuGroup>

//                 {user.role === "instructor" ? (
//                   <>
//                     <DropdownMenuSeparator />

//                     <DropdownMenuItem className="text-green-800 dark:text-green-400 cursor-pointer hover:bg-green-50 dark:hover:bg-zinc-800">
//                       <NavLink to={"/instructor"}>Dashboard</NavLink>
//                     </DropdownMenuItem>
//                   </>
//                 ) : user?.role === "admin" ? (  <>
//                     <DropdownMenuSeparator />

//                     <DropdownMenuItem className="text-green-800 dark:text-green-400 cursor-pointer hover:bg-green-50 dark:hover:bg-zinc-800">
//                       <NavLink to={"/admin-panel/dashboard"}>Admin Dashboard</NavLink>
//                     </DropdownMenuItem>
//                   </>
          
//                 ):("")}
//               </DropdownMenuContent>
//             </DropdownMenu>
//           ) : (
//             <div className="flex items-center gap-2">
//               <Button
//                 variant="outline"
//                 onClick={() => navigate("/signup")}
//               >
//                 Sign Up
//               </Button>
//               <Button onClick={() => navigate("/login")}>
//                 Log In
//               </Button>
//             </div>
//           )}

//           <DarkMode />
//         </div>
//       </div>

//       <div className="flex md:hidden items-center justify-between px-4 sm:px-6 h-14 w-full">
//         <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-green-700 via-yellow-600 to-green-600 bg-clip-text text-transparent">
//           LMS
//         </h1>

//         <Mobile />
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// const Mobile = () => {
//   const role = "instructor";

//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button variant="outline" size="icon">
//           <Menu />
//         </Button>
//       </SheetTrigger>

//       <SheetContent className="flex flex-col w-[85%] sm:w-[400px]">
//         <SheetHeader className="flex flex-row items-center justify-between pr-8">
//           <SheetTitle>LMS</SheetTitle>
//           <DarkMode />
//         </SheetHeader>

//         <div className="space-y-4 mt-8 px-2">
//           <nav className="flex flex-col space-y-2">
//             <span className="hover:cursor-pointer">
//               <NavLink to={"/profile"}>Edit Profile</NavLink>
//             </span>

//             <span className="hover:cursor-pointer">
//               <NavLink to={"/learning"}>My Learning</NavLink>
//             </span>
//           </nav>

//           {role === "instructor" && (
//             <SheetFooter>
//               <SheetClose asChild>
//                 <Button type="submit">Dashboard</Button>
//               </SheetClose>
//             </SheetFooter>
//           )}
//           {role === "admin" && ( <SheetFooter>
//               <SheetClose asChild>
//                 <Button type="submit">Admin panel</Button>
//               </SheetClose>
//             </SheetFooter>)}
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// };






























// // import React, { useEffect } from "react";
// // import {
// //   DropdownMenu,
// //   DropdownMenuContent,
// //   DropdownMenuGroup,
// //   DropdownMenuItem,
// //   DropdownMenuLabel,
// //   DropdownMenuSeparator,
// //   DropdownMenuTrigger,
// // } from "./ui/dropdown-menu";
// // import {
// //   Sheet,
// //   SheetClose,
// //   SheetContent,
// //   SheetFooter,
// //   SheetHeader,
// //   SheetTitle,
// //   SheetTrigger,
// // } from "@/components/ui/sheet"
// // import { Button } from "./ui/button";
// // import { Menu, School } from "lucide-react";
// // import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
// // import  DarkMode  from "./dark";
// // import { NavLink, useNavigate } from "react-router-dom";
// // import { useLogOutUserMutation } from "@/features/api/apiAuth";
// // import { toast } from "sonner";
// // import { useSelector } from "react-redux";








// // const Navbar = () => {
// //   const {user} = useSelector((state)=>state.auth) 
// //   const navigate = useNavigate()
// //   const [logOutUser, {data, isSuccess}] = useLogOutUserMutation();

// //   const logOutHandler =  async()=>{
// //     await logOutUser()
// //     navigate("/login")
// //   } 

// //   useEffect (()=>{

// //     if (isSuccess) {
// //       toast.success(data.message|| "logged out")
// //     }
// //   },[isSuccess])



// //   return (
// //     <div className="w-full fixed top-0 left-0 z-50 backdrop-blur-lg bg-white/70 border-b border-yellow-200/40 shadow-md ">
// //       <div className="max-w-7xl mx-auto md:px-20 md:py-3 py-3 px-6 flex items-center justify-between hidden md:flex">
// //         {/* LEFT SIDE */}
// //         <div className="flex items-center gap-3 hidden md:flex ">
// //           <div className="p-2 rounded-xl bg-gradient-to-br from-yellow-200/60 to-green-200/60 shadow-sm">
// //             <School className="w-6 h-6 text-green-700" />
// //           </div>

// //          <NavLink to={"/"}> <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-green-700 via-yellow-600 to-green-600 bg-clip-text text-transparent">
// //             LMS
// //           </h1></NavLink>
// //         </div>

// //         {/* RIGHT SIDE */}
// //         <div className="flex items-center md:gap-8 gap-2">
// //           {user ? (
// //             <DropdownMenu>
// //               <DropdownMenuTrigger asChild>
// //                 <Button className="bg-white/80 text-green-700 border border-yellow-200 hover:bg-green-50 transition-all duration-300 rounded-xl px-4 shadow-sm">
// //                   <Avatar>
// //                     <AvatarImage
// //                       src={user?.photoUrl || "https://github.com/shadcn.png"}
// //                       alt="@shadcn"
// //                       className="grayscale"
// //                     />
// //                     <AvatarFallback>CN</AvatarFallback>
// //                   </Avatar>
// //                 </Button>
// //               </DropdownMenuTrigger>

// //               <DropdownMenuContent className="w-44 bg-white/95 backdrop-blur-md border border-yellow-200 shadow-xl rounded-xl">
// //                 <DropdownMenuLabel className="text-green-800">
// //                   My Account
// //                 </DropdownMenuLabel>

// //                 <DropdownMenuSeparator />

// //                 <DropdownMenuGroup>
// //                   <DropdownMenuItem className="cursor-pointer hover:bg-green-50">
// //                     <NavLink to={"/profile"}> Edit Profile</NavLink>
// //                   </DropdownMenuItem>

// //                   <DropdownMenuItem className="cursor-pointer hover:bg-yellow-50">
// //                     <NavLink to={"/learning"}> My Learning </NavLink>
// //                   </DropdownMenuItem>

// //                   <DropdownMenuItem onClick={logOutHandler}
// //                   className="cursor-pointer text-red-500 hover:bg-red-50 ">
// //                     Log Out
// //                   </DropdownMenuItem>
// //                 </DropdownMenuGroup>

// //                {
// //                 user.role === "instructor" ? <> <DropdownMenuSeparator />

// //                 <DropdownMenuItem className="text-green-800 cursor-pointer hover:bg-green-50">
// //                  <NavLink to={"/admin"}> Dashboard </NavLink>
// //                 </DropdownMenuItem></> :""
// //                }
// //               </DropdownMenuContent>
// //             </DropdownMenu>
// //           ) : (
// //             <div className="flex items-center gap-2">
// //               <Button variant="outline" onClick={()=>navigate("/signup")}>Sign Up</Button>
// //               <Button onClick={()=>navigate("/login")}>Log In</Button>
// //             </div>
// //           )}
// //           <DarkMode />
// //         </div>
// //       </div>
// //       <div className="flex md:hidden items-center justify-between px-4 h-14">
        
// //           <h1 className="text-xl font-bold tracking-wide bg-gradient-to-r from-green-700 via-yellow-600 to-green-600 bg-clip-text text-transparent">
// //             LMS
// //           </h1>
          
// //         <Mobile />
       
        
          

// //       </div>
// //     </div>
// //   );
// // };

// // export default Navbar;

// // // Now for mobile use

// // const Mobile = ()=>{
// //   const role = "instructor"
// //     return(
// //          <Sheet>
// //       <SheetTrigger asChild>
// //         <Button variant="outline" size="icon"> 
// //             <Menu/>
// //         </Button>
// //       </SheetTrigger>
// //       <SheetContent className={"flex flex-col"}>
// //         <SheetHeader className={"flex flex-row items-center justify-between mr-15"}>
// //           <SheetTitle>LMS</SheetTitle>
// //           <DarkMode />
// //         </SheetHeader>
// //         <div className="space-y-4 mt-10 ml-5">
// //           <nav className="flex flex-col space-y-2">
// //             <span className="hover:cursor-pointer"><NavLink to={"/profile"}> Edit Profile</NavLink></span>
// //             <span className="hover:cursor-pointer"><NavLink to={"/learning"}> My Learning </NavLink></span>
// //           </nav>
// //           {
// //             role === "instructor" && (
// //                <SheetFooter>
        
// //           <SheetClose asChild>
// //               <Button type="submit">Dashboard</Button>
// //           </SheetClose>
// //         </SheetFooter>
// //             )
// //           }

// //         </div>
       
// //       </SheetContent>
// //     </Sheet>
// //     )
// // }



























































import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {
  BookOpen,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  School,
  ShieldCheck,
  User,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import DarkMode from "./dark";
import { useLogOutUserMutation } from "@/features/api/apiAuth";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const FALLBACK_PHOTO = "https://github.com/shadcn.png";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

// Role based dashboard link (same routes as before)
const getDashboardLink = (role) => {
  if (role === "instructor")
    return { to: "/instructor", label: "Dashboard", icon: LayoutDashboard };
  if (role === "admin")
    return {
      to: "/admin-panel/dashboard",
      label: "Admin Dashboard",
      icon: ShieldCheck,
    };
  return null;
};

const brandText =
  "font-bold tracking-wide bg-gradient-to-r from-green-700 via-yellow-600 to-green-600 bg-clip-text text-transparent";

const UserAvatar = ({ user, className = "" }) => (
  <Avatar className={className}>
    <AvatarImage
      src={user?.photoUrl || FALLBACK_PHOTO}
      alt={user?.name || "User avatar"}
      className="object-cover"
    />
    <AvatarFallback className="bg-green-100 text-green-800 dark:bg-zinc-700 dark:text-green-300 font-semibold">
      {getInitials(user?.name)}
    </AvatarFallback>
  </Avatar>
);

const Brand = ({ onClick }) => (
  <Link
    to="/"
    onClick={onClick}
    aria-label="LMS home"
    className="flex items-center gap-2 lg:gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/60"
  >
    <span className="p-2 rounded-xl bg-gradient-to-br from-yellow-200/60 to-green-200/60 dark:from-yellow-300/20 dark:to-green-400/20 shadow-sm">
      <School className="w-5 h-5 sm:w-6 sm:h-6 text-green-700 dark:text-green-400" />
    </span>
    <span className={`text-lg sm:text-xl ${brandText}`}>LMS</span>
  </Link>
);

/* ------------------------------------------------------------------ */
/* Navbar                                                              */
/* ------------------------------------------------------------------ */

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [logOutUser, { isLoading: loggingOut }] = useLogOutUserMutation();
  const [scrolled, setScrolled] = useState(false);

  // Slightly stronger shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logOutHandler = async () => {
    if (loggingOut) return;
    try {
      const res = await logOutUser().unwrap();
      toast.success(res?.message || "Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error(error?.data?.message || "Logout failed");
    }
  };

  const dashboard = getDashboardLink(user?.role);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full pt-[env(safe-area-inset-top)] backdrop-blur-lg bg-white/70 dark:bg-zinc-900/70 border-b border-yellow-200/40 dark:border-zinc-700 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="mx-auto flex h-14 md:h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20">
        <Brand />

        {/* ---------------- Desktop / tablet ---------------- */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  aria-label="Open account menu"
                  className="h-11 gap-1.5 rounded-xl px-2 sm:px-3 bg-white/80 dark:bg-zinc-800 text-green-700 dark:text-green-400 border border-yellow-200 dark:border-zinc-700 hover:bg-green-50 dark:hover:bg-zinc-700 shadow-sm transition-all duration-300"
                >
                  <UserAvatar user={user} className="h-8 w-8" />
                  <ChevronDown className="h-4 w-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="w-56 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-yellow-200 dark:border-zinc-700 shadow-xl rounded-xl"
              >
                <DropdownMenuLabel className="font-normal">
                  <p className="truncate text-sm font-semibold text-green-800 dark:text-green-400">
                    {user?.name || "My Account"}
                  </p>
                  {user?.email && (
                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {user.email}
                    </p>
                  )}
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer hover:bg-green-50 dark:hover:bg-zinc-800"
                  >
                    <Link to="/profile">
                      <User className="mr-2 h-4 w-4" />
                      Edit Profile
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer hover:bg-yellow-50 dark:hover:bg-zinc-800"
                  >
                    <Link to="/learning">
                      <BookOpen className="mr-2 h-4 w-4" />
                      My Learning
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                {dashboard && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      asChild
                      className="cursor-pointer text-green-800 dark:text-green-400 hover:bg-green-50 dark:hover:bg-zinc-800"
                    >
                      <Link to={dashboard.to}>
                        <dashboard.icon className="mr-2 h-4 w-4" />
                        {dashboard.label}
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={logOutHandler}
                  disabled={loggingOut}
                  className="cursor-pointer text-red-500 focus:text-red-600 hover:bg-red-50 dark:hover:bg-zinc-800"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {loggingOut ? "Logging out..." : "Log Out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate("/signup")}>
                Sign Up
              </Button>
              <Button onClick={() => navigate("/login")}>Log In</Button>
            </div>
          )}

          <DarkMode />
        </div>

        {/* ---------------- Mobile ---------------- */}
        <div className="flex md:hidden items-center gap-2">
          <MobileMenu
            user={user}
            dashboard={dashboard}
            onLogout={logOutHandler}
            loggingOut={loggingOut}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */

const mobileLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
    isActive
      ? "bg-green-100/80 text-green-800 dark:bg-zinc-800 dark:text-green-400"
      : "text-zinc-700 dark:text-zinc-200 hover:bg-green-50 dark:hover:bg-zinc-800"
  }`;

const MobileLink = ({ to, icon: Icon, children }) => (
  <SheetClose asChild>
    <NavLink to={to} className={mobileLinkClass}>
      <Icon className="h-4 w-4 shrink-0" />
      {children}
    </NavLink>
  </SheetClose>
);

const MobileMenu = ({ user, dashboard, onLogout, loggingOut }) => {
  const navigate = useNavigate();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Open menu"
          className="h-10 w-10 rounded-xl border-yellow-200 dark:border-zinc-700"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        aria-describedby={undefined}
        className="flex w-[85%] max-w-sm flex-col gap-0 p-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border-l border-yellow-200/60 dark:border-zinc-700"
      >
        <SheetHeader className="flex flex-row items-center justify-between space-y-0 border-b border-yellow-200/40 dark:border-zinc-700 px-5 py-4 pr-12">
          <SheetTitle className={`text-xl ${brandText}`}>LMS</SheetTitle>
          <DarkMode />
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          {user ? (
            <>
              {/* User card */}
              <div className="mb-5 flex items-center gap-3 rounded-2xl border border-yellow-200/60 dark:border-zinc-700 bg-gradient-to-br from-yellow-50 to-green-50 dark:from-zinc-800 dark:to-zinc-800 p-3">
                <UserAvatar user={user} className="h-12 w-12" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-green-800 dark:text-green-400">
                    {user?.name || "My Account"}
                  </p>
                  {user?.email && (
                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {user.email}
                    </p>
                  )}
                  {user?.role && (
                    <span className="mt-1 inline-block rounded-full bg-green-100 dark:bg-zinc-700 px-2 py-0.5 text-[11px] font-medium capitalize text-green-800 dark:text-green-300">
                      {user.role}
                    </span>
                  )}
                </div>
              </div>

              <nav className="flex flex-col gap-1">
                <MobileLink to="/profile" icon={User}>
                  Edit Profile
                </MobileLink>
                <MobileLink to="/learning" icon={BookOpen}>
                  My Learning
                </MobileLink>
                {dashboard && (
                  <MobileLink to={dashboard.to} icon={dashboard.icon}>
                    {dashboard.label}
                  </MobileLink>
                )}
              </nav>
            </>
          ) : (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Log in to continue learning, or create a free account.
            </p>
          )}
        </div>

        {/* Footer actions */}
        <div className="border-t border-yellow-200/40 dark:border-zinc-700 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          {user ? (
            <SheetClose asChild>
              <Button
                variant="outline"
                onClick={onLogout}
                disabled={loggingOut}
                className="w-full justify-center gap-2 border-red-200 text-red-500 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <LogOut className="h-4 w-4" />
                {loggingOut ? "Logging out..." : "Log Out"}
              </Button>
            </SheetClose>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <SheetClose asChild>
                <Button variant="outline" onClick={() => navigate("/signup")}>
                  Sign Up
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button onClick={() => navigate("/login")}>Log In</Button>
              </SheetClose>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
