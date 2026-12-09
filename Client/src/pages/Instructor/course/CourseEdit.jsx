// import RichTextEditor from "@/components/RichTextdocument";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   useGetCourseQuery,
//   useToglePublishMutation,
//   useUpdateCoureMutation,
// } from "@/features/api/courseApi";
// import { Loader2 } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const CourseEdit = () => {
//   const navigate = useNavigate();
//   const params = useParams();
//   const courseId = params.courseId;
 

//   const [previewThumbnail, setpreviewThumbnail] = useState("");

//   const {
//     data: getCourseData,
//     isLoading: getCourseIsLoading,
//     isSuccess: getCourseIsSuccess,
//     error: getCourseError, refetch
//   } = useGetCourseQuery(courseId, { refetchOnMountOrArgChange: true });

//   const [input, setInput] = useState({
//     title: "",
//     subTitle: "",
//     description: "",
//     category: "",
//     level: "",
//     price: "",
//     isPublished:false,
//     thumbnail: "",
//   });
//   const course = getCourseData?.course;
//   useEffect(() => {
//     if (course) {
//       setInput({
//         title: course.title,
//         subTitle: course.subTitle,
//         description: course.description || "",
//         category: course.category,
//         level: course.level,
//         price: course.price,
//        isPublished:course.isPublished,
//         thumbnail: "",
//       });
//       setpreviewThumbnail(course.thumbnail);
//       console.log("course description:", course?.description);
//     }
//   }, [course]);

//   const [updateUser, { data, isLoading, isSuccess, error }] =
//     useUpdateCoureMutation();
//   const changeEventHandler = (e) => {
//     const { name, value } = e.target;
//     setInput((prev) => ({ ...prev, [name]: value }));
//   };
//   const toglePublishHandler = () =>{
//     if (input.isPublished===true) {
//       setInput((prev)=>({...prev, isPublished:false}))
//     }
//     else{
//       setInput((prev)=>({...prev, isPublished:true}))
//     }
//   }
//   const handleCategory = (value) => {
//     setInput((prev) => ({ ...prev, category: value }));
//   };
//   const handleLevel = (value) => {
//     setInput((prev) => ({ ...prev, level: value }));
//   };

//   const handlePrice = (e) => {
//     setInput((prev) => ({ ...prev, price: e.target.value }));
//   };

//   const handleThumbnail = (value) => {
//     const file = value.target.files?.[0];
//     if (file) {
//       setInput((prev) => ({ ...prev, thumbnail: file }));
//       const fileReader = new FileReader();
//       fileReader.onloadend = () => {
//         setpreviewThumbnail(fileReader.result);
//       };
//       fileReader.readAsDataURL(file);
//     }
//   };
//   const updateHandler = () => {
//     const formData = new FormData();
//     formData.append("title", input.title);
//     formData.append("subTitle", input.subTitle);
//     formData.append("description", input.description);
//     formData.append("category", input.category);
//     formData.append("level", input.level);
//     formData.append("price", input.price === "" || input.price === undefined ? 0 : Number(input.price));
//     formData.append("isPublished",input.isPublished)
//     formData.append("thumbnail", input.thumbnail);

//     updateUser({ formData, courseId });
    
//     console.log("course description:", course?.description);
//   };
//   // const [
//   //   toglePublish,
//   //   { data: toglePublishData, isSuccess: toglePublishIsSuccess },
//   // ] = useToglePublishMutation();

//   // const toglePublishHandler = async(event) => {
//   //   try {
//   //     const responseTwo = await toglePublish({courseId, query:event})
//   //     if (responseTwo?.data) {
//   //       refetch()
//   //       toast.success(responseTwo?.data?.message)
//   //     }
//   //   } catch (error) {
//   //     console.log(error)
//   //     toast.error(toglePublishData?.message)
//   //   }
//   // };


//   const deleteHandler = ()=>{
    
//   }
//   useEffect(() => {
//     if (isSuccess) {
//       toast.success(data?.message || "course updated successfully");
//       navigate("/instructor/course");
//     }
//     if (error) {
//       toast.error(error?.data?.message || "updation of course failed");
//     }
//   }, [isSuccess, error]);
//   return (
//     <Card>
//       <CardHeader className="flex flex-row justify-between">
//         <div>
//           <CardTitle>Basic course information</CardTitle>
//           <CardDescription>
//             make changes to your courses here and save when you are done
//           </CardDescription>
//         </div>
//         <div className="flex flex-row gap-3">
//           <Button
//             variant="outline"
//             onClick={toglePublishHandler}
//           >
//             {input.isPublished ? "Make private" : "Make public"}
//           </Button>
//           <Button
//           onClick={deleteHandler}
//           >delete course</Button>
//         </div>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-4 mt-5">
//           <div>
//             <Label>Title</Label>
//             <Input
//               name="title"
//               value={input.title}
//               onChange={changeEventHandler}
//             />
//           </div>
//           <div>
//             <Label>SubTitle</Label>
//             <Input
//               name="subTitle"
//               value={input.subTitle}
//               onChange={changeEventHandler}
//             />
//           </div>
//           <div>
//             <Label>Description</Label>
//             <RichTextEditor
//               input={input.description}
//               setInput={(desc) =>
//                 setInput((prev) => ({ ...prev, description: desc }))
//               }
//             />
//           </div>
//           <div className="flex flex-row gap-6">
//             <div>
//               <Label>Select Category: </Label>
//               {/* onValueChange={catchCategory} */}
//               <Select value={input.category} onValueChange={handleCategory}>
//                 <SelectTrigger className="w-[180px]">
//                   <SelectValue placeholder="category" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectGroup>
//                     <SelectItem value="programming">development</SelectItem>
//                     <SelectItem value="networking">networking</SelectItem>
//                     <SelectItem value="artificial intelligence">
//                       artificial intelligence
//                     </SelectItem>
//                     <SelectItem value="hacking">
//                       hacking
//                     </SelectItem>
//                     <SelectItem value="data science">
//                       data science
//                     </SelectItem>
//                     <SelectItem value="cloud computing">
//                       cloud computing
//                     </SelectItem>
//                   </SelectGroup>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div>
//               <Label> select Level</Label>
//               <Select onValueChange={handleLevel} value={input.level}>
//                 <SelectTrigger className="w-[180px]">
//                   <SelectValue placeholder="level" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectGroup>
//                     <SelectItem value="Beginner">Beginner</SelectItem>
//                     <SelectItem value="Intermediate">Intermediate</SelectItem>
//                     <SelectItem value="Advance">Advance</SelectItem>
//                   </SelectGroup>
//                 </SelectContent>
//               </Select>
//             </div>
//             <div>
//               <Label>Price</Label>
//               <Input
//                 value={input?.price}
//                 onChange={handlePrice}
//                 type="number"
//                 placeholder="Rs"
//               />
//             </div>
//           </div>
//           <div className="w-60">
//             <Label>thumbnail</Label>
//             <Input
//               className="w-fit"
//               type="file"
//               accept="image/*"
//               onChange={handleThumbnail}
//             />
//             {previewThumbnail && (
//               <img
//                 src={previewThumbnail}
//                 className="w-60 h-40 object-cover rounded-md"
//               />
//             )}
//           </div>
//         </div>
//         <div className="flex flex-row gap-3 mt-4">
//           <Button onClick={() => navigate("/admin/course")}> cancel</Button>
//           <Button disabled={isLoading} onClick={updateHandler}>
//             {isLoading ? (
//               <>
//                 {" "}
//                 <Loader2 className="animate-spin" /> loading
//               </>
//             ) : (
//               "update"
//             )}
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default CourseEdit;









// import RichTextEditor from "@/components/RichTextdocument";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   useDeleteCourseMutation,
//   useGetCourseQuery,
//   useUpdateCoureMutation,
// } from "@/features/api/courseApi";
// import { Loader2, X } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const CourseEdit = () => {
//   const navigate = useNavigate();
//   const params = useParams();
//   const courseId = params.courseId;
//   const fileInputRef = useRef(null);

//   const [previewThumbnail, setpreviewThumbnail] = useState("");

//   const {
//     data: getCourseData,
//     isLoading: getCourseIsLoading,
//   } = useGetCourseQuery(courseId, { refetchOnMountOrArgChange: true });

//   const [data:deleteData, isLoading:deleteIsLoading] = useDeleteCourseMutation()

//   const [input, setInput] = useState({
//     title: "",
//     subTitle: "",
//     description: "",
//     category: "",
//     level: "",
//     price: "",
//     isPublished: false,
//     thumbnail: null,
//   });

//   const course = getCourseData?.course;

//   useEffect(() => {
//     if (course) {
//       setInput({
//         title: course.title ?? "",
//         subTitle: course.subTitle ?? "",
//         description: course.description ?? "",
//         category: course.category ?? "",
//         level: course.level ?? "",
//         price: course.price ?? "",
//         isPublished: Boolean(course.isPublished),
//         thumbnail: null,
//       });
//       setpreviewThumbnail(course.thumbnail || "");
//     }
//   }, [course]);

//   const [updateUser, { data, isLoading, isSuccess, error }] =
//     useUpdateCoureMutation();

//   const changeEventHandler = (e) => {
//     const { name, value } = e.target;
//     setInput((prev) => ({ ...prev, [name]: value }));
//   };

//   const toglePublishHandler = () => {
//     setInput((prev) => ({ ...prev, isPublished: !prev.isPublished }));
//   };

//   const handleCategory = (value) => {
//     setInput((prev) => ({ ...prev, category: value }));
//   };

//   const handleLevel = (value) => {
//     setInput((prev) => ({ ...prev, level: value }));
//   };

//   const handlePrice = (e) => {
//     setInput((prev) => ({ ...prev, price: e.target.value }));
//   };

//   const handleThumbnail = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setInput((prev) => ({ ...prev, thumbnail: file }));
//       const fileReader = new FileReader();
//       fileReader.onloadend = () => {
//         setpreviewThumbnail(fileReader.result);
//       };
//       fileReader.readAsDataURL(file);
//     }
//   };

//   const clearThumbnailHandler = () => {
//     setpreviewThumbnail("");
//     setInput((prev) => ({ ...prev, thumbnail: null }));
//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//   };

//   const updateHandler = () => {
//     const formData = new FormData();
//     formData.append("title", input.title);
//     formData.append("subTitle", input.subTitle);
//     formData.append("description", input.description);
//     formData.append("category", input.category);
//     formData.append("level", input.level);
//     formData.append(
//       "price",
//       input.price === "" || input.price === undefined ? 0 : Number(input.price)
//     );
//     formData.append("isPublished", input.isPublished);

//     if (input.thumbnail instanceof File) {
//       formData.append("thumbnail", input.thumbnail);
//     } else if (!previewThumbnail) {
//       formData.append("removeThumbnail", "true");
//     }

//     updateUser({ formData, courseId });
//   };

//   const deleteHandler = () => {};

//   useEffect(() => {
//     if (isSuccess) {
//       toast.success(data?.message || "course updated successfully");
//       navigate("/instructor/course");
//     }
//     if (error) {
//       toast.error(error?.data?.message || "updation of course failed");
//     }
//   }, [isSuccess, error, data, navigate]);

//   if (getCourseIsLoading) {
//     return (
//       <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
//         <CardContent className="flex items-center justify-center py-12 text-sm text-zinc-500">
//           <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600" />
//           Loading course details...
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
//       <CardHeader className="flex flex-col gap-4 border-b border-yellow-200/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
//         <div className="space-y-1">
//           <CardTitle className="text-xl font-bold text-zinc-900">
//             Basic course information
//           </CardTitle>
//           <CardDescription className="text-zinc-600">
//             make changes to your courses here and save when you are done
//           </CardDescription>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <Button
//             type="button"
//             variant="outline"
//             onClick={toglePublishHandler}
//             className="border-yellow-300 bg-white font-medium text-green-800 hover:bg-green-50"
//           >
//             {input.isPublished ? "Make private" : "Make public"}
//           </Button>
//           <Button
//             type="button"
//             variant="destructive"
//             onClick={deleteHandler}
//           >
//             delete course
//           </Button>
//         </div>
//       </CardHeader>

//       <CardContent className="pt-6">
//         <div className="space-y-5">
//           <div className="space-y-1.5">
//             <Label className="text-zinc-700">Title</Label>
//             <Input
//               name="title"
//               value={input.title}
//               onChange={changeEventHandler}
//               className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
//             />
//           </div>

//           <div className="space-y-1.5">
//             <Label className="text-zinc-700">SubTitle</Label>
//             <Input
//               name="subTitle"
//               value={input.subTitle}
//               onChange={changeEventHandler}
//               className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
//             />
//           </div>

//           <div className="space-y-1.5">
//             <Label className="text-zinc-700">Description</Label>
//             <div className="rounded-lg border border-zinc-200 bg-white">
//               <RichTextEditor
//                 input={input.description}
//                 setInput={(desc) =>
//                   setInput((prev) => ({ ...prev, description: desc }))
//                 }
//               />
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//             <div className="space-y-1.5">
//               <Label className="text-zinc-700">Select Category</Label>
//               <Select value={input.category} onValueChange={handleCategory}>
//                 <SelectTrigger className="w-full border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20">
//                   <SelectValue placeholder="category" />
//                 </SelectTrigger>
//                 <SelectContent className="border-yellow-200 bg-white text-zinc-900">
//                   <SelectGroup>
//                     <SelectItem value="development">development</SelectItem>
//                     <SelectItem value="networking">networking</SelectItem>
//                     <SelectItem value="artificial intelligence">
//                       artificial intelligence
//                     </SelectItem>
//                     <SelectItem value="hacking">hacking</SelectItem>
//                     <SelectItem value="data science">data science</SelectItem>
//                     <SelectItem value="cloud computing">
//                       cloud computing
//                     </SelectItem>
//                   </SelectGroup>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="space-y-1.5">
//               <Label className="text-zinc-700">Select Level</Label>
//               <Select onValueChange={handleLevel} value={input.level}>
//                 <SelectTrigger className="w-full border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20">
//                   <SelectValue placeholder="level" />
//                 </SelectTrigger>
//                 <SelectContent className="border-yellow-200 bg-white text-zinc-900">
//                   <SelectGroup>
//                     <SelectItem value="Beginner">Beginner</SelectItem>
//                     <SelectItem value="Intermediate">Intermediate</SelectItem>
//                     <SelectItem value="Advance">Advance</SelectItem>
//                   </SelectGroup>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="space-y-1.5">
//               <Label className="text-zinc-700">Price</Label>
//               <Input
//                 value={input.price}
//                 onChange={handlePrice}
//                 type="number"
//                 placeholder="Rs"
//                 className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
//               />
//             </div>
//           </div>

//           <div className="max-w-xs space-y-2">
//             <Label className="text-zinc-700">Thumbnail</Label>
//             <Input
//               ref={fileInputRef}
//               className="w-full cursor-pointer border-zinc-300 bg-white text-zinc-900 file:mr-3 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-1 file:text-xs file:font-medium file:text-green-800 hover:file:bg-green-100"
//               type="file"
//               accept="image/*"
//               onChange={handleThumbnail}
//             />
//             {previewThumbnail ? (
//               <div className="relative mt-2 inline-block w-60">
//                 <img
//                   src={previewThumbnail}
//                   alt="Course thumbnail preview"
//                   className="h-40 w-60 rounded-xl border border-yellow-200/80 object-cover shadow-sm"
//                 />
//                 <button
//                   type="button"
//                   onClick={clearThumbnailHandler}
//                   aria-label="Remove thumbnail"
//                   title="Remove thumbnail"
//                   className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900/75 text-white shadow transition hover:bg-red-600"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               </div>
//             ) : (
//               <p className="text-xs text-zinc-500">
//                 No thumbnail selected. Choose a file above to add one.
//               </p>
//             )}
//           </div>
//         </div>

//         <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-yellow-200/60 pt-5">
//           <Button
//             type="button"
//             variant="outline"
//             onClick={() => navigate("/instructor/course")}
//             className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
//           >
//             cancel
//           </Button>
//           <Button
//             type="button"
//             disabled={isLoading}
//             onClick={updateHandler}
//             className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
//           >
//             {isLoading ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 loading
//               </>
//             ) : (
//               "update"
//             )}
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default CourseEdit;
































































//  deletion of course api added
import RichTextEditor from "@/components/RichTextdocument";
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
import {
  useDeleteCourseMutation,
  useGetCourseQuery,
  useUpdateCoureMutation,
} from "@/features/api/courseApi";
import { Loader2, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseEdit = () => {
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;
  const fileInputRef = useRef(null);

  const [previewThumbnail, setpreviewThumbnail] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const {
    data: getCourseData,
    isLoading: getCourseIsLoading,
  } = useGetCourseQuery(courseId, { refetchOnMountOrArgChange: true });

  const [
    deleteCourse,
    {
      data: deleteData,
      isLoading: deleteIsLoading,
      isSuccess: isDeleteSuccess,
      error: deleteError,
    },
  ] = useDeleteCourseMutation();

  const [input, setInput] = useState({
    title: "",
    subTitle: "",
    description: "",
    category: "",
    level: "",
    price: "",
    isPublished: false,
    thumbnail: null,
  });

  const course = getCourseData?.course;

  useEffect(() => {
    if (course) {
      setInput({
        title: course.title ?? "",
        subTitle: course.subTitle ?? "",
        description: course.description ?? "",
        category: course.category ?? "",
        level: course.level ?? "",
        price: course.price ?? "",
        isPublished: Boolean(course.isPublished),
        thumbnail: null,
      });
      setpreviewThumbnail(course.thumbnail || "");
    }
  }, [course]);

  const [updateUser, { data, isLoading, isSuccess, error }] =
    useUpdateCoureMutation();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({ ...prev, [name]: value }));
  };

  const toglePublishHandler = () => {
    setInput((prev) => ({ ...prev, isPublished: !prev.isPublished }));
  };

  const handleCategory = (value) => {
    setInput((prev) => ({ ...prev, category: value }));
  };

  const handleLevel = (value) => {
    setInput((prev) => ({ ...prev, level: value }));
  };

  const handlePrice = (e) => {
    setInput((prev) => ({ ...prev, price: e.target.value }));
  };

  const handleThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput((prev) => ({ ...prev, thumbnail: file }));
      const fileReader = new FileReader();
      fileReader.onloadend = () => {
        setpreviewThumbnail(fileReader.result);
      };
      fileReader.readAsDataURL(file);
    }
  };

  const clearThumbnailHandler = () => {
    setpreviewThumbnail("");
    setInput((prev) => ({ ...prev, thumbnail: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const updateHandler = () => {
    const formData = new FormData();
    formData.append("title", input.title);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("level", input.level);
    formData.append(
      "price",
      input.price === "" || input.price === undefined ? 0 : Number(input.price)
    );
    formData.append("isPublished", input.isPublished);

    if (input.thumbnail instanceof File) {
      formData.append("thumbnail", input.thumbnail);
    } else if (!previewThumbnail) {
      formData.append("removeThumbnail", "true");
    }

    updateUser({ formData, courseId });
  };

  const deleteHandler = async () => {
    if (!courseId) return;
    await deleteCourse(courseId);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "course updated successfully");
      navigate("/instructor/course");
    }
    if (error) {
      toast.error(error?.data?.message || "updation of course failed");
    }
  }, [isSuccess, error, data, navigate]);

  useEffect(() => {
    if (isDeleteSuccess) {
      toast.success(deleteData?.message || "course deleted successfully");
      navigate("/instructor/course");
    }
    if (deleteError) {
      toast.error(deleteError?.data?.message || "deletion of course failed");
    }
  }, [isDeleteSuccess, deleteError, deleteData, navigate]);

  if (getCourseIsLoading) {
    return (
      <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
        <CardContent className="flex items-center justify-center py-12 text-sm text-zinc-500">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600" />
          Loading course details...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
      <CardHeader className="flex flex-col gap-4 border-b border-yellow-200/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-xl font-bold text-zinc-900">
            Basic course information
          </CardTitle>
          <CardDescription className="text-zinc-600">
            make changes to your courses here and save when you are done
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={toglePublishHandler}
            className="border-yellow-300 bg-white font-medium text-green-800 hover:bg-green-50"
          >
            {input.isPublished ? "Make private" : "Make public"}
          </Button>

          {!confirmDelete ? (
            <Button
              type="button"
              variant="destructive"
              disabled={deleteIsLoading}
              onClick={() => setConfirmDelete(true)}
            >
              delete course
            </Button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5">
              <span className="text-xs font-medium text-red-800">
                Are you sure?
              </span>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                disabled={deleteIsLoading}
                onClick={deleteHandler}
              >
                {deleteIsLoading ? (
                  <>
                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                    deleting...
                  </>
                ) : (
                  "yes, delete"
                )}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={deleteIsLoading}
                onClick={() => setConfirmDelete(false)}
                className="border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100"
              >
                no
              </Button>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <Label className="text-zinc-700">Title</Label>
            <Input
              name="title"
              value={input.title}
              onChange={changeEventHandler}
              className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-zinc-700">SubTitle</Label>
            <Input
              name="subTitle"
              value={input.subTitle}
              onChange={changeEventHandler}
              className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-zinc-700">Description</Label>
            <div className="rounded-lg border border-zinc-200 bg-white">
              <RichTextEditor
                input={input.description}
                setInput={(desc) =>
                  setInput((prev) => ({ ...prev, description: desc }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label className="text-zinc-700">Select Category</Label>
              <Select value={input.category} onValueChange={handleCategory}>
                <SelectTrigger className="w-full border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20">
                  <SelectValue placeholder="category" />
                </SelectTrigger>
                <SelectContent className="border-yellow-200 bg-white text-zinc-900">
                  <SelectGroup>
                    <SelectItem value="development">development</SelectItem>
                    <SelectItem value="networking">networking</SelectItem>
                    <SelectItem value="artificial intelligence">
                      artificial intelligence
                    </SelectItem>
                    <SelectItem value="hacking">hacking</SelectItem>
                    <SelectItem value="data science">data science</SelectItem>
                    <SelectItem value="cloud computing">
                      cloud computing
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-zinc-700">Select Level</Label>
              <Select onValueChange={handleLevel} value={input.level}>
                <SelectTrigger className="w-full border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20">
                  <SelectValue placeholder="level" />
                </SelectTrigger>
                <SelectContent className="border-yellow-200 bg-white text-zinc-900">
                  <SelectGroup>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advance">Advance</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-zinc-700">Price</Label>
              <Input
                value={input.price}
                onChange={handlePrice}
                type="number"
                placeholder="Rs"
                className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              />
            </div>
          </div>

          <div className="max-w-xs space-y-2">
            <Label className="text-zinc-700">Thumbnail</Label>
            <Input
              ref={fileInputRef}
              className="w-full cursor-pointer border-zinc-300 bg-white text-zinc-900 file:mr-3 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-1 file:text-xs file:font-medium file:text-green-800 hover:file:bg-green-100"
              type="file"
              accept="image/*"
              onChange={handleThumbnail}
            />
            {previewThumbnail ? (
              <div className="relative mt-2 inline-block w-60">
                <img
                  src={previewThumbnail}
                  alt="Course thumbnail preview"
                  className="h-40 w-60 rounded-xl border border-yellow-200/80 object-cover shadow-sm"
                />
                <button
                  type="button"
                  onClick={clearThumbnailHandler}
                  aria-label="Remove thumbnail"
                  title="Remove thumbnail"
                  className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900/75 text-white shadow transition hover:bg-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <p className="text-xs text-zinc-500">
                No thumbnail selected. Choose a file above to add one.
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-yellow-200/60 pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/instructor/course")}
            className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
          >
            cancel
          </Button>
          <Button
            type="button"
            disabled={isLoading}
            onClick={updateHandler}
            className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                loading
              </>
            ) : (
              "update"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseEdit;