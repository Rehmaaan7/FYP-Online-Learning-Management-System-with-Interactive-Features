// import EmptyQuizzes from "@/components/EmptyQuizes";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { useGetQuizzesQuery } from "@/features/api/quizApi";
// import { ListChecks, Timer } from "lucide-react";
// import React from "react";
// import { useNavigate, useParams } from "react-router-dom";

// const Quizzes = () => {
//   const { courseId } = useParams();
//   const navigate = useNavigate();
//   const { data, isLoading } = useGetQuizzesQuery(courseId);

//   const quizzes = data?.quizzes || [];

//   if (isLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   return (
//     <div className="mt-20 mx-6 md:mx-20 space-y-6">
//       <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
//         <ListChecks size={28} />
//         Quizzes
//       </h1>

//       {quizzes.length === 0 ? (
//         <EmptyQuizzes />
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {quizzes.map((quiz) => (
//             <Card key={quiz._id}>
//               <CardHeader>
//                 <CardTitle>{quiz.title}</CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-3">
//                 <p className="text-sm text-gray-500 flex items-center gap-2">
//                   <Timer size={14} />
//                   Time limit: {quiz.timeLimit} minutes
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   {quiz.questions?.length || 0} questions
//                 </p>
//                 <Button
//                   onClick={() =>
//                     navigate(`/courseinfo/${courseId}/quiz/${quiz._id}`)
//                   }
//                 >
//                   Attempt Quiz
//                 </Button>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Quizzes;








import EmptyQuizzes from "@/components/EmptyQuizes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetQuizzesQuery } from "@/features/api/quizApi";
import { ArrowLeft, ListChecks, Loader2, Timer } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const Quizzes = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useGetQuizzesQuery(courseId);

  const quizzes = Array.isArray(data?.quizzes) ? data.quizzes : [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-green-950/20 md:px-8">
        <div className="mx-auto max-w-5xl">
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
      <div className="mx-auto max-w-5xl space-y-6">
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
              <ListChecks
                size={28}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              Quizzes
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

        {quizzes.length === 0 ? (
          <EmptyQuizzes />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {quizzes.map((quiz) => (
              <Card
                key={quiz._id}
                className="flex flex-col justify-between rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
              >
                <CardHeader className="border-b border-yellow-200/60 pb-4 dark:border-zinc-800">
                  <CardTitle className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    {quiz.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between space-y-4 pt-4">
                  <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <p className="flex items-center gap-2">
                      <Timer
                        size={15}
                        className="shrink-0 text-green-700 dark:text-green-400"
                      />
                      Time limit: {quiz.timeLimit} minutes
                    </p>
                    <p>{quiz.questions?.length || 0} questions</p>
                  </div>

                  <div className="pt-1">
                    <Button
                      type="button"
                      onClick={() =>
                        navigate(`/courseinfo/${courseId}/quiz/${quiz._id}`)
                      }
                      className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
                    >
                      Attempt Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Quizzes;