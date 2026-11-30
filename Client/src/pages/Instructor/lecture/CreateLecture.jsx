// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   useCreateLectureMutation,
//   useGetLecturesQuery,
// } from "@/features/api/courseApi";
// import { Loader2 } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";
// import Lectures from "./Lectures";

// const CreateLecture = () => {
//   const [lectureTitle, setLectureTitle] = useState("");
//   const navigate = useNavigate();
//   const params = useParams();
//   const courseId = params.courseId;

//   const [CreateLecture, { data, isLoading, isSuccess, error }] =
//     useCreateLectureMutation();

//   const createLectureHandler = () => {
//     CreateLecture({ lectureTitle, courseId });
//   };
  
//   const {
//     data: getLecturesData,
//     isLoading: getLecturesIsLoading,
//     isSuccess: getLecturesIsSuccess,
//     error: getLecturesError,
//     refetch
//   } = useGetLecturesQuery(courseId);


//   useEffect(() => {
//     if (isSuccess) {
//       refetch();
//       toast.success(data?.message || "lecture created successfully");
//     }
//     if (error) {
//       toast.error(error?.data?.message || "lecture creation failed");
//     }
//   }, [isSuccess, error]);

//   return (
//     <div className="flex-1 mx-10 mt-20">
//       <div className="mb-4">
//         <h1 className="font-bold text-xl">add Lectures here</h1>
//         <p>
//           Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo
//           voluptates ullam dolorum sunt possimus rerum dolore ex? Necessitatibus
//           cumque, quos, error illo, blanditiis cupiditate sapiente architecto
//           recusandae provident vero consequatur.
//         </p>
//       </div>
//       <div className="space-y-4">
//         <div>
//           <Label> Lecture Title : </Label>
//           <Input
//             value={lectureTitle}
//             onChange={(e) => setLectureTitle(e.target.value)}
//             placeholder="enter your lecture title"
//           ></Input>
//         </div>

//         <div className="flex gap-4">
//           <Button onClick={() => navigate(-1)} variant="outline">
//             Back
//           </Button>
//           <Button disabled={isLoading} onClick={createLectureHandler}>
//             {isLoading ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 please wait
//               </>
//             ) : (
//               " create lecture "
//             )}
//           </Button>
//         </div>
//         <div>
//           {getLecturesError ? (
//             <h1> failed to load lectures</h1>
//           ) : getLecturesIsLoading ? (
//             <div>
//               {" "}
//               <Loader2 className="animmate-spin" />
//               ...please wait{" "}
//             </div>
//           ) : getLecturesData.lectures.length === 0 ? (<h1> no lectures added yet </h1>) : (
//            getLecturesData.lectures.map((lecture, index)=>(
//              <Lectures key={lecture._id} index={index} lecture={lecture} />
//            ))
//           )
//           }
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateLecture;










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
  useCreateLectureMutation,
  useGetLecturesQuery,
} from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import Lectures from "./Lectures";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const courseId = params.courseId;

  const [CreateLecture, { data, isLoading, isSuccess, error }] =
    useCreateLectureMutation();

  const {
    data: getLecturesData,
    isLoading: getLecturesIsLoading,
    error: getLecturesError,
    refetch,
  } = useGetLecturesQuery(courseId);

  const lectures = Array.isArray(getLecturesData?.lectures)
    ? getLecturesData.lectures
    : [];

  const createLectureHandler = () => {
    if (!lectureTitle.trim()) {
      toast.error("Please enter a lecture title");
      return;
    }
    CreateLecture({ lectureTitle: lectureTitle.trim(), courseId });
  };

  useEffect(() => {
    if (isSuccess) {
      setLectureTitle("");
      refetch();
      toast.success(data?.message || "lecture created successfully");
    }
    if (error) {
      toast.error(error?.data?.message || "lecture creation failed");
    }
  }, [isSuccess, error, data, refetch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="border-b border-yellow-200/60 pb-5">
            <CardTitle className="text-xl font-bold tracking-tight text-zinc-900">
              add Lectures here
            </CardTitle>
            <CardDescription className="text-zinc-600">
              Create lectures for this course, then edit each lecture to upload
              videos or enable free previews.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <Label className="text-zinc-700">Lecture Title :</Label>
                <Input
                  value={lectureTitle}
                  onChange={(e) => setLectureTitle(e.target.value)}
                  placeholder="enter your lecture title"
                  className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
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
                  onClick={createLectureHandler}
                  className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      please wait
                    </>
                  ) : (
                    "create lecture"
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="border-b border-yellow-200/60 pb-4">
            <CardTitle className="text-lg font-bold text-zinc-900">
              Course Lectures
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-5">
            {getLecturesError ? (
              <p className="text-sm font-medium text-red-600">
                failed to load lectures
              </p>
            ) : getLecturesIsLoading ? (
              <div className="flex items-center gap-2 text-sm text-zinc-600">
                <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                <span>...please wait</span>
              </div>
            ) : lectures.length === 0 ? (
              <p className="text-sm text-zinc-500">no lectures added yet</p>
            ) : (
              <div className="space-y-3">
                {lectures.map((lecture, index) => (
                  <Lectures
                    key={lecture._id}
                    index={index}
                    lecture={lecture}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateLecture;