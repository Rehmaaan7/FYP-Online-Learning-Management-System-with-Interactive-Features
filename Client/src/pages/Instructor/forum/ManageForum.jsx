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
//   useCreateForumMutation,
//   useCreatePostMutation,
//   useDeletePostMutation,
//   useGetForumsQuery,
//   useGetPostsQuery,
// } from "@/features/api/forumApi";
// import { Plus, Trash2 } from "lucide-react";
// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { toast } from "sonner";

// const ManageForum = () => {
//   const { courseId } = useParams();
//   const { data: forumsData, refetch: refetchForums } =
//     useGetForumsQuery(courseId);
//   const [createForum] = useCreateForumMutation();
//   const [title, setTitle] = useState("");

//   const forum = forumsData?.courseForum?.[0];

//   const { data: postsData, refetch: refetchPosts } = useGetPostsQuery(
//     forum?._id,
//     { skip: !forum?._id },
//   );
//   const [createPost] = useCreatePostMutation();
//   const [deletePost] = useDeletePostMutation();
//   const [message, setMessage] = useState("");

//   const posts = postsData?.posts || [];

//   const createForumHandler = async (e) => {
//     e.preventDefault();
//     if (!title) return;
//     await createForum({ courseId, title });
//     toast.success("forum created");
//     setTitle("");
//     refetchForums();
//   };

//   const postHandler = async (e) => {
//     e.preventDefault();
//     if (!message.trim() || !forum?._id) return;
//     await createPost({ forumId: forum._id, message });
//     setMessage("");
//     refetchPosts();
//   };

//   // const deleteHandler = async (postId) => {
//   //   await deletePost({ forumId: forum._id, postId });
//   //   refetchPosts();
//   // };

//   const deleteHandler = (postId) => {
//   toast("Are you sure you want to delete this post?", {
//     action: {
//       label: "Delete",
//       onClick: async () => {
//         await deletePost({ forumId: forum._id, postId });
//         refetchPosts();
//         toast.success("Post removed");
//       },
//     },
//   });
// };

//   return (
//     <div className="mt-20 space-y-6">
//       <h1 className="text-2xl font-bold">Manage Forum</h1>

//       {!forum ? (
//         <Card>
//           <CardHeader>
//             <CardTitle>Create Forum</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={createForumHandler} className="flex gap-2">
//               <Input
//                 placeholder="Forum title"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//               />
//               <Button type="submit">
//                 <Plus className="mr-2" size={16} />
//                 Create
//               </Button>
//             </form>
//           </CardContent>
//         </Card>
//       ) : (
//         <>
//           <h2 className="text-xl font-semibold">{forum?.title}</h2>
//           <div className="space-y-3">
//             {posts.map((post) => (
//               <Card key={post?._id}>
//                 <CardContent className="flex items-center justify-between py-4">
//                   <div>
//                     <p className="font-medium">{post?.autherId?.name}</p>
//                     <p>{post?.message}</p>
//                   </div>
//                   <Button
//                     variant="destructive"
//                     size="icon"
//                     onClick={() => deleteHandler(post?._id)}
//                   >
//                     <Trash2 size={16} />
//                   </Button>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>

//           <form onSubmit={postHandler} className="space-y-3">
//             <Textarea
//               placeholder="Post as instructor..."
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//             />
//             <Button type="submit">Post</Button>
//           </form>
//         </>
//       )}
//     </div>
//   );
// };

// export default ManageForum;





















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
  useCreateForumMutation,
  useCreatePostMutation,
  useDeletePostMutation,
  useGetForumsQuery,
  useGetPostsQuery,
} from "@/features/api/forumApi";
import { ArrowLeft, Loader2, Plus, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const ManageForum = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const {
    data: forumsData,
    isLoading: forumsLoading,
    refetch: refetchForums,
  } = useGetForumsQuery(courseId);
  const [createForum, { isLoading: creatingForum }] = useCreateForumMutation();
  const [title, setTitle] = useState("");

  const forum = forumsData?.courseForum?.[0];

  const {
    data: postsData,
    isLoading: postsLoading,
    refetch: refetchPosts,
  } = useGetPostsQuery(forum?._id, { skip: !forum?._id });

  const [createPost, { isLoading: creatingPost }] = useCreatePostMutation();
  const [deletePost] = useDeletePostMutation();
  const [message, setMessage] = useState("");

  const posts = Array.isArray(postsData?.posts) ? postsData.posts : [];

  const createForumHandler = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a forum title");
      return;
    }
    try {
      await createForum({ courseId, title: title.trim() }).unwrap();
      toast.success("forum created");
      setTitle("");
      refetchForums();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create forum");
    }
  };

  const postHandler = async (e) => {
    e.preventDefault();
    if (!message.trim() || !forum?._id) return;
    try {
      await createPost({ forumId: forum._id, message: message.trim() }).unwrap();
      setMessage("");
      refetchPosts();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to post message");
    }
  };

  const deleteHandler = (postId) => {
    toast("Are you sure you want to delete this post?", {
      action: {
        label: "Delete",
        onClick: async () => {
          try {
            await deletePost({ forumId: forum._id, postId }).unwrap();
            refetchPosts();
            toast.success("Post removed");
          } catch (err) {
            toast.error(err?.data?.message || "Failed to remove post");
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
                Manage Forum
              </h1>
              <p className="text-sm text-zinc-500">
                Create a discussion space and moderate student posts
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

        {forumsLoading ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
            <CardContent className="flex items-center gap-2 py-8 text-sm text-zinc-500">
              <Loader2 className="h-4 w-4 animate-spin text-green-600" />
              Loading forum...
            </CardContent>
          </Card>
        ) : !forum ? (
          <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
            <CardHeader className="border-b border-yellow-200/60 pb-4">
              <CardTitle className="text-lg font-bold text-zinc-900">
                Create Forum
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={createForumHandler}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <Input
                  placeholder="Forum title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                />
                <Button
                  type="submit"
                  disabled={creatingForum}
                  className="shrink-0 bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                >
                  {creatingForum ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2" size={16} />
                  )}
                  Create
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card className="rounded-2xl border-yellow-200/70 bg-white shadow-sm">
              <CardHeader className="border-b border-yellow-200/60 pb-4">
                <CardTitle className="text-xl font-bold text-zinc-900">
                  {forum?.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4 pt-6">
                {postsLoading ? (
                  <div className="flex items-center gap-2 py-4 text-sm text-zinc-500">
                    <Loader2 className="h-4 w-4 animate-spin text-green-600" />
                    Loading posts...
                  </div>
                ) : posts.length === 0 ? (
                  <p className="rounded-xl border border-yellow-200/60 bg-green-50/30 p-4 text-sm text-zinc-500">
                    No posts yet. Start the discussion below.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {posts.map((post) => (
                      <div
                        key={post?._id}
                        className="flex items-start justify-between gap-4 rounded-xl border border-yellow-200/70 bg-green-50/35 p-4"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-sm font-semibold text-green-900">
                            {post?.autherId?.name || "User"}
                          </p>
                          <p className="break-words text-sm text-zinc-700">
                            {post?.message}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="shrink-0"
                          onClick={() => deleteHandler(post?._id)}
                          aria-label="Delete post"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={postHandler}
                  className="space-y-3 border-t border-yellow-200/60 pt-5"
                >
                  <Textarea
                    placeholder="Post as instructor..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[100px] border-zinc-300 bg-white text-zinc-900 focus-visible:border-green-600 focus-visible:ring-green-600/20"
                  />
                  <Button
                    type="submit"
                    disabled={creatingPost || !message.trim()}
                    className="bg-green-600 font-semibold text-white shadow-sm hover:bg-green-700"
                  >
                    {creatingPost ? (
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
          </>
        )}
      </div>
    </div>
  );
};

export default ManageForum;