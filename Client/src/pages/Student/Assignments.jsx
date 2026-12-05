
// import EmptyAssignments from "@/components/EmptyAssignments";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import {
//   useGetAssignmentsQuery,
//   useSubmitAssignmentMutation,
// } from "@/features/api/assignmentApi";
// import { CalendarClock, FileText } from "lucide-react";
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { toast } from "sonner";

// const Assignments = () => {
//   const { courseId } = useParams();
//   const { data, isLoading } = useGetAssignmentsQuery(courseId);
//   const [submitAssignment] = useSubmitAssignmentMutation();
//   const [file, setFile] = useState(null);
//   const [activeAssignmentId, setActiveAssignmentId] = useState(null);

//   const assignments = data?.assignments || [];

//   const submitHandler = async (assignmentId) => {
//     const formData = new FormData()
//     formData.append("file",file)
//     const response = await submitAssignment({ assignmentId, formData });
//     if (response?.error) {
//       toast.error(response.error?.data?.message || "submission failed");
//       return;
//     }
//     toast.success("assignment submitted");
//     setFile(null);
//     setActiveAssignmentId(null);
//   };

//   if (isLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   return (
//     <div className="mt-20 mx-6 md:mx-20 space-y-6">
//       <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
//         <FileText size={28} />
//         Assignments
//       </h1>

//       {assignments.length === 0 ? (
//        <EmptyAssignments />
//       ) : (
//         <div className="space-y-4">
//           {assignments.map((assignment) => {
//             const isPastDeadline = new Date() > new Date(assignment.deadline);
//             return (
//               <Card key={assignment._id}>
//                 <CardHeader>
//                   <CardTitle className="flex items-center justify-between">
//                     {assignment.title}
//                     {isPastDeadline && (
//                       <Badge variant="destructive">Deadline passed</Badge>
//                     )}
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent className="space-y-3">
//                   <p>{assignment.instructions}</p>
//                   <p className="text-sm text-gray-500 flex items-center gap-2">
//                     <CalendarClock size={14} />
//                     Deadline: {new Date(assignment.deadline).toLocaleString()}
//                   </p>

//                   {activeAssignmentId === assignment._id ? (
//                     <div className="flex flex-col sm:flex-row gap-2">
//                       <Input
//                         type="file"
//                         accept=".pdf,.doc,.docx,.ppt,.pptx"
//                         onChange={(e) => setFile(e.target.files[0])}
//                       />
//                       <Button
//                         onClick={() => submitHandler(assignment._id)}
//                         disabled={isPastDeadline}
//                       >
//                         Submit
//                       </Button>
//                     </div>
//                   ) : (
//                     <Button
//                       variant="outline"
//                       disabled={isPastDeadline}
//                       onClick={() => setActiveAssignmentId(assignment._id)}
//                     >
//                       Submit Assignment
//                     </Button>
//                   )}
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Assignments;

















import EmptyAssignments from "@/components/EmptyAssignments";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useGetAssignmentsQuery,
  useSubmitAssignmentMutation,
} from "@/features/api/assignmentApi";
import {
  ArrowLeft,
  CalendarClock,
  FileText,
  Loader2,
  Upload,
} from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const formatDeadline = (dateValue) => {
  if (!dateValue) return "No deadline";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "No deadline" : parsed.toLocaleString();
};

const Assignments = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useGetAssignmentsQuery(courseId);
  const [submitAssignment, { isLoading: submitting }] =
    useSubmitAssignmentMutation();

  const [file, setFile] = useState(null);
  const [activeAssignmentId, setActiveAssignmentId] = useState(null);

  const assignments = Array.isArray(data?.assignments) ? data.assignments : [];

  const openUploadBox = (assignmentId) => {
    setFile(null);
    setActiveAssignmentId(assignmentId);
  };

  const cancelUploadBox = () => {
    setFile(null);
    setActiveAssignmentId(null);
  };

  const submitHandler = async (assignmentId, isPastDeadline) => {
    if (isPastDeadline) {
      toast.error("Deadline has already passed");
      return;
    }
    if (!file) {
      toast.error("Please select a file before submitting");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      await submitAssignment({ assignmentId, formData }).unwrap();
      toast.success("assignment submitted");
      setFile(null);
      setActiveAssignmentId(null);
    } catch (err) {
      toast.error(err?.data?.message || "submission failed");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-center rounded-2xl border border-yellow-200/70 bg-white py-12 text-sm font-medium text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600 dark:text-green-400" />
            Loading...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
              <FileText
                size={28}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              Assignments
            </h1>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
          >
            Back
          </Button>
        </div>

        {assignments.length === 0 ? (
          <EmptyAssignments />
        ) : (
          <div className="space-y-4">
            {assignments.map((assignment) => {
              const deadlineDate = assignment?.deadline
                ? new Date(assignment.deadline)
                : null;
              const isPastDeadline =
                deadlineDate && !Number.isNaN(deadlineDate.getTime())
                  ? new Date() > deadlineDate
                  : false;

              const isUploadingThis = activeAssignmentId === assignment._id;

              return (
                <Card
                  key={assignment._id}
                  className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
                >
                  <CardHeader className="border-b border-yellow-200/60 pb-4 dark:border-zinc-800">
                    <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      <span className="min-w-0 flex-1 break-words">
                        {assignment.title}
                      </span>
                      {isPastDeadline && (
                        <Badge variant="destructive" className="shrink-0">
                          Deadline passed
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-4">
                    {assignment.instructions && (
                      <p className="whitespace-pre-line text-sm text-zinc-700 dark:text-zinc-300">
                        {assignment.instructions}
                      </p>
                    )}

                    <p className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                      <CalendarClock
                        size={15}
                        className="shrink-0 text-green-700 dark:text-green-400"
                      />
                      <span>Deadline: {formatDeadline(assignment.deadline)}</span>
                    </p>

                    {isUploadingThis ? (
                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                        <Input
                          type="file"
                          accept=".pdf,.doc,.docx,.ppt,.pptx"
                          onChange={(e) => setFile(e.target.files?.[0] || null)}
                          className="cursor-pointer border-zinc-300 bg-white text-zinc-900 file:mr-3 file:rounded-md file:border-0 file:bg-green-50 file:px-3 file:py-1 file:text-xs file:font-medium file:text-green-800 hover:file:bg-green-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:file:bg-green-950 dark:file:text-green-300 dark:hover:file:bg-green-900"
                        />
                        <div className="flex shrink-0 items-center gap-2">
                          <Button
                            type="button"
                            disabled={isPastDeadline || submitting || !file}
                            onClick={() =>
                              submitHandler(assignment._id, isPastDeadline)
                            }
                            className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
                          >
                            {submitting ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                              </>
                            ) : (
                              <>
                                <Upload className="mr-2 h-4 w-4" />
                                Submit
                              </>
                            )}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            disabled={submitting}
                            onClick={cancelUploadBox}
                            className="border-yellow-300 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isPastDeadline}
                        onClick={() => openUploadBox(assignment._id)}
                        className="border-yellow-300 bg-yellow-50/70 font-medium text-green-800 hover:border-green-600 hover:bg-green-600 hover:text-white dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-green-300 dark:hover:border-green-600 dark:hover:bg-green-600 dark:hover:text-white"
                      >
                        Submit Assignment
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;