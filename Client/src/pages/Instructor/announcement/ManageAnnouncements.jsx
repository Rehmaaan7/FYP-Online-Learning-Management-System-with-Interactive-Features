// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Switch } from "@/components/ui/switch";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   useCreateAnnouncementMutation,
//   useDeleteAnnouncementMutation,
//   useGetAnnouncementsQuery,
// } from "@/features/api/announcementApi";
// import { Trash2 } from "lucide-react";
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { toast } from "sonner";

// const ManageAnnouncements = () => {
//   const { courseId } = useParams();
//   const { data, refetch } = useGetAnnouncementsQuery(courseId);
//   const [createAnnouncement, { isLoading: creating }] =
//     useCreateAnnouncementMutation();
//   const [deleteAnnouncement] = useDeleteAnnouncementMutation();

//   const [message, setMessage] = useState("");
//   const [isGlobal, setIsGlobal] = useState(false);

//   const announcements = data?.announcements || [];

//   const createHandler = async (e) => {
//     e.preventDefault();
//     if (!message.trim()) return;
//     await createAnnouncement({ courseId, message, isGlobal });
//     toast.success("announcement posted");
//     setMessage("");
//     setIsGlobal(false);
//     refetch();
//   };

//   const deleteHandler = async (id) => {
//     toast("Are you sure you want to delete this Announcement?", {
//       action: {
//         label: "Delete",
//         onClick: async () => {
//           await deleteAnnouncement(id);
//           refetch();
//           toast.success("announcement deleted");
//         },
//       },
//     });
//   };

//   return (
//     <div className="mt-20 space-y-6">
//       <h1 className="text-2xl font-bold">Manage Announcements</h1>

//       <Card>
//         <CardHeader>
//           <CardTitle>Post Announcement</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={createHandler} className="space-y-3">
//             <Textarea
//               placeholder="Announcement message"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//             />
//             <div className="flex items-center gap-2">
//               <Switch checked={isGlobal} onCheckedChange={setIsGlobal} />
//               <span className="text-sm">
//                 System-wide (visible to all users)
//               </span>
//             </div>
//             <Button type="submit" disabled={creating}>
//               Post
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <div className="space-y-3">
//         {announcements.map((announcement) => (
//           <Card key={announcement._id}>
//             <CardContent className="flex items-center justify-between py-4">
//               <div>
//                 <p>{announcement.message}</p>
//                 <p className="text-xs text-gray-400">
//                   {new Date(announcement.createdAt).toLocaleString()}
//                 </p>
//               </div>
//               <div className="flex items-center gap-2">
//                 {announcement.isGlobal && <Badge>System-wide</Badge>}
//                 <Button
//                   variant="destructive"
//                   size="icon"
//                   onClick={() => deleteHandler(announcement._id)}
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

// export default ManageAnnouncements;




import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateAnnouncementMutation,
  useDeleteAnnouncementMutation,
  useGetAnnouncementsQuery,
} from "@/features/api/announcementApi";
import { ArrowLeft, Loader2, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const formatCreatedAt = (dateValue) => {
  if (!dateValue) return "N/A";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "N/A" : parsed.toLocaleString();
};

const ManageAnnouncements = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, refetch } = useGetAnnouncementsQuery(courseId);
  const [createAnnouncement, { isLoading: creating }] =
    useCreateAnnouncementMutation();
  const [deleteAnnouncement] = useDeleteAnnouncementMutation();

  const [message, setMessage] = useState("");
  const [isGlobal, setIsGlobal] = useState(false);

  const announcements = Array.isArray(data?.announcements)
    ? data.announcements
    : [];

  const createHandler = async (e) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error("Please enter an announcement message");
      return;
    }

    try {
      await createAnnouncement({
        courseId,
        message: message.trim(),
        isGlobal,
      }).unwrap();

      toast.success("announcement posted");
      setMessage("");
      setIsGlobal(false);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to post announcement");
    }
  };

  const deleteHandler = (id) => {
    toast("Are you sure you want to delete this Announcement?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deleteAnnouncement(id).unwrap();
            refetch();
            toast.success("announcement deleted");
          } catch (err) {
            toast.error(err?.data?.message || "Failed to delete announcement");
          }
        },
      },
    });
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
                Manage Announcements
              </h1>
              <p className="text-sm text-zinc-500">
                Share course updates or system-wide notices with students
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
              Post Announcement
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-6">
            <form onSubmit={createHandler} className="space-y-4">
              <Textarea
                placeholder="Announcement message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[100px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
              />

              <div className="flex items-center gap-3">
                <Switch
                  id="global-announcement"
                  checked={isGlobal}
                  onCheckedChange={setIsGlobal}
                  className="data-[state=checked]:bg-green-600"
                />
                <Label
                  htmlFor="global-announcement"
                  className="cursor-pointer text-sm font-medium text-zinc-700"
                >
                  System-wide (visible to all users)
                </Label>
              </div>

              <Button
                type="submit"
                disabled={creating || !message.trim()}
                className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
              >
                {creating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Posting...
                  </>
                ) : (
                  "Post"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {isLoading ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardContent className="flex items-center gap-2 py-6 text-sm text-zinc-500">
                <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                Loading announcements...
              </CardContent>
            </Card>
          ) : announcements.length === 0 ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardContent className="py-6 text-sm text-zinc-500">
                No announcements posted yet.
              </CardContent>
            </Card>
          ) : (
            announcements.map((announcement) => (
              <Card
                key={announcement._id}
                className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400"
              >
                <CardContent className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="break-words text-sm text-zinc-900">
                      {announcement.message}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {formatCreatedAt(announcement.createdAt)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {announcement.isGlobal && (
                      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                        System-wide
                      </Badge>
                    )}
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => deleteHandler(announcement._id)}
                      aria-label="Delete announcement"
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

export default ManageAnnouncements;