// import React, { useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { useSignUpUserMutation } from "../features/api/apiAuth";
// import { toast } from "sonner";
// import { useNavigate } from "react-router-dom";
// import { Loader2 } from "lucide-react";

// const SignUp = () => {
//   const { register, handleSubmit } = useForm();
//   const navigate = useNavigate()

//   const [signUpUser, {data, error, isLoading, isSuccess}]= useSignUpUserMutation();

//   const onSubmit = (formData) => {
//     signUpUser(formData);
    
//   };
//   useEffect(()=>{
//     if (isSuccess && data) {
//       toast.success(data?.message|| "sign up successfull")
//       navigate("/login")
      
//     }
//     if (error) {
//       toast.error(error?.data?.message || "Some error occurred in signing up");
//     }

//   },[data, error, isSuccess])
//   return (
//     <>
//       <div>
//         <h1>
//           <form onSubmit={handleSubmit(onSubmit)}>
//             <div
//               className="min-h-screen flex items-center justify-center 
//                   bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 px-4 mt-8"
//             >
//               <div
//                 className="w-full max-w-md md:max-w-lg lg:max-w-xl 
//                     backdrop-blur-xl bg-white/20 border border-white/30 
//                     shadow-2xl rounded-2xl p-6 md:p-8 
//                     transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
//               >
//                 <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-6 tracking-wide">
//                   Welcome
//                 </h2>

//                 <div className="space-y-5">
//                     <div>
//                     <label className="text-gray-700 text-sm mb-1 block">
//                       Name
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="Enter your Name"
//                       {...register("name")}
//                       className="w-full px-4 py-2 rounded-lg 
//                        bg-white/70 text-gray-800 placeholder-gray-500 
//                        outline-none border border-gray-200 
//                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 
//                        transition-all duration-300"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-gray-700 text-sm mb-1 block">
//                       Email
//                     </label>
//                     <input
//                       type="email"
//                       placeholder="Enter your email"
//                       {...register("email")}
//                       className="w-full px-4 py-2 rounded-lg 
//                        bg-white/70 text-gray-800 placeholder-gray-500 
//                        outline-none border border-gray-200 
//                        focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 
//                        transition-all duration-300"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-gray-700 text-sm mb-1 block">
//                       Password
//                     </label>
//                     <input
//                       type="password"
//                       placeholder="Enter your password"
//                       {...register("password")}
//                       className="w-full px-4 py-2 rounded-lg 
//                        bg-white/70 text-gray-800 placeholder-gray-500 
//                        outline-none border border-gray-200 
//                        focus:border-purple-400 focus:ring-2 focus:ring-purple-200 
//                        transition-all duration-300"
//                     />
//                   </div>

//                   <div className="flex justify-between items-center text-sm text-gray-700">
//                     <label className="flex items-center gap-2 cursor-pointer">
//                       <input type="checkbox" className="checkbox checkbox-sm" />
//                       Remember me
//                     </label>
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full py-2 rounded-lg 
//                            bg-gradient-to-r from-indigo-500 to-purple-500 
//                            text-white font-semibold 
//                            hover:opacity-90 active:scale-95 
//                            transition-all duration-300 shadow-md"
//                   >
//                     {
//             isLoading ? 
//             <> 
//             <Loader2 className="mr-4 animate-spin" /> please wait  
//             </> 
//             : "Sign Up"
//           } 
//                   </button>

//                   <p className="text-center text-sm text-gray-700 mt-4">
//                     have an account?{" "}
//                     <span className="cursor-pointer hover:underline hover:text-indigo-500 transition"
//                     onClick={()=>navigate("/login")}>
//                       Log in
//                     </span>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </form>
//         </h1>
//       </div>
//     </>
//   );
// };

// export default SignUp;










import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useSignUpUserMutation } from "../features/api/apiAuth";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SignUp = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const [signUpUser, { data, error, isLoading, isSuccess }] =
    useSignUpUserMutation();

  const onSubmit = (formData) => {
    signUpUser(formData);
  };

 useEffect(() => {
  if (isSuccess && data) {
    toast.success(data?.message || "Signup successful!");
    navigate("/login");
  }

  if (error) {
    toast.error(
      getApiErrorMessage(error, "Signup failed. Please try again.")
    );

    console.error("Signup error:", error);
  }
}, [data, error, isSuccess, navigate]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50/60 to-yellow-50/50 px-4 pt-20 pb-10 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <Card className="w-full max-w-md rounded-2xl border-yellow-200/70 bg-white/95 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 md:max-w-lg">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-3xl">
            Welcome
          </CardTitle>
          <CardDescription className="text-zinc-600 dark:text-zinc-400">
            Create an account to start learning and track your progress
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your Name"
                {...register("name")}
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-400 outline-none transition-all duration-200 focus:border-green-600 focus:ring-2 focus:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500 dark:focus:border-green-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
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
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-zinc-300 accent-green-600 dark:border-zinc-600"
                />
                Remember me
              </label>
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
                "Sign Up"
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

            <p className="mt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
              have an account?{" "}
              <span
                className="cursor-pointer font-medium text-green-700 transition hover:underline dark:text-green-400"
                onClick={() => navigate("/login")}
              >
                Log in
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUp;
