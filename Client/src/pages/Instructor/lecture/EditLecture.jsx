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
// import { Switch } from "@/components/ui/switch";
// import { ArrowLeft, Loader2 } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { NavLink, useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import { toast } from "sonner";
// import { Progress } from "@/components/ui/progress";
// import {
//   useDeleteLectureMutation,
//   useGetLectureQuery,
//   useUpdateLectureMutation,
// } from "@/features/api/courseApi";

// const editLecture = () => {
//   const navigate = useNavigate();
//   const params = useParams();
//   const { courseId, lectureId } = params;
//   const [lectureTitle, setLectureTitle] = useState("");
//   const [isPreviewFree, setIsPreviewFree] = useState(false);
//   const [uploadVideoInfo, setUploadVideoInfo] = useState({});
//   const [mediaProgress, setMediaProgress] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [disableBtn, setDisableBtn] = useState(true);

//   const {
//     data: getLectureData,
//     isLoading: getLectureIsLoading,
//     isSuccess: getLectureIsSuccess,
//     refetch,
//   } = useGetLectureQuery(lectureId);

//   const lecture = getLectureData?.lecture;
//   console.log(lecture);
//   useEffect(() => {
//     if (lecture) {
//       setLectureTitle(lecture.lectureTitle);
//       setIsPreviewFree(lecture.isPreviewFree);
//       // refetch();
//     }
//   }, [lecture]);
//   const [updateLecture, { data, isLoading, isSuccess, error }] =
//     useUpdateLectureMutation();
//   const [
//     deleteLecture,
//     {
//       data: deleteLectureData,
//       isLoading: deleteLectureIsLoading,
//       isSuccess: deleteLectureIsSuccess,
//     },
//   ] = useDeleteLectureMutation();

//   const fileCHangeHandler = async (e) => {
//     const file = e.target.files[0];

//     if (file) {
//       const formData = new FormData();
//       formData.append("file", file);
//       setMediaProgress(true);
//       try {
//         const res = await axios.post(
//           "http://localhost:5000/api/something/media/video",
//           formData,
//           {
//             onUploadProgress: ({ loaded, total }) => {
//               setUploadProgress(Math.round((loaded * 100) / total));
//             },
//           },
//         );

//         if (res.data.success) {
//           console.log("response is : ", res.data);
//           setUploadVideoInfo({
//             lectureUrl: res.data.data.secure_url,
//             publicId: res.data.data.public_id,
//           });
//           setDisableBtn(false);
//           toast.success(res?.data?.message);
//         }
//       } catch (error) {
//         console.log("error from front end upload btn handler: ", error);
//         toast.error(error?.response?.data?.message || "uploading video failed");
//       } finally {
//         setMediaProgress(false);
//       }
//     }
//   };

//   const updateButtonHandler = () => {
//     updateLecture({
//       lectureTitle,
//       videoInfo: uploadVideoInfo,
//       isPreviewFree,
//       courseId,
//       lectureId,
//     });
//   };

//   const removeBtnHandler = async () => {
//     await deleteLecture(lectureId);
//     navigate(-1);
//   };

//   useEffect(() => {
//     if (isSuccess) {
//       toast.success(data?.message);
//     }
//     if (error) {
//       toast.error(error?.data?.message);
//     }
//     if (deleteLectureIsSuccess) {
//       toast.success(deleteLectureData?.message);
//     }
//   }, [isSuccess, error, deleteLectureIsSuccess]);
//   const videoSrc = uploadVideoInfo.lectureUrl || lecture?.lectureUrl;
//   return (
//     <>
//       <div className="mt-20">
//         <div>
//           <NavLink>
//             <button onClick={() => navigate(-1)}>
//               <ArrowLeft />
//             </button>
//           </NavLink>
//           <h1 className=" font-bold text-xl">update your lecture</h1>
//         </div>
//         <div>
//           <Card>
//             <CardHeader>
//               <div className="p-4">
//                 <CardTitle>
//                   edit lexture
//                   <CardDescription>edit lecture and click save</CardDescription>
//                 </CardTitle>
//               </div>
//               <div>
//                 <Button
//                   className="bg-red-500 hover:bg-red-700"
//                   onClick={removeBtnHandler}
//                   disabled={deleteLectureIsLoading}
//                 >
//                   {deleteLectureIsLoading ? (
//                     <>
//                       <Loader2 className="w-4 h-4 animate-spin" />
//                       ...removing
//                     </>
//                   ) : (
//                     " Remove lecture"
//                   )}
//                 </Button>
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               <div>
//                 <Label>Title</Label>

//                 <Input
//                   type="text"
//                   // placeholder="title your lecture"
//                   value={lectureTitle}
//                   onChange={(e) => setLectureTitle(e.target.value)}
//                 />
//               </div>
//               <div>
//                 <Label> upload video</Label>
//                 <Input
//                   type="file"
//                   accept="video/*"
//                   className="w-fit"
//                   onChange={fileCHangeHandler}
//                 />
//               </div>
//               <div>
//                 {videoSrc && (
//                   <video key={videoSrc} width="300" controls>
//                     <source src={videoSrc} type="video/mp4" />
//                   </video>
//                 )}
//               </div>
//               <div className="flex flex-row">
//                 <div className="flex items-center space-x-2 ">
//                   <Label htmlFor="airplane-mode">Preview Free ?</Label>
//                   <Switch
//                     id="airplane-mode"
//                     checked={isPreviewFree}
//                     onCheckedChange={setIsPreviewFree}
//                   />
//                 </div>
//               </div>
//               {mediaProgress && (
//                 <div className="py-4">
//                   <Progress value={uploadProgress} />

//                   {uploadProgress < 100 ? (
//                     <h1>{uploadProgress}% Uploading...</h1>
//                   ) : (
//                     <h1>Processing video...</h1>
//                   )}
//                 </div>
//               )}
//               <div>
//                 <Button disabled={isLoading} onClick={updateButtonHandler}>
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="h-4 w-4 animate-spin" />
//                       ...updating
//                     </>
//                   ) : (
//                     "update lecture"
//                   )}
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </>
//   );
// };

// export default editLecture;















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
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import {
  useDeleteLectureMutation,
  useGetLectureQuery,
  useUpdateLectureMutation,
} from "@/features/api/courseApi";

const EditLecture = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { courseId, lectureId } = params;

  const [lectureTitle, setLectureTitle] = useState("");
  const [isPreviewFree, setIsPreviewFree] = useState(false);
  const [uploadVideoInfo, setUploadVideoInfo] = useState({});
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const { data: getLectureData, isLoading: getLectureIsLoading } =
    useGetLectureQuery(lectureId);

  const lecture = getLectureData?.lecture;

  useEffect(() => {
    if (lecture) {
      setLectureTitle(lecture.lectureTitle ?? "");
      setIsPreviewFree(Boolean(lecture.isPreviewFree));
    }
  }, [lecture]);

  const [updateLecture, { data, isLoading, isSuccess, error }] =
    useUpdateLectureMutation();

  const [
    deleteLecture,
    {
      data: deleteLectureData,
      isLoading: deleteLectureIsLoading,
      isSuccess: deleteLectureIsSuccess,
    },
  ] = useDeleteLectureMutation();

  const fileCHangeHandler = async (e) => {
    const file = e.target.files?.[0];

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      setMediaProgress(true);
      setUploadProgress(0);

      try {
        const res = await axios.post(
          "http://localhost:5000/api/something/media/video",
          formData,
          {
            onUploadProgress: ({ loaded, total }) => {
              if (total) {
                setUploadProgress(Math.round((loaded * 100) / total));
              }
            },
          }
        );

        if (res.data?.success) {
          setUploadVideoInfo({
            lectureUrl: res.data.data.secure_url,
            publicId: res.data.data.public_id,
          });
          toast.success(res?.data?.message || "Video uploaded");
        }
      } catch (err) {
        console.log("error from front end upload btn handler:", err);
        toast.error(err?.response?.data?.message || "uploading video failed");
      } finally {
        setMediaProgress(false);
      }
    }
  };

  const updateButtonHandler = () => {
    updateLecture({
      lectureTitle,
      videoInfo: uploadVideoInfo,
      isPreviewFree,
      courseId,
      lectureId,
    });
  };

  const removeBtnHandler = async () => {
    await deleteLecture(lectureId);
    navigate(-1);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Lecture updated");
    }
    if (error) {
      toast.error(error?.data?.message || "Failed to update lecture");
    }
    if (deleteLectureIsSuccess) {
      toast.success(deleteLectureData?.message || "Lecture removed");
    }
  }, [isSuccess, error, deleteLectureIsSuccess, data, deleteLectureData]);

  const videoSrc = uploadVideoInfo.lectureUrl || lecture?.lectureUrl;

  if (getLectureIsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-center rounded-2xl border border-yellow-200/70 bg-white py-12 text-sm text-zinc-500 shadow-sm">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600" />
            Loading lecture...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-xl font-bold tracking-tight text-zinc-900">
            update your lecture
          </h1>
        </div>

        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="flex flex-col gap-4 border-b border-yellow-200/60 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl font-bold text-zinc-900">
                edit lecture
              </CardTitle>
              <CardDescription className="text-zinc-600">
                edit lecture and click save
              </CardDescription>
            </div>

            <Button
              type="button"
              variant="destructive"
              onClick={removeBtnHandler}
              disabled={deleteLectureIsLoading}
            >
              {deleteLectureIsLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ...removing
                </>
              ) : (
                "Remove lecture"
              )}
            </Button>
          </CardHeader>

          <CardContent className="space-y-6 pt-6">
            <div className="space-y-1.5">
              <Label className="text-zinc-700">Title</Label>
              <Input
                type="text"
                value={lectureTitle}
                onChange={(e) => setLectureTitle(e.target.value)}
                className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-zinc-700">upload video</Label>
              <Input
                type="file"
                accept="video/*"
                className="w-full max-w-sm cursor-pointer border-zinc-300 bg-white text-zinc-900 file:mr-3 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-1 file:text-xs file:font-medium file:text-green-800 hover:file:bg-green-100"
                onChange={fileCHangeHandler}
              />
            </div>

            {videoSrc && (
              <div className="overflow-hidden rounded-xl border border-yellow-200/80 bg-zinc-950 p-2 w-fit">
                <video
                  key={videoSrc}
                  width="320"
                  controls
                  className="rounded-lg"
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
              </div>
            )}

            <div className="flex items-center space-x-3">
              <Switch
                id="preview-free"
                checked={isPreviewFree}
                onCheckedChange={setIsPreviewFree}
                className="data-[state=checked]:bg-green-600"
              />
              <Label
                htmlFor="preview-free"
                className="cursor-pointer text-sm font-medium text-zinc-700"
              >
                Preview Free ?
              </Label>
            </div>

            {mediaProgress && (
              <div className="space-y-2 rounded-xl border border-yellow-200/70 bg-green-50/50 p-4">
                <Progress
                  value={uploadProgress}
                  className="h-2 bg-green-100 [&>div]:bg-green-600"
                />
                <p className="text-sm font-medium text-zinc-700">
                  {uploadProgress < 100
                    ? `${uploadProgress}% Uploading...`
                    : "Processing video..."}
                </p>
              </div>
            )}

            <div className="border-t border-yellow-200/60 pt-5">
              <Button
                type="button"
                disabled={isLoading || mediaProgress}
                onClick={updateButtonHandler}
                className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ...updating
                  </>
                ) : (
                  "update lecture"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EditLecture;