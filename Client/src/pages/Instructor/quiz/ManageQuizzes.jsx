// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   useCreateQuizMutation,
//   useDeleteQuizMutation,
//   useGetQuizzesQuery,
// } from "@/features/api/quizApi";
// import { Plus, Trash2 } from "lucide-react";
// import React, { useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "sonner";

// const emptyQuestion = () => ({
//   questionText: "",
//   options: ["", "", "", ""],
//   correctAnswer: 0,
// });

// const ManageQuizzes = () => {
//   const { courseId } = useParams();
//   const { data, refetch } = useGetQuizzesQuery(courseId);
//   const [createQuiz, { isLoading: creating }] = useCreateQuizMutation();
//   const [deleteQuiz] = useDeleteQuizMutation();
//   const navigate = useNavigate()

//   const [title, setTitle] = useState("");
//   const [timeLimit, setTimeLimit] = useState(10);
//   const [questions, setQuestions] = useState([emptyQuestion()]);

//   const quizzes = data?.quizzes || [];

//   const updateQuestion = (index, fieldRecieved, valueRecieved) => {
//     setQuestions((existingQuestions) =>
//       existingQuestions.map((question, questionIndex) =>
//         questionIndex === index
//           ? { ...question, [fieldRecieved]: valueRecieved }
//           : question,
//       ),
//     );
//   };

//   const updateOption = (questionIndex, optionIndex, value) => {
//     setQuestions((existingQuestions) =>
//       existingQuestions.map((question, index) =>
//         index === questionIndex
//           ? {
//               ...question,
//               options: question.options.map((option, singOptIndex) =>
//                 singOptIndex === optionIndex ? value : option,
//               ),
//             }
//           : question,
//       ),
//     );
//   };

//   const addQuestion = () => setQuestions((prev) => [...prev, emptyQuestion()]);

//   const removeQuestion = (index) =>
//     setQuestions((prev) => prev.filter((_, i) => i !== index));

//   const createHandler = async (e) => {
//     e.preventDefault();
//     if (!title) return;
//     await createQuiz({ courseId, title, timeLimit, questions });
//     toast.success("quiz created");
//     setTitle("");
//     setTimeLimit(10);
//     setQuestions([emptyQuestion()]);
//     refetch();
//   };

//   const deleteHandler = async (id) => {
//     await deleteQuiz(id);
//     toast.success("quiz deleted");
//     refetch();
//   };

//   return (
//     <div className="mt-20 space-y-6">
//       <h1 className="text-2xl font-bold">Manage Quizzes</h1>

//       <Card>
//         <CardHeader>
//           <CardTitle>Create Quiz</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={createHandler} className="space-y-4">
//             <div>
//               <Label>Title</Label>
//               <Input value={title} onChange={(e) => setTitle(e.target.value)} />
//             </div>
//             <div>
//               <Label>Time Limit (minutes)</Label>
//               <Input
//                 type="number"
//                 value={timeLimit}
//                 onChange={(e) => setTimeLimit(Number(e.target.value))}
//               />
//             </div>

//             <div className="space-y-4">
//               {questions.map((question, questionIndex) => (
//                 <Card key={questionIndex} className="p-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <Label>Question {questionIndex + 1}</Label>
//                     {questions.length > 1 && (
//                       <Button
//                         type="button"
//                         variant="ghost"
//                         size="icon"
//                         onClick={() => removeQuestion(questionIndex)}
//                       >
//                         <Trash2 size={16} />
//                       </Button>
//                     )}
//                   </div>
//                   <Input
//                     placeholder="Question text"
//                     value={question.questionText}
//                     onChange={(e) =>
//                       updateQuestion(
//                         questionIndex,
//                         "questionText",
//                         e.target.value,
//                       )
//                     }
//                     className="mb-3"
//                   />
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                     {question.options.map((option, optionIndex) => (
//                       <div
//                         key={optionIndex}
//                         className="flex items-center gap-2"
//                       >
//                         <input
//                           type="radio"
//                           name={`correct-${questionIndex}`}
//                           checked={question.correctAnswer === optionIndex}
//                           onChange={() =>
//                             updateQuestion(
//                               questionIndex,
//                               "correctAnswer",
//                               optionIndex,
//                             )
//                           }
//                         />
//                         <Input
//                           placeholder={`Option ${optionIndex + 1}`}
//                           value={option}
//                           onChange={(e) =>
//                             updateOption(
//                               questionIndex,
//                               optionIndex,
//                               e.target.value,
//                             )
//                           }
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </Card>
//               ))}
//             </div>

//             <Button type="button" variant="outline" onClick={addQuestion}>
//               <Plus className="mr-2" size={16} />
//               Add Question
//             </Button>

//             <div>
//               <Button type="submit" disabled={creating}>
//                 Create Quiz
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>

//       <div className="space-y-3">
//         {quizzes.map((quiz) => (
//           <Card
//             key={quiz._id}
//             className="cursor-pointer hover:shadow-md transition"
//             onClick={() =>
//               navigate(
//                 `/instructor/course/${courseId}/quiz/${quiz._id}/results`,
//               )
//             }
//           >
//             <CardContent className="flex items-center justify-between py-4">
//               <div>
//                 <p className="font-medium">{quiz.title}</p>
//                 <p className="text-sm text-gray-500">
//                   {quiz.questions?.length || 0} questions, {quiz.timeLimit} min
//                 </p>
//               </div>
//               <Button
//                 variant="destructive"
//                 size="icon"
//                 onClick={() => deleteHandler(quiz._id)}
//               >
//                 <Trash2 size={16} />
//               </Button>
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ManageQuizzes;












import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useCreateQuizMutation,
  useDeleteQuizMutation,
  useGetQuizzesQuery,
} from "@/features/api/quizApi";
import { Loader2, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const emptyQuestion = () => ({
  questionText: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
});

const ManageQuizzes = () => {
  const { courseId } = useParams();
  const { data, isLoading, refetch } = useGetQuizzesQuery(courseId);
  const [createQuiz, { isLoading: creating }] = useCreateQuizMutation();
  const [deleteQuiz, { isLoading: deleting }] = useDeleteQuizMutation();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [timeLimit, setTimeLimit] = useState(10);
  const [questions, setQuestions] = useState([emptyQuestion()]);

  const quizzes = Array.isArray(data?.quizzes) ? data.quizzes : [];

  const updateQuestion = (index, fieldRecieved, valueRecieved) => {
    setQuestions((existingQuestions) =>
      existingQuestions.map((question, questionIndex) =>
        questionIndex === index
          ? { ...question, [fieldRecieved]: valueRecieved }
          : question
      )
    );
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    setQuestions((existingQuestions) =>
      existingQuestions.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              options: question.options.map((option, singOptIndex) =>
                singOptIndex === optionIndex ? value : option
              ),
            }
          : question
      )
    );
  };

  const addQuestion = () => setQuestions((prev) => [...prev, emptyQuestion()]);

  const removeQuestion = (index) =>
    setQuestions((prev) => prev.filter((_, i) => i !== index));

  const createHandler = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a quiz title");
      return;
    }

    try {
      await createQuiz({
        courseId,
        title: title.trim(),
        timeLimit: Math.max(1, Number(timeLimit) || 10),
        questions,
      }).unwrap();

      toast.success("quiz created");
      setTitle("");
      setTimeLimit(10);
      setQuestions([emptyQuestion()]);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create quiz");
    }
  };

  const deleteHandler = async (e, id) => {
    e.stopPropagation();
    try {
      await deleteQuiz(id).unwrap();
      toast.success("quiz deleted");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to delete quiz");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Manage Quizzes
        </h1>

        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
          <CardHeader className="border-b border-yellow-200/60 pb-4">
            <CardTitle className="text-lg font-bold text-zinc-900">
              Create Quiz
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={createHandler} className="space-y-5">
              <div className="space-y-1.5">
                <Label className="text-zinc-700">Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter quiz title"
                  className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-zinc-700">Time Limit (minutes)</Label>
                <Input
                  type="number"
                  min={1}
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(Number(e.target.value))}
                  className="max-w-xs border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
              </div>

              <div className="space-y-4">
                {questions.map((question, questionIndex) => (
                  <Card
                    key={questionIndex}
                    className="rounded-xl border-yellow-200/70 bg-green-50/30 p-4 shadow-none"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <Label className="font-semibold text-zinc-800">
                        Question {questionIndex + 1}
                      </Label>
                      {questions.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeQuestion(questionIndex)}
                          className="text-zinc-500 hover:bg-red-50 hover:text-red-600"
                          aria-label={`Remove question ${questionIndex + 1}`}
                        >
                          <Trash2 size={16} />
                        </Button>
                      )}
                    </div>

                    <Input
                      placeholder="Question text"
                      value={question.questionText}
                      onChange={(e) =>
                        updateQuestion(
                          questionIndex,
                          "questionText",
                          e.target.value
                        )
                      }
                      className="mb-3 border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                    />

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="radio"
                            name={`correct-${questionIndex}`}
                            checked={question.correctAnswer === optionIndex}
                            onChange={() =>
                              updateQuestion(
                                questionIndex,
                                "correctAnswer",
                                optionIndex
                              )
                            }
                            className="h-4 w-4 cursor-pointer accent-green-600"
                            aria-label={`Mark option ${optionIndex + 1} as correct`}
                          />
                          <Input
                            placeholder={`Option ${optionIndex + 1}`}
                            value={option}
                            onChange={(e) =>
                              updateOption(
                                questionIndex,
                                optionIndex,
                                e.target.value
                              )
                            }
                            className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                          />
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={addQuestion}
                  className="border-yellow-300 bg-white text-green-800 hover:bg-green-50"
                >
                  <Plus className="mr-2" size={16} />
                  Add Question
                </Button>

                <Button
                  type="submit"
                  disabled={creating}
                  className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                >
                  {creating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    "Create Quiz"
                  )}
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
                Loading quizzes...
              </CardContent>
            </Card>
          ) : quizzes.length === 0 ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardContent className="py-6 text-sm text-zinc-500">
                No quizzes created for this course yet.
              </CardContent>
            </Card>
          ) : (
            quizzes.map((quiz) => (
              <Card
                key={quiz._id}
                className="cursor-pointer rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 hover:bg-green-50/30"
                onClick={() =>
                  navigate(
                    `/instructor/course/${courseId}/quiz/${quiz._id}/results`
                  )
                }
              >
                <CardContent className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold text-zinc-900">{quiz.title}</p>
                    <p className="text-sm text-zinc-500">
                      {quiz.questions?.length || 0} questions, {quiz.timeLimit}{" "}
                      min
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={deleting}
                    onClick={(e) => deleteHandler(e, quiz._id)}
                    aria-label={`Delete ${quiz.title}`}
                  >
                    <Trash2 size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageQuizzes;