// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   useGetQuizQuery,
//   useSubmitQuizAttemptMutation,
// } from "@/features/api/quizApi";
// import { Timer } from "lucide-react";
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";

// const QuizAttempt = () => {
//   const { quizId } = useParams();
//   const { data, isLoading } = useGetQuizQuery(quizId);
//   const [submitQuizAttempt] = useSubmitQuizAttemptMutation();

//   const quiz = data?.quiz;

//   const [answers, setAnswers] = useState({});
//   const [secondsLeft, setSecondsLeft] = useState(null);
//   const [result, setResult] = useState(null);

//   useEffect(() => {
//     if (quiz?.timeLimit && secondsLeft === null) {
//       setSecondsLeft(quiz.timeLimit * 60);
//     }
//   }, [quiz, secondsLeft]);

//   useEffect(() => {
//     if (secondsLeft === null || result) return;
//     if (secondsLeft <= 0) {
//       submitHandler();
//       return;
//     }
//     const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
//     return () => clearTimeout(timer);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [secondsLeft, result]);

//   const selectAnswer = (questionIndex, optionIndex) => {
//     setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
//   };

//   const submitHandler = async () => {
//     const res = await submitQuizAttempt({ quizId, answers });
//     if (res?.data?.result) {
//       setResult(res.data.result);
//     }
//   };

//   if (isLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   if (!quiz) {
//     return <h1 className="mt-20">Quiz not found.</h1>;
//   }

//   const minutes = secondsLeft !== null ? Math.floor(secondsLeft / 60) : 0;
//   const seconds = secondsLeft !== null ? secondsLeft % 60 : 0;

//   return (
//     <div className="mt-20 mx-6 md:mx-20 space-y-6 max-w-3xl">
//       <div className="flex items-center justify-between">
//         <h1 className="text-2xl md:text-3xl font-bold">{quiz.title}</h1>
//         {!result && (
//           <span className="flex items-center gap-2 font-mono text-lg">
//             <Timer size={20} />
//             {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
//           </span>
//         )}
//       </div>

//       {result ? (
//         <Card>
//           <CardHeader>
//             <CardTitle>Quiz Submitted</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-xl font-bold">
//               Score: {result.score} / {result.total}
//             </p>
//           </CardContent>
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {quiz.questions.map((question, qIndex) => (
//             <Card key={question._id}>
//               <CardHeader>
//                 <CardTitle className="text-base">
//                   {qIndex + 1}. {question.questionText}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-2">
//                 {question.options.map((option, oIndex) => (
//                   <label
//                     key={oIndex}
//                     className={`flex items-center gap-3 p-2 rounded-md border cursor-pointer ${
//                       answers[qIndex] === oIndex
//                         ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
//                         : "border-transparent"
//                     }`}
//                   >
//                     <input
//                       type="radio"
//                       name={`question-${qIndex}`}
//                       checked={answers[qIndex] === oIndex}
//                       onChange={() => selectAnswer(qIndex, oIndex)}
//                     />
//                     {option}
//                   </label>
//                 ))}
//               </CardContent>
//             </Card>
//           ))}
//           <Button onClick={submitHandler}>Submit Quiz</Button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default QuizAttempt;









import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  useGetQuizQuery,
  useSubmitQuizAttemptMutation,
} from "@/features/api/quizApi";
import { Loader2, Timer } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

const QuizAttempt = () => {
  const { quizId } = useParams();
  const { data, isLoading } = useGetQuizQuery(quizId);
  const [submitQuizAttempt, { isLoading: submitting }] =
    useSubmitQuizAttemptMutation();

  const quiz = data?.quiz;

  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(null);
  const [result, setResult] = useState(null);
  const submittingRef = useRef(false);

  const selectAnswer = (questionIndex, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const submitHandler = useCallback(async () => {
    if (submittingRef.current || result) return;
    submittingRef.current = true;

    try {
      const res = await submitQuizAttempt({ quizId, answers }).unwrap();
      if (res?.result) {
        setResult(res.result);
      }
    } catch (err) {
      submittingRef.current = false;
      toast.error(err?.data?.message || "Failed to submit quiz");
    }
  }, [quizId, answers, result, submitQuizAttempt]);

  useEffect(() => {
    if (quiz?.timeLimit && secondsLeft === null) {
      setSecondsLeft(quiz.timeLimit * 60);
    }
  }, [quiz, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === null || result) return;
    if (secondsLeft <= 0) {
      submitHandler();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, result, submitHandler]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center justify-center rounded-2xl border border-yellow-200/70 bg-white py-12 text-sm font-medium text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600 dark:text-green-400" />
            Loading...
          </div>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
        <div className="mx-auto max-w-3xl">
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <CardContent className="py-10 text-center text-base font-semibold text-zinc-700 dark:text-zinc-300">
              Quiz not found.
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const minutes = secondsLeft !== null ? Math.floor(secondsLeft / 60) : 0;
  const seconds = secondsLeft !== null ? secondsLeft % 60 : 0;
  const questions = Array.isArray(quiz.questions) ? quiz.questions : [];
  const percentage =
    result && result.total > 0
      ? ((Number(result.score) / Number(result.total)) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:px-6">
          <h1 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl md:text-3xl">
            {quiz.title}
          </h1>

          {!result && secondsLeft !== null && (
            <span className="flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-50/80 px-3.5 py-1.5 font-mono text-base font-semibold text-green-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-yellow-300 sm:text-lg">
              <Timer size={20} className="shrink-0" />
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          )}
        </div>

        {result ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <CardHeader className="border-b border-yellow-200/60 pb-4 dark:border-zinc-800">
              <CardTitle className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                Quiz Submitted
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-6">
              <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                Score: {result.score} / {result.total}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Percentage: {percentage}%
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question, qIndex) => (
              <Card
                key={question._id || qIndex}
                className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {qIndex + 1}. {question.questionText}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {(question.options || []).map((option, oIndex) => {
                    const isSelected = answers[qIndex] === oIndex;
                    return (
                      <label
                        key={oIndex}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors ${
                          isSelected
                            ? "border-green-600 bg-green-50/90 font-medium text-green-950 dark:border-green-500 dark:bg-green-950/60 dark:text-green-200"
                            : "border-yellow-200/60 bg-white text-zinc-700 hover:bg-green-50/40 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          checked={isSelected}
                          onChange={() => selectAnswer(qIndex, oIndex)}
                          className="h-4 w-4 cursor-pointer accent-green-600"
                        />
                        <span className="break-words">{option}</span>
                      </label>
                    );
                  })}
                </CardContent>
              </Card>
            ))}

            <div className="pt-2">
              <Button
                type="button"
                disabled={submitting}
                onClick={submitHandler}
                className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Quiz"
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizAttempt;