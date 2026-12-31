// import React from 'react'
// import { useForm } from "react-hook-form";
// import { Loader2 } from "lucide-react";
// import { useEffect } from 'react';
// import { useLogInUserMutation } from '@/features/api/apiAuth.js';
// import { toast } from 'sonner';
// import { useNavigate } from 'react-router-dom';


// const Login = () => {
    
//     const {register, handleSubmit} = useForm()
//     const navigate = useNavigate()

//     // const [logInUser, {data, error, isLoading, isSuccess}] = uselogInUserMutation()
//     const [logInUser, {data, error, isLoading, isSuccess}] = useLogInUserMutation()

//     const onsubmit = (data)=>{
        
//         logInUser(data)
//     }
//     useEffect(()=>{
//       if(isSuccess && data){
//         toast.success(data.message || `wellcome back ${data.name}`)
//         navigate("/")

//       }
//       if (error) {
//         toast.error(error?.data?.message || "Some error occurred in login");
//         console.log(error)
//       }

//     },[data,error, isSuccess])

//   return (
//  <>
//  <form onSubmit={handleSubmit(onsubmit)}>
    
//   <div className="min-h-screen flex items-center justify-center 
//                   bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 px-4">
    
//     <div className="w-full max-w-md md:max-w-lg lg:max-w-xl 
//                     backdrop-blur-xl bg-white/20 border border-white/30 
//                     shadow-2xl rounded-2xl p-6 md:p-8 
//                     transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
//                     >
      
//       <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-6 tracking-wide">
//         Welcome Back
//       </h2>

//       <div className="space-y-5">
        
//         <div>
//           <label className="text-gray-700 text-sm mb-1 block">Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             {...register("email")}
//             className="w-full px-4 py-2 rounded-lg 
//                        bg-white/70 text-gray-800 placeholder-gray-500 
//                        outline-none border border-gray-200 
//                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 
//                        transition-all duration-300"
//           />
//         </div>

//         <div>
//           <label className="text-gray-700 text-sm mb-1 block">Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             {...register("password")}
//             className="w-full px-4 py-2 rounded-lg 
//                        bg-white/70 text-gray-800 placeholder-gray-500 
//                        outline-none border border-gray-200 
//                        focus:border-purple-400 focus:ring-2 focus:ring-purple-200 
//                        transition-all duration-300"
//           />
//         </div>

//         <div className="flex justify-between items-center text-sm text-gray-700">
//           <label className="flex items-center gap-2 cursor-pointer">
//             {/* <input type="checkbox" className="checkbox checkbox-sm" /> */}
//           {/* {  Remember me} */}
//           </label>

//           <span className="cursor-pointer hover:underline hover:text-indigo-500 transition">
//         {/* {    Forgot password?} */}
//           </span>
//         </div>

//         <button type='submit'
//         disabled={isLoading}
//         className="w-full py-2 rounded-lg 
//                            bg-gradient-to-r from-indigo-500 to-purple-500 
//                            text-white font-semibold 
//                            hover:opacity-90 active:scale-95 
//                            transition-all duration-300 shadow-md">
//           {
//             isLoading ? 
//             <> 
//             <Loader2 className="mr-4 animate-spin" /> please wait  
//             </> 
//             : "login"
//           } 
//         </button>
//         <button
//   type="button"
//   disabled={isLoading}
//   onClick={() => navigate(-1)}
//   className="block mx-auto w-4/5 py-2 rounded-lg 
//              bg-gradient-to-r from-indigo-400 to-purple-400 
//              text-white font-semibold 
//              hover:opacity-90 active:scale-95 
//              transition-all duration-300 shadow-md"
// >
//   {isLoading ? (
//     <>
//       <Loader2 className="mr-4 animate-spin inline" /> please wait
//     </>
//   ) : (
//     "return"
//   )}
// </button>

//         <p className="text-center text-sm text-gray-700 mt-4">
//           Don’t have an account?{" "}
//           <span className="cursor-pointer hover:underline hover:text-indigo-500 transition"
//           onClick={()=>navigate("/signup")}>
//             Sign up
//           </span>
//         </p>

//       </div>
//     </div>

//   </div>

//  </form>
//  </>
//   )
// }

// export default Login
















import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { useLogInUserMutation } from "@/features/api/apiAuth.js";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const [logInUser, { data, error, isLoading, isSuccess }] =
    useLogInUserMutation();

  const onsubmit = (data) => {
    logInUser(data);
  };

useEffect(() => {
  if (isSuccess && data) {
    toast.success(data.message || "Welcome back!");
    navigate("/");
  }

  if (error) {
    toast.error(
      getApiErrorMessage(error, "Login failed. Please try again.")
    );

    console.error("Login error:", error);
  }
}, [data, error, isSuccess, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50/60 to-yellow-50/50 px-4 pt-20 pb-10 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 flex items-center justify-center">
      <Card className="w-full max-w-md md:max-w-lg rounded-2xl border-yellow-200/70 bg-white/95 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-zinc-600 dark:text-zinc-400">
            Sign in to access your courses and learning progress
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onsubmit)} className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email", {
    setValueAs: (value) => value?.trim(),
  })}
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-400 outline-none transition-all duration-200 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 dark:focus:border-green-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-400 outline-none transition-all duration-200 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 dark:focus:border-green-500"
              />
            </div>

            <div className="flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
              <label className="flex cursor-pointer items-center gap-2">
                {/* <input type="checkbox" className="checkbox checkbox-sm" /> */}
                {/* {  Remember me} */}
              </label>

              <span className="cursor-pointer transition hover:text-green-700 hover:underline dark:hover:text-green-400">
                {/* {    Forgot password?} */}
              </span>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  please wait
                </>
              ) : (
                "login"
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              onClick={() => navigate("/")}
              className="mx-auto block h-10 w-4/5 border-yellow-300 bg-white font-medium text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-green-300 dark:hover:bg-zinc-700"
            >
               return
            </Button> 

              <div className="mt-5 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
        <b>Demo accounts</b>:<br />
        Student: student@mujeeb-lms.com / Student@123<br />
        Instructure: instructor@mujeeb-lms.com / Instructor@123<br />
        Admin: admin@mujeeb-lms.com / Admin@123
      </div>

            <p className="mt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
              Don’t have an account?{" "}
              <span
                className="cursor-pointer font-medium text-green-700 transition hover:underline dark:text-green-400"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
