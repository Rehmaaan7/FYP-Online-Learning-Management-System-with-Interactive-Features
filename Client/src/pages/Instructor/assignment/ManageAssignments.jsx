// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   useCreateAssignmentMutation,
//   useDeleteAssignmentMutation,
//   useGetAssignmentsQuery,
// } from "@/features/api/assignmentApi";
// import { Plus, Trash2 } from "lucide-react";
// import React, { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const ManageAssignments = () => {
//   const { courseId } = useParams();
//   const navigate = useNavigate();
//   const { data, refetch } = useGetAssignmentsQuery(courseId);
//   const [createAssignment, { isLoading: creating }] =
//     useCreateAssignmentMutation();
//   const [deleteAssignment] = useDeleteAssignmentMutation();

//   const [title, setTitle] = useState("");
//   const [instructions, setInstructions] = useState("");
//   const [deadline, setDeadline] = useState("");

//   const assignments = data?.assignments || [];

//   const createHandler = async (e) => {
//     e.preventDefault();
//     if (!title || !deadline) return;
//     await createAssignment({ courseId, title, instructions, deadline });
//     toast.success("assignment created");
//     setTitle("");
//     setInstructions("");
//     setDeadline("");
//     refetch();
//   };

//   const deleteHandler = async (id) => {
//     await deleteAssignment(id);
//     toast.success("assignment deleted");
//     refetch();
//   };

//   return (
//     <div className="mt-20 space-y-6">
//       <h1 className="text-2xl font-bold">Manage Assignments</h1>

//       <Card>
//         <CardHeader>
//           <CardTitle>Create Assignment</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={createHandler} className="space-y-3">
//             <div>
//               <Label>Title</Label>
//               <Input value={title} onChange={(e) => setTitle(e.target.value)} />
//             </div>
//             <div>
//               <Label>Instructions</Label>
//               <Textarea
//                 value={instructions}
//                 onChange={(e) => setInstructions(e.target.value)}
//               />
//             </div>
//             <div>
//               <Label>Deadline</Label>
//               <Input
//                 type="datetime-local"
//                 value={deadline}
//                 onChange={(e) => setDeadline(e.target.value)}
//               />
//             </div>
//             <Button type="submit" disabled={creating}>
//               <Plus className="mr-2" size={16} />
//               Create
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <div className="space-y-3">
//         {assignments.map((assignment) => (
//           <Card key={assignment._id}>
//             <CardContent className="flex items-center justify-between py-4">
//               <div>
//                 <p className="font-medium">{assignment.title}</p>
//                 <p className="text-sm text-gray-500">
//                   Deadline: {new Date(assignment.deadline).toLocaleString()}
//                 </p>
//               </div>
//               <div className="flex gap-2">
//                 <Button
//                   variant="outline"
//                   onClick={() =>
//                     navigate(
//                       `/instructor/course/${courseId}/assignments/${assignment._id}/submissions`,
//                     )
//                   }
//                 >
//                   Submissions
//                 </Button>
//                 <Button
//                   variant="destructive"
//                   size="icon"
//                   onClick={() => deleteHandler(assignment._id)}
//                 >
//                   <Trash2 size={16} />
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageAssignments;

















import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateAssignmentMutation,
  useDeleteAssignmentMutation,
  useGetAssignmentsQuery,
} from "@/features/api/assignmentApi";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const formatDeadline = (dateValue) => {
  if (!dateValue) return "No deadline";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "No deadline" : parsed.toLocaleString();
};

const ManageAssignments = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, refetch } = useGetAssignmentsQuery(courseId);
  const [createAssignment, { isLoading: creating }] =
    useCreateAssignmentMutation();
  const [deleteAssignment, { isLoading: deleting }] =
    useDeleteAssignmentMutation();

  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [deadline, setDeadline] = useState("");

  const assignments = Array.isArray(data?.assignments) ? data.assignments : [];

  const createHandler = async (e) => {
    e.preventDefault();
    if (!title.trim() || !deadline) {
      toast.error("Please provide both a title and a deadline");
      return;
    }

    try {
      await createAssignment({
        courseId,
        title: title.trim(),
        instructions: instructions.trim(),
        deadline,
      }).unwrap();

      toast.success("assignment created");
      setTitle("");
      setInstructions("");
      setDeadline("");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create assignment");
    }
  };

  const deleteHandler = async (id) => {
    try {
      await deleteAssignment(id).unwrap();
      toast.success("assignment deleted");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete assignment");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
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
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                Manage Assignments
              </h1>
              <p className="text-sm text-zinc-500">
                Create course assignments and review student submissions
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
          >
            Back
          </Button>
        </div>

        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="border-b border-yellow-200/60 pb-4">
            <CardTitle className="text-lg font-bold text-zinc-900">
              Create Assignment
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={createHandler} className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-zinc-700">Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter assignment title"
                  className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-zinc-700">Instructions</Label>
                <Textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Write assignment instructions..."
                  className="min-h-[100px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-zinc-700">Deadline</Label>
                <Input
                  type="datetime-local"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="max-w-xs border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  disabled={creating}
                  className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                >
                  {creating ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2" size={16} />
                  )}
                  Create
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {isLoading ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardContent className="flex items-center gap-2 py-6 text-sm text-zinc-500">
                <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                Loading assignments...
              </CardContent>
            </Card>
          ) : assignments.length === 0 ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardContent className="py-6 text-sm text-zinc-500">
                No assignments created for this course yet.
              </CardContent>
            </Card>
          ) : (
            assignments.map((assignment) => (
              <Card
                key={assignment._id}
                className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400"
              >
                <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-zinc-900">
                      {assignment.title}
                    </p>
                    <p className="text-sm text-zinc-500">
                      Deadline: {formatDeadline(assignment.deadline)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        navigate(
                          `/instructor/course/${courseId}/assignments/${assignment._id}/submissions`
                        )
                      }
                      className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
                    >
                      Submissions
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      disabled={deleting}
                      onClick={() => deleteHandler(assignment._id)}
                      aria-label={`Delete ${assignment.title}`}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageAssignments;