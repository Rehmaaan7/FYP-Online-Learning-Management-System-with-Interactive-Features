// import LoadingScreen from "@/components/LoadingScreen";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import {
//   useGetCourseProgressQuery,
//   useMarkCompletedMutation,
//   useMarkInCompletedMutation,
//   useUpdateProgressMutation,
// } from "@/features/api/progressApi";
// import { Check, CheckCircle, PlayCircle } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import ReactPlayer from "react-player";
// import { useParams } from "react-router-dom";
// import { toast } from "sonner";

// const CourseProgress = () => {
//   const { courseId } = useParams();
//   const [currentLecture, setCurrentLecture] = useState(null);

//   const { data, isLoading, isError, isSuccess, refetch } =
//     useGetCourseProgressQuery(courseId);
//   const [
//     updateProgress,
//     { data: updateProgressData, isSuccess: updateProgressIsSuccess },
//   ] = useUpdateProgressMutation();
//   const [
//     markCompleted,
//     { data: markCompletedData, isSuccess: markCompletedIsSuccess },
//   ] = useMarkCompletedMutation();
//   const [
//     markInCompleted,
//     { data: markInCompletedData, isSuccess: markInCompletedIsSuccess },
//   ] = useMarkInCompletedMutation();
//   useEffect(() => {
//     if (markCompletedIsSuccess) {
//       toast.success(markCompletedData.message);
//     }
//     if (markInCompletedIsSuccess) {
//       toast.success("course and lectures previous state restored");
//     }
//   }, [markCompletedIsSuccess, markInCompletedIsSuccess]);
//   if (isLoading) {
//     return <LoadingScreen />;
//   }
//   const { courseData, lectureProgress, completed } = data?.data || {};

//   const initialLecture =
//     currentLecture || (courseData?.lectures && courseData?.lectures[0]);

//   const lectureCompleted = (lectureId) => {
//     return lectureProgress?.some((progress) => {
//       return progress?.lectureId === lectureId && progress?.viewed;
//     });
//   };
//   const selectLectureHandler = (lecture) => {
//     setCurrentLecture(lecture);
//   };
//   const lectureProgressHandler = async (lectureId) => {
//     await updateProgress({ courseId, lectureId });

//     refetch();
//   };

//   const markCompletedHandler = async () => {
//     const res = await markCompleted(courseId);
//     console.log(res);
//     refetch();
//   };

//   const markInCompletedHandler = async () => {
//     await markInCompleted(courseId);

//     refetch();
//   };

//   return (
//     <div className="mt-20 mx-20">
//       <div className="flex justify-between flex-row gap-10 ">
//         <h1 className="font-bold text-4xl italic">{courseData?.title} </h1>
//         <Button
//           variant="outline"
//           onClick={completed ? markInCompletedHandler : markCompletedHandler}
//         >
//           {completed ? (
//             "Restore Previous"
//           ) : (
//             <div className="flex flex-row gap-4 m-2">
//               <CheckCircle className="text-green-800" />
//               <span>Mark Completed All</span>
//             </div>
//           )}
//         </Button>
//       </div>
//       <div className="flex flex-row justify-between gap-10 border-t mt-10">
//         <div className=" w-4/3 md:w-4/3 h-fit shadow-lg border-t flex flex-col m-auto">
//           {!initialLecture?.lectureUrl ? (
//             <p className="text-white">Loading video...</p>
//           ) : (
//             <video
//               src={currentLecture?.lectureUrl || initialLecture?.lectureUrl}
//               type="video/mp4"
//               width={"100%"}
//               height={"100%"}
//               controls={true}
//               //         onPlay={() =>
//               // lectureProgressHandler(currentLecture?._id || initialLecture?._id)
//               // }

//               onPlay={() =>
//                 lectureProgressHandler(
//                   currentLecture?._id || initialLecture?._id,
//                 )
//               }
//             ></video>

//             // <ReactPlayer width="100%" height="100%" controls={true}
//             // onPlay={()=>lectureProgressHandler(currentLecture?._id || initialLecture?._id)}
//             // >
//             //   <source src={initialLecture?.lectureUrl} type="video/mp4" />
//             // </ReactPlayer>
//           )}
//           <h1 className="mt-5 text-xl font-bold m-4">
//             Lecture-{0 + 1}-{initialLecture?.lectureTitle}
//           </h1>
//         </div>
//         <div className="w-full md:w-2/3 h-fit border-l ">
//           <h2 className="m-8 font-bold ">Lectures </h2>
//           <div>
//             {courseData?.lectures?.map((lecture, indx) => (
//               <Card
//                 key={indx}
//                 className={`m-3 trnsition transform hover:bg-gray-300 hover:cursor-pointer ${lecture?._id === currentLecture?._id ? "bg-gray-400" : ""}`}
//                 onClick={() => selectLectureHandler(lecture)}
//               >
//                 <CardContent
//                   className={"flex items-center justify-between gap-10"}
//                 >
//                   <div className="flex flex-row gap-4">
//                     {lectureCompleted(lecture._id) ? (
//                       <CheckCircle className="text-green-500" />
//                     ) : (
//                       <PlayCircle className="text-gray-800" />
//                     )}
//                     <div>
//                       <CardTitle className={"text-lg font-medium"}>
//                         {" "}
//                         {lecture?.lectureTitle}
//                       </CardTitle>
//                     </div>
//                   </div>
//                   {lectureCompleted(lecture?._id) && (
//                     <Badge className={"bg-blue-200 text-blue-700"}>
//                       {" "}
//                       viewed
//                     </Badge>
//                   )}
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CourseProgress;















import LoadingScreen from "@/components/LoadingScreen";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  useGetCourseProgressQuery,
  useMarkCompletedMutation,
  useMarkInCompletedMutation,
  useUpdateProgressMutation,
} from "@/features/api/progressApi";
import { ArrowLeft, CheckCircle, PlayCircle, RotateCcw } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseProgress = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [currentLecture, setCurrentLecture] = useState(null);

  const { data, isLoading, isError, refetch } =
    useGetCourseProgressQuery(courseId);

  const [updateProgress] = useUpdateProgressMutation();
  const [
    markCompleted,
    {
      data: markCompletedData,
      isLoading: markingCompleted,
      isSuccess: markCompletedIsSuccess,
    },
  ] = useMarkCompletedMutation();
  const [
    markInCompleted,
    {
      isLoading: markingInCompleted,
      isSuccess: markInCompletedIsSuccess,
    },
  ] = useMarkInCompletedMutation();

  useEffect(() => {
    if (markCompletedIsSuccess) {
      toast.success(markCompletedData?.message || "Course marked as completed");
    }
    if (markInCompletedIsSuccess) {
      toast.success("course and lectures previous state restored");
    }
  }, [markCompletedIsSuccess, markInCompletedIsSuccess, markCompletedData]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <CardContent className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
              <p className="text-base font-semibold text-red-600 dark:text-red-400">
                Failed to load course progress.
              </p>
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(-1)}
                  className="border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={refetch}
                  className="bg-green-600 font-semibold text-white hover:bg-green-700 dark:hover:bg-green-500"
                >
                  Retry
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const { courseData, lectureProgress, completed } = data?.data || {};
  const lectures = Array.isArray(courseData?.lectures)
    ? courseData.lectures
    : [];

  const activeLecture = currentLecture || lectures[0] || null;
  const activeIndex = activeLecture
    ? lectures.findIndex((item) => item?._id === activeLecture?._id)
    : -1;

  const lectureCompleted = (lectureId) => {
    return lectureProgress?.some(
      (progress) => progress?.lectureId === lectureId && progress?.viewed
    );
  };

  const selectLectureHandler = (lecture) => {
    setCurrentLecture(lecture);
  };

  const lectureProgressHandler = async (lectureId) => {
    if (!lectureId) return;
    try {
      await updateProgress({ courseId, lectureId }).unwrap();
      refetch();
    } catch {
      // Avoid interrupting playback if progress sync fails
    }
  };

  const markCompletedHandler = async () => {
    try {
      await markCompleted(courseId).unwrap();
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to mark course completed");
    }
  };

  const markInCompletedHandler = async () => {
    try {
      await markInCompleted(courseId).unwrap();
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to restore course state");
    }
  };

  const isTogglingCompletion = markingCompleted || markingInCompleted;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="shrink-0 border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>

            <h1 className="truncate text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl lg:text-3xl">
              {courseData?.title || "Course Progress"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
            <Button
              type="button"
              variant="outline"
              disabled={isTogglingCompletion}
              onClick={
                completed ? markInCompletedHandler : markCompletedHandler
              }
              className="border-yellow-300 bg-yellow-50/70 font-medium text-green-800 hover:border-green-600 hover:bg-green-600 hover:text-white dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-green-300 dark:hover:border-green-600 dark:hover:bg-green-600 dark:hover:text-white"
            >
              {completed ? (
                <span className="inline-flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  <span>Restore Previous</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-700 dark:text-green-400" />
                  <span>Mark Completed All</span>
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Main Video & Lecture Playlist */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Video Player Column */}
          <div className="min-w-0 flex-1 overflow-hidden rounded-2xl border border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="aspect-video w-full bg-zinc-950">
              {!activeLecture?.lectureUrl ? (
                <div className="flex h-full w-full items-center justify-center px-4 text-sm font-medium text-zinc-400">
                  No video available for this lecture.
                </div>
              ) : (
                <video
                  key={activeLecture._id}
                  src={activeLecture.lectureUrl}
                  controls
                  className="h-full w-full object-contain"
                  onPlay={() => lectureProgressHandler(activeLecture._id)}
                />
              )}
            </div>

            <div className="border-t border-yellow-200/60 p-4 dark:border-zinc-800 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-400">
                Lecture {activeIndex >= 0 ? activeIndex + 1 : 1}
              </p>
              <h2 className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100 sm:text-xl">
                {activeLecture?.lectureTitle || "Select a lecture"}
              </h2>
            </div>
          </div>

          {/* Lectures Sidebar / List */}
          <aside className="w-full shrink-0 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:w-96 sm:p-5">
            <div className="mb-4 flex items-center justify-between border-b border-yellow-200/60 pb-3 dark:border-zinc-800">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 sm:text-lg">
                Lectures
              </h2>
              <span className="rounded-full bg-yellow-100/80 px-2.5 py-0.5 text-xs font-semibold text-green-800 dark:bg-zinc-800 dark:text-yellow-300">
                {lectures.length}
              </span>
            </div>

            {lectures.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No lectures available yet.
              </p>
            ) : (
              <div className="space-y-2.5">
                {lectures.map((lecture, indx) => {
                  const isActive = activeLecture?._id === lecture?._id;
                  const isViewed = lectureCompleted(lecture?._id);

                  return (
                    <Card
                      key={lecture?._id || indx}
                      onClick={() => selectLectureHandler(lecture)}
                      className={`cursor-pointer rounded-xl border transition-all duration-150 ${
                        isActive
                          ? "border-green-600 bg-green-50/90 shadow-sm dark:border-green-500 dark:bg-green-950/60"
                          : "border-yellow-200/60 bg-white hover:border-green-400 hover:bg-green-50/40 dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-green-600 dark:hover:bg-zinc-800/70"
                      }`}
                    >
                      <CardContent className="flex items-center justify-between gap-3 p-3.5">
                        <div className="flex min-w-0 items-center gap-3">
                          {isViewed ? (
                            <CheckCircle className="h-5 w-5 shrink-0 text-green-600 dark:text-green-400" />
                          ) : (
                            <PlayCircle className="h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                          )}
                          <CardTitle className="line-clamp-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {indx + 1}. {lecture?.lectureTitle}
                          </CardTitle>
                        </div>

                        {isViewed && (
                          <Badge className="shrink-0 bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-950">
                            viewed
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CourseProgress;