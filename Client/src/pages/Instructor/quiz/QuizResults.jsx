// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { Badge } from "@/components/ui/badge";

// import { useGetResultsQuery } from "@/features/api/quizApi";

// import { useParams } from "react-router-dom";

// const QuizResults = () => {
//   const { quizId } = useParams();

//   const { data, isLoading } = useGetResultsQuery(quizId);

//   const results = data?.results || [];

//   if (isLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   return (
//     <div className="mt-20 space-y-6">
//       <h1 className="text-3xl font-bold">
//         Quiz Results
//       </h1>

//       {results.length === 0 ? (
//         <p className="text-gray-500">
//           No submissions yet.
//         </p>
//       ) : (
//         results.map((result) => (
//           <Card key={result._id}>
//             <CardHeader>
//               <CardTitle className="flex justify-between items-center">
//                 <div>
//                   {result.userId?.name}
//                 </div>

//                 <Badge>
//                   {result.score} / {result.totalQuestions}
//                 </Badge>
//               </CardTitle>

//               <p className="text-sm text-gray-500">
//                 {result.userId?.email}
//               </p>
//             </CardHeader>

//             <CardContent className="space-y-2">
//               <p>
//                 <span className="font-medium">
//                   Quiz:
//                 </span>{" "}
//                 {result.quizId?.title}
//               </p>

//               <p>
//                 <span className="font-medium">
//                   Score:
//                 </span>{" "}
//                 {result.score} / {result.totalQuestions}
//               </p>

//               <p>
//                 <span className="font-medium">
//                   Percentage:
//                 </span>{" "}
//                 {(
//                   (result.score /
//                     result.totalQuestions) *
//                   100
//                 ).toFixed(1)}
//                 %
//               </p>

//               <p className="text-sm text-gray-500">
//                 Submitted on{" "}
//                 {new Date(
//                   result.submittedAt
//                 ).toLocaleString()}
//               </p>
//             </CardContent>
//           </Card>
//         ))
//       )}
//     </div>
//   );
// };

// export default QuizResults;










import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetResultsQuery } from "@/features/api/quizApi";
import { Loader2 } from "lucide-react";
import { useParams } from "react-router-dom";

const formatSubmittedDate = (dateValue) => {
  if (!dateValue) return "N/A";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "N/A" : parsed.toLocaleString();
};

const QuizResults = () => {
  const { quizId } = useParams();

  const { data, isLoading } = useGetResultsQuery(quizId);

  const results = Array.isArray(data?.results) ? data.results : [];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-center rounded-2xl border border-yellow-200/70 bg-white py-12 text-sm font-medium text-zinc-500 shadow-sm">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-green-600" />
            Loading...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
            Quiz Results
          </h1>
          <p className="text-sm text-zinc-500">
            Student scores and submission details
          </p>
        </div>

        {results.length === 0 ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
            <CardContent className="py-8 text-center text-sm text-zinc-500">
              No submissions yet.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {results.map((result) => {
              const score = Number(result?.score ?? 0);
              const totalQuestions = Number(result?.totalQuestions ?? 0);
              const percentage =
                totalQuestions > 0
                  ? ((score / totalQuestions) * 100).toFixed(1)
                  : "0.0";

              return (
                <Card
                  key={result._id}
                  className="rounded-2xl border-yellow-200/70 bg-white shadow-sm"
                >
                  <CardHeader className="border-b border-yellow-200/60 pb-4">
                    <CardTitle className="flex items-center justify-between gap-4 text-lg text-zinc-900">
                      <div className="truncate">
                        {result.userId?.name || "Student"}
                      </div>

                      <Badge className="shrink-0 bg-green-100 text-green-800 hover:bg-green-100">
                        {score} / {totalQuestions}
                      </Badge>
                    </CardTitle>

                    {result.userId?.email && (
                      <p className="text-sm text-zinc-500">
                        {result.userId.email}
                      </p>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-2 pt-4 text-sm text-zinc-700">
                    <p>
                      <span className="font-semibold text-zinc-900">
                        Quiz:
                      </span>{" "}
                      {result.quizId?.title || "Quiz"}
                    </p>

                    <p>
                      <span className="font-semibold text-zinc-900">
                        Score:
                      </span>{" "}
                      {score} / {totalQuestions}
                    </p>

                    <p>
                      <span className="font-semibold text-zinc-900">
                        Percentage:
                      </span>{" "}
                      <span className="font-medium text-green-700">
                        {percentage}%
                      </span>
                    </p>

                    <p className="pt-1 text-xs text-zinc-500">
                      Submitted on {formatSubmittedDate(result.submittedAt)}
                    </p>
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

export default QuizResults;