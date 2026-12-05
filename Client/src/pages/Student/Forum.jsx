// import EmptyPostsForum from "@/components/EmptyPostsForum";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   useCreatePostMutation,
//   useGetForumsQuery,
//   useGetPostsQuery,
// } from "@/features/api/forumApi";
// import { MessageSquare, MessageSquareOff, Send } from "lucide-react";
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";

// const Forum = () => {
//   const { courseId } = useParams();
//   const [message, setMessage] = useState("");

//   const { data: forumsData, isLoading: forumsLoading } =
//     useGetForumsQuery(courseId);
//   const forum = forumsData?.courseForum?.[0];

 

// if (!forum) {
//   return <EmptyPostsForum />
// }

//   const { data: postsData, refetch } = useGetPostsQuery(forum?._id, {
//     skip: !forum?._id,
//   });
//   const [createPost, { isLoading: posting }] = useCreatePostMutation();

//   const posts = postsData?.posts || [];

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     if (!message.trim() || !forum?._id) return;
//     await createPost({ forumId: forum._id, message });
//     setMessage("");
//     refetch();
//   };

//   if (forumsLoading) {
//     return <h1 className="mt-20">Loading...</h1>;
//   }

//   return (
//     <div className="mt-20 mx-6 md:mx-20 space-y-6">
//       <div className="flex items-center gap-3">
//         <MessageSquare size={28} />
//         <h1 className="text-2xl md:text-3xl font-bold">
//           {forum?.title}
//         </h1>
//       </div>

//       <div className="space-y-4">
//         {posts?.length === 0 ? (
//           <p className="text-gray-500">No posts yet. Be the first to ask a question.</p>
//         ) : (
//           posts.map((post) => (
//             <Card key={post?._id}>
//               <CardHeader>
//                 <CardTitle className="text-base flex items-center gap-2">
//                   {post?.autherId?.name}
//                   {post?.autherId?.role === "instructor" && (
//                     <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
//                       Instructor
//                     </span>
//                   )}
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p>{post?.message}</p>
//                 <p className="text-xs text-gray-400 mt-2">
//                   {new Date(post?.createdAt).toLocaleString()}
//                 </p>
//               </CardContent>
//             </Card>
//           ))
//         )}
//       </div>

//       <form onSubmit={submitHandler} className="space-y-3">
//         <Textarea
//           placeholder="Write a reply or ask a question..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />
//         <Button type="submit" disabled={posting}>
//           <Send className="mr-2" size={16} />
//           Post
//         </Button>
//       </form>
//     </div>
//   );
// };

// export default Forum;























import EmptyPostsForum from "@/components/EmptyPostsForum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreatePostMutation,
  useGetForumsQuery,
  useGetPostsQuery,
} from "@/features/api/forumApi";
import { ArrowLeft, Loader2, MessageSquare, Send } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const formatPostDate = (dateValue) => {
  if (!dateValue) return "";
  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toLocaleString();
};

const Forum = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const { data: forumsData, isLoading: forumsLoading } =
    useGetForumsQuery(courseId);
  const forum = forumsData?.courseForum?.[0];

  const {
    data: postsData,
    isLoading: postsLoading,
    refetch,
  } = useGetPostsQuery(forum?._id, {
    skip: !forum?._id,
  });

  const [createPost, { isLoading: posting }] = useCreatePostMutation();

  const posts = Array.isArray(postsData?.posts) ? postsData.posts : [];

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!message.trim() || !forum?._id) return;

    try {
      await createPost({
        forumId: forum._id,
        message: message.trim(),
      }).unwrap();

      setMessage("");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to post message");
    }
  };

  if (forumsLoading) {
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

  if (!forum) {
    return <EmptyPostsForum />;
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

            <div className="flex min-w-0 items-center gap-3">
              <MessageSquare
                size={28}
                className="shrink-0 text-green-700 dark:text-green-400"
              />
              <h1 className="truncate text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-3xl">
                {forum?.title}
              </h1>
            </div>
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

        <div className="space-y-4">
          {postsLoading ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="flex items-center gap-2 py-8 text-sm text-zinc-500 dark:text-zinc-400">
                <Loader2 className="h-4 w-4 animate-spin text-green-600 dark:text-green-400" />
                Loading posts...
              </CardContent>
            </Card>
          ) : posts.length === 0 ? (
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <CardContent className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No posts yet. Be the first to ask a question.
              </CardContent>
            </Card>
          ) : (
            posts.map((post) => {
              const formattedDate = formatPostDate(post?.createdAt);
              return (
                <Card
                  key={post?._id}
                  className="rounded-2xl border-yellow-200/70 bg-white shadow-sm transition hover:border-green-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-green-600"
                >
                  <CardHeader className="border-b border-yellow-200/60 pb-3 dark:border-zinc-800">
                    <CardTitle className="flex flex-wrap items-center gap-2 text-base font-bold text-zinc-900 dark:text-zinc-100">
                      <span>{post?.autherId?.name || "Student"}</span>
                      {post?.autherId?.role === "instructor" && (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-300 dark:hover:bg-green-950">
                          Instructor
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-2 pt-4">
                    <p className="whitespace-pre-line break-words text-sm text-zinc-700 dark:text-zinc-300">
                      {post?.message}
                    </p>
                    {formattedDate && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {formattedDate}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <CardContent className="pt-6">
            <form onSubmit={submitHandler} className="space-y-3">
              <Textarea
                placeholder="Write a reply or ask a question..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[100px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus-visible:border-green-500"
              />
              <Button
                type="submit"
                disabled={posting || !message.trim()}
                className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
              >
                {posting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Posting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2" size={16} />
                    Post
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Forum;