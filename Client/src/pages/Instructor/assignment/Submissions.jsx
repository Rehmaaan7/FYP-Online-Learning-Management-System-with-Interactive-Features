// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   useGetSubmissionsQuery,
//   useGradeSubmissionMutation,
// } from "@/features/api/assignmentApi";
// import { ArrowLeft, FileText, Loader2 } from "lucide-react";
// import React, { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const formatSubmittedDate = (dateValue) => {
//   if (!dateValue) return "N/A";
//   const parsed = new Date(dateValue);
//   return Number.isNaN(parsed.getTime()) ? "N/A" : parsed.toLocaleString();
// };

// const Submissions = () => {
//   const { assignmentId } = useParams();
//   const navigate = useNavigate();

//   const { data, isLoading, refetch } = useGetSubmissionsQuery(assignmentId);
//   const [gradeSubmission, { isLoading: saving }] =
//     useGradeSubmissionMutation();

//   const [drafts, setDrafts] = useState({});

//   const submissions = Array.isArray(data?.submittedAssignments)
//     ? data.submittedAssignments
//     : [];

//   const updateDraft = (submissionId, field, value, fallbackValue = "") => {
//     setDrafts((prev) => {
//       const existing = prev[submissionId] || {};
//       return {
//         ...prev,
//         [submissionId]: {
//           grade: existing.grade !== undefined ? existing.grade : fallbackValue,
//           feedback:
//             existing.feedback !== undefined ? existing.feedback : "",
//           ...existing,
//           [field]: value,
//         },
//       };
//     });
//   };

//   const saveResult = async (submission) => {
//     const submissionId = submission._id;
//     const draft = drafts[submissionId] || {};
//     const rawGrade =
//       draft.grade !== undefined ? draft.grade : (submission.grade ?? "");
//     const rawFeedback =
//       draft.feedback !== undefined
//         ? draft.feedback
//         : (submission.feedback ?? "");

//     try {
//       await gradeSubmission({
//         submissionId,
//         grade: rawGrade === "" ? null : Number(rawGrade),
//         feedback: rawFeedback,
//       }).unwrap();

//       toast.success("marks saved");
//       refetch();
//     } catch (err) {
//       toast.error(err?.data?.message || "Failed to save marks");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
//       <div className="mx-auto max-w-4xl space-y-6">
//         <div className="flex flex-wrap items-center justify-between gap-4">
//           <div className="flex items-center gap-3">
//             <Button
//               type="button"
//               variant="outline"
//               size="icon"
//               onClick={() => navigate(-1)}
//               className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
//               aria-label="Go back"
//             >
//               <ArrowLeft className="h-4 w-4" />
//             </Button>
//             <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900">
//               <FileText size={24} className="text-green-700" />
//               Submissions
//             </h1>
//           </div>

//           <Button
//             type="button"
//             variant="outline"
//             onClick={() => navigate(-1)}
//             className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
//           >
//             Back
//           </Button>
//         </div>

//         {isLoading ? (
//           <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
//             <CardContent className="flex items-center gap-2 py-8 text-sm text-zinc-500">
//               <Loader2 className="h-4 w-4 animate-spin text-green-600" />
//               Loading submissions...
//             </CardContent>
//           </Card>
//         ) : submissions.length === 0 ? (
//           <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
//             <CardContent className="py-8 text-center text-sm text-zinc-500">
//               No submissions yet.
//             </CardContent>
//           </Card>
//         ) : (
//           <div className="space-y-4">
//             {submissions.map((submission) => {
//               const draft = drafts[submission._id] || {};
//               const gradeValue =
//                 draft.grade !== undefined
//                   ? draft.grade
//                   : (submission.grade ?? "");
//               const feedbackValue =
//                 draft.feedback !== undefined
//                   ? draft.feedback
//                   : (submission.feedback ?? "");

//               return (
//                 <Card
//                   key={submission._id}
//                   className="rounded-2xl border-yellow-200/70 bg-white shadow-sm"
//                 >
//                   <CardHeader className="border-b border-yellow-200/60 pb-4">
//                     <CardTitle className="flex items-center justify-between gap-4 text-base text-zinc-900">
//                       <span className="truncate">
//                         {submission.studentId?.name || "Student"}
//                       </span>
//                       {submission.grade != null && (
//                         <Badge className="shrink-0 bg-green-100 text-green-800 hover:bg-green-100">
//                           {submission.grade} / 100
//                         </Badge>
//                       )}
//                     </CardTitle>
//                   </CardHeader>

//                   <CardContent className="space-y-4 pt-4">
//                     {submission.fileUrl ? (
//                       <a
//                         href={submission.fileUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="inline-block text-sm font-medium text-green-700 underline hover:text-green-900"
//                       >
//                         View submitted file
//                       </a>
//                     ) : (
//                       <p className="text-sm text-zinc-500">
//                         No file attached
//                       </p>
//                     )}

//                     <p className="text-xs text-zinc-500">
//                       Submitted: {formatSubmittedDate(submission.submittedAt)}
//                     </p>

//                     <div className="grid grid-cols-1 gap-3 sm:grid-cols-[140px_1fr]">
//                       <Input
//                         type="number"
//                         min={0}
//                         max={100}
//                         placeholder="marks"
//                         value={gradeValue}
//                         onChange={(e) =>
//                           updateDraft(
//                             submission._id,
//                             "grade",
//                             e.target.value,
//                             submission.grade ?? ""
//                           )
//                         }
//                         className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
//                       />
//                       <Textarea
//                         placeholder="Feedback"
//                         value={feedbackValue}
//                         onChange={(e) =>
//                           updateDraft(
//                             submission._id,
//                             "feedback",
//                             e.target.value,
//                             submission.grade ?? ""
//                           )
//                         }
//                         className="min-h-[84px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
//                       />
//                     </div>

//                     <Button
//                       type="button"
//                       disabled={saving}
//                       onClick={() => saveResult(submission)}
//                       className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
//                     >
//                       {saving ? (
//                         <>
//                           <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                           Saving...
//                         </>
//                       ) : (
//                         "Save Result"
//                       )}
//                     </Button>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Submissions;















import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetSubmissionsQuery,
  useGradeSubmissionMutation,
} from "@/features/api/assignmentApi";
import { ArrowLeft, ExternalLink, FileText, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const formatSubmittedDate = (dateValue) => {
  if (!dateValue) return "N/A";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "N/A" : parsed.toLocaleString();
};

const Submissions = () => {
  const { assignmentId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, refetch } = useGetSubmissionsQuery(assignmentId);
  const [gradeSubmission] = useGradeSubmissionMutation();

  const [drafts, setDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);

  const submissions = Array.isArray(data?.submittedAssignments)
    ? data.submittedAssignments
    : [];

  const updateDraft = (submissionId, field, value, fallbackGrade = "") => {
    setDrafts((prev) => {
      const existing = prev[submissionId] || {};
      return {
        ...prev,
        [submissionId]: {
          grade: existing.grade !== undefined ? existing.grade : fallbackGrade,
          feedback: existing.feedback !== undefined ? existing.feedback : "",
          ...existing,
          [field]: value,
        },
      };
    });
  };

  const saveResult = async (submission) => {
    const submissionId = submission._id;
    const draft = drafts[submissionId] || {};
    const rawGrade =
      draft.grade !== undefined ? draft.grade : (submission.grade ?? "");
    const rawFeedback =
      draft.feedback !== undefined
        ? draft.feedback
        : (submission.feedback ?? "");

    setSavingId(submissionId);
    try {
      await gradeSubmission({
        submissionId,
        grade: rawGrade === "" ? null : Number(rawGrade),
        feedback: rawFeedback,
      }).unwrap();

      toast.success("marks saved");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to save marks");
    } finally {
      setSavingId(null);
    }
  };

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
              className="shrink-0 border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
              <FileText
                size={26}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              Submissions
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

        {isLoading ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <CardContent className="flex items-center gap-2 py-8 text-sm text-zinc-500 dark:text-zinc-400">
              <Loader2 className="h-4 w-4 animate-spin text-green-600 dark:text-green-400" />
              Loading submissions...
            </CardContent>
          </Card>
        ) : submissions.length === 0 ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <CardContent className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No submissions yet.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => {
              const draft = drafts[submission._id] || {};
              const gradeValue =
                draft.grade !== undefined
                  ? draft.grade
                  : (submission.grade ?? "");
              const feedbackValue =
                draft.feedback !== undefined
                  ? draft.feedback
                  : (submission.feedback ?? "");
              const isSavingThis = savingId === submission._id;

              return (
                <Card
                  key={submission._id}
                  className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
                >
                  <CardHeader className="border-b border-yellow-200/60 pb-4 dark:border-zinc-800">
                    <CardTitle className="flex flex-wrap items-center justify-between gap-3 text-base font-bold text-zinc-900 dark:text-zinc-100">
                      <span className="min-w-0 flex-1 truncate">
                        {submission.studentId?.name || "Student"}
                      </span>
                      {submission.grade != null && (
                        <Badge className="shrink-0 bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-950">
                          {submission.grade} / 100
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {submission.fileUrl ? (
                        <a
                          href={submission.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 underline underline-offset-2 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                        >
                          <span>View submitted file</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          No file attached
                        </p>
                      )}

                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Submitted: {formatSubmittedDate(submission.submittedAt)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-[140px_1fr]">
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        placeholder="marks"
                        value={gradeValue}
                        onChange={(e) =>
                          updateDraft(
                            submission._id,
                            "grade",
                            e.target.value,
                            submission.grade ?? ""
                          )
                        }
                        className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus-visible:border-green-500"
                      />
                      <Textarea
                        placeholder="Feedback"
                        value={feedbackValue}
                        onChange={(e) =>
                          updateDraft(
                            submission._id,
                            "feedback",
                            e.target.value,
                            submission.grade ?? ""
                          )
                        }
                        className="min-h-[84px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus-visible:border-green-500"
                      />
                    </div>

                    <Button
                      type="button"
                      disabled={isSavingThis}
                      onClick={() => saveResult(submission)}
                      className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
                    >
                      {isSavingThis ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Result"
                      )}
                    </Button>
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

export default Submissions;