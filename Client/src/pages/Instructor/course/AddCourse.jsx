// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { useCreateCourseMutation } from '@/features/api/courseApi'
// import { Loader2 } from 'lucide-react'
// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { toast } from 'sonner'

// const AddCourse = () => {
//     const navigate = useNavigate()

//     const [title, setTitle] = useState("")
//     const [category, setCategory] = useState("")
//     const [createCourse,{ data, isLoading, isSuccess, error}] = useCreateCourseMutation()


// const catchCategory = (categ)=>{
//     setCategory(categ)
// }


// const createHandler = ()=>{
// createCourse({title, category})
// }

// useEffect(()=>{
//     if (isSuccess && data) {
//         toast.success(data?.message|| "course created successfully")
//         navigate("/instructor/course")
//     }
//     if(error){
//         toast.error(error?.data?.message|| " system error failed to show, creation of course failed")
//     }

// },[isSuccess, error])


//   return (
//     <div className='flex-1 mx-10 mt-20'>
//       <div className='mb-4'>
//         <h1 className='font-bold text-xl'>
//             add courses here
//         </h1>
//         <p>
//             Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo voluptates ullam dolorum sunt possimus rerum dolore ex? Necessitatibus cumque, quos, error illo, blanditiis cupiditate sapiente architecto recusandae provident vero consequatur.
//         </p>
//       </div>
//       <div className='space-y-4'>
//         <div >
//             <Label> course </Label>
//             <Input
//             className=""
//             value={title}
//             onChange={(e)=> setTitle(e.target.value)}
//             placeholder="enter your course "
//             ></Input>
//         </div>
//         <div>
//             <Label>category</Label>
//             <Select onValueChange={catchCategory}>
//   <SelectTrigger className="w-[180px]">
//     <SelectValue placeholder="category" />
//   </SelectTrigger>
//   <SelectContent>
//     <SelectGroup>
//       <SelectItem value="programming">programming</SelectItem>
//       <SelectItem value="networking">networking</SelectItem>
//       <SelectItem value="artificial intelligence">artificial intelligence</SelectItem>
//     </SelectGroup>
//   </SelectContent>
// </Select>
//         </div>
//         <div>
//             <Button onClick={()=>navigate(-1)} variant='outline'>Back</Button>
//             <Button onClick={createHandler}>
//             {
//                 isLoading ? 
//                 (<>
//                 <Loader2 className='mr-2 h-4 w-4 animate-spin'/>please wait
//                 </>) :(" Save ")
//             }
//             </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AddCourse














import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AddCourse = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [createCourse, { data, isLoading, isSuccess, error }] =
    useCreateCourseMutation();

  const catchCategory = (categ) => {
    setCategory(categ);
  };

  const createHandler = () => {
    if (!title.trim() || !category) {
      toast.error("Please enter a course title and select a category");
      return;
    }
    createCourse({ title: title.trim(), category });
  };

  useEffect(() => {
    if (isSuccess && data) {
      toast.success(data?.message || "course created successfully");
      navigate("/instructor/course");
    }
    if (error) {
      toast.error(
        error?.data?.message ||
          "system error failed to show, creation of course failed"
      );
    }
  }, [isSuccess, error, data, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="border-b border-yellow-200/60 pb-5">
            <CardTitle className="text-xl font-bold tracking-tight text-zinc-900">
              add courses here
            </CardTitle>
            <CardDescription className="text-zinc-600">
              Start by giving your course a title and choosing a category. You can
              add details, lectures, and pricing right after.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <Label className="text-zinc-700">course</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="enter your course"
                  className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-zinc-700">category</Label>
                <Select value={category} onValueChange={catchCategory}>
                  <SelectTrigger className="w-full max-w-xs border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20">
                    <SelectValue placeholder="category" />
                  </SelectTrigger>
                  <SelectContent className="border-yellow-200 bg-white text-zinc-900">
                    <SelectGroup>
                      <SelectItem value="development">development</SelectItem>
                      <SelectItem value="networking">networking</SelectItem>
                      <SelectItem value="artificial intelligence">
                        artificial intelligence
                      </SelectItem>
                      <SelectItem value="data science">
                        data science
                      </SelectItem>
                      <SelectItem value="hacking">
                        hacking
                      </SelectItem>
                      <SelectItem value="cloud computing">
                        cloud computing
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-yellow-200/60 pt-5">
                <Button
                  type="button"
                  onClick={() => navigate(-1)}
                  variant="outline"
                  className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
                >
                  Back
                </Button>

                <Button
                  type="button"
                  disabled={isLoading}
                  onClick={createHandler}
                  className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      please wait
                    </>
                  ) : (
                    "Save"
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddCourse;