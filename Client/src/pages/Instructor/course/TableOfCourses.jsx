// import { Button } from "@/components/ui/button";
// import { useNavigate } from "react-router-dom";
// import { useGetCreatorCoursesQuery } from "@/features/api/courseApi";
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableFooter,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Edit2 } from "lucide-react";

// const TableOfCourses = () => {
//   const navigate = useNavigate();

//   const { data, isLoading } = useGetCreatorCoursesQuery();

  

//   return (
//     <div className="mt-15">
//       <Button onClick={()=>navigate("create")}>create new course</Button>
//       <Table className={"mt-4"}>
//         <TableCaption>A list of your recent courses.</TableCaption>
//         <TableHeader>
//           <TableRow>
//             <TableHead className="w-[100px]">Price</TableHead>
//             <TableHead>Status</TableHead>
//             <TableHead>Title</TableHead>
//             <TableHead className="text-right">Action</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {data?.courses?.map((course) => (
//             <TableRow key={course._id}>
//               <TableCell className="font-medium">{course.price}</TableCell>
//               <TableCell>{course.isPublished ? "public": "private"}</TableCell>
//               <TableCell>{course?.title}</TableCell>
//               <TableCell className="text-right">
//                 <Button variant="ghost" onClick={()=>navigate(`${course._id}`)}>
//                   <Edit2 />
//                 </Button>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//         <TableFooter>
//           {/* <TableRow>
//             <TableCell colSpan={3}>$2,500.00</TableCell>
//             <TableCell className="text-right">Total</TableCell>
//           </TableRow> */}
//         </TableFooter>
//       </Table>
//     </div>
//   );
// };

// export default TableOfCourses;













import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useGetCreatorCoursesQuery } from "@/features/api/courseApi";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit2, Loader2, Plus } from "lucide-react";

const TableOfCourses = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useGetCreatorCoursesQuery();

  const courses = Array.isArray(data?.courses) ? data.courses : [];

  const formatPrice = (price) => {
    const value = Number(price);
    return value > 0 ? `PKR ${value.toLocaleString()}` : "Free";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-yellow-50/40 px-4 pt-20 pb-12 md:px-8">
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
              Your Courses
            </h1>
            <p className="text-sm text-zinc-500">
              Create and manage your published and draft courses
            </p>
          </div>

          <Button
            onClick={() => navigate("create")}
            className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
          >
            <Plus className="mr-2 h-4 w-4" />
            create new course
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-yellow-200/70 bg-white shadow-sm">
          <Table>
            <TableCaption className="pb-4 text-zinc-500">
              A list of your recent courses.
            </TableCaption>

            <TableHeader className="bg-green-50/60">
              <TableRow className="border-yellow-200/70 hover:bg-transparent">
                <TableHead className="w-[140px] font-semibold text-zinc-800">
                  Price
                </TableHead>
                <TableHead className="font-semibold text-zinc-800">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-zinc-800">
                  Title
                </TableHead>
                <TableHead className="text-right font-semibold text-zinc-800">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-10 text-center text-sm text-zinc-500"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                      Loading courses...
                    </span>
                  </TableCell>
                </TableRow>
              ) : courses.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="py-10 text-center text-sm text-zinc-500"
                  >
                    No courses found. Click &ldquo;create new course&rdquo; to
                    get started.
                  </TableCell>
                </TableRow>
              ) : (
                courses.map((course) => (
                  <TableRow
                    key={course._id}
                    className="border-yellow-200/50 transition-colors hover:bg-green-50/40"
                  >
                    <TableCell className="font-medium text-zinc-800">
                      {formatPrice(course.price)}
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          course.isPublished
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {course.isPublished ? "public" : "private"}
                      </span>
                    </TableCell>

                    <TableCell className="font-medium text-zinc-900">
                      {course?.title}
                    </TableCell>

                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate(`${course._id}`)}
                        className="text-green-700 hover:bg-green-100/70 hover:text-green-900"
                        aria-label={`Edit ${course?.title || "course"}`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default TableOfCourses;