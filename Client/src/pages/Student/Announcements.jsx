// import EmptyAnnouncements from "@/components/EmptyAnnouncements";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { useGetAnnouncementsQuery } from "@/features/api/announcementApi";
// import { Megaphone } from "lucide-react";
// import React from "react";
// import { useParams } from "react-router-dom";

// const Announcements = () => {
//   const { courseId } = useParams();
//   const { data, isLoading } = useGetAnnouncementsQuery(courseId);

//   const announcements = data?.announcements || [];

//   if (isLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   return (
//     <div className="mt-20 mx-6 md:mx-20 space-y-6">
//       <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
//         <Megaphone size={28} />
//         Announcements
//       </h1>

//       {announcements.length === 0 ? (
//        <EmptyAnnouncements />
//       ) : (
//         <div className="space-y-4">
//           {announcements.map((announcement) => (
//             <Card key={announcement._id}>
//               <CardHeader>
//                 <CardTitle className="flex items-center justify-between text-base">
//                   {announcement.createdBy?.name}
//                   {announcement.isGlobal && <Badge>System-wide</Badge>}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p>{announcement.message}</p>
//                 <p className="text-xs text-gray-400 mt-2">
//                   {new Date(announcement.createdAt).toLocaleString()}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Announcements;
















import EmptyAnnouncements from "@/components/EmptyAnnouncements";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetAnnouncementsQuery } from "@/features/api/announcementApi";
import { ArrowLeft, Loader2, Megaphone } from "lucide-react";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const formatCreatedAt = (dateValue) => {
  if (!dateValue) return "";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toLocaleString();
};

const Announcements = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useGetAnnouncementsQuery(courseId);

  const announcements = Array.isArray(data?.announcements)
    ? data.announcements
    : [];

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
              className="shrink-0 border-yellow-300 bg-white text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-green-300 dark:hover:bg-zinc-800"
              aria-label="Go back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>

            <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
              <Megaphone
                size={28}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              Announcements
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

        {announcements.length === 0 ? (
          <EmptyAnnouncements />
        ) : (
          <div className="space-y-4">
            {announcements.map((announcement) => {
              const formattedDate = formatCreatedAt(announcement.createdAt);

              return (
                <Card
                  key={announcement._id}
                  className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
                >
                  <CardHeader className="border-b border-yellow-200/60 pb-3 dark:border-zinc-800">
                    <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base font-bold text-zinc-900 dark:text-zinc-100">
                      <span className="min-w-0 flex-1 truncate">
                        {announcement.createdBy?.name || "Instructor"}
                      </span>
                      {announcement.isGlobal && (
                        <Badge className="shrink-0 bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-950/70 dark:text-yellow-300 dark:hover:bg-yellow-950/70">
                          System-wide
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-2 pt-4">
                    <p className="whitespace-pre-line break-words text-sm text-zinc-700 dark:text-zinc-300">
                      {announcement.message}
                    </p>
                    {formattedDate && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {formattedDate}
                      </p>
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

export default Announcements;