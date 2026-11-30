import React, { useEffect } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import ReactPlayer from "react-player";
import { toast } from "sonner";

import {
  BadgeInfo,
  ClipboardList,
  HelpCircle,
  Loader2,
  Lock,
  Megaphone,
  MessagesSquare,
  PlayCircle,
  User,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import {
  useCheckoutSessionMutation,
  useGetPurchaseStatusQuery,
} from "@/features/api/purchaseApi";

import { useGetCourseQuery } from "@/features/api/courseApi";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const formatDate = (iso) => {
  if (!iso) return null;

  const date = new Date(iso);

  return Number.isNaN(date.getTime())
    ? null
    : date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
};

const formatPrice = (price) => {
  const value = Number(price);
  return value > 0 ? `Rs ${value.toLocaleString()}` : "Free";
};

const SECTIONS = [
  { label: "Forum", path: "forum", icon: MessagesSquare },
  { label: "Assignments", path: "assignments", icon: ClipboardList },
  { label: "Quizzes", path: "quizzes", icon: HelpCircle },
  { label: "Announcements", path: "announcements", icon: Megaphone },
];

const sectionLinkClass = ({ isActive }) =>
  `inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/60 ${
    isActive
      ? "border-green-600 bg-green-600 text-white"
      : "border-yellow-200 bg-white/80 text-green-800 hover:bg-green-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-green-300 dark:hover:bg-zinc-700"
  }`;

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function CourseInfo() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  // Get the currently logged-in user from Redux
  const user = useSelector((state) => state.auth?.user);

  // PUBLIC API: Fetch course details for everyone
  const {
    data: courseData,
    isLoading: detailsLoading,
    isError: detailsError,
  } = useGetCourseQuery(courseId, {
    skip: !courseId,
  });

  // PRIVATE API: Check purchase status only for logged-in users
  const {
    data: purchaseData,
    isLoading: purchaseLoading,
    isError: purchaseError,
  } = useGetPurchaseStatusQuery(courseId, {
    skip: !user || !courseId,
  });

  // Checkout mutation
  const [
    checkoutSession,
    {
      data,
      isLoading: checkoutLoading,
      isSuccess,
      isError,
      error,
    },
  ] = useCheckoutSessionMutation();

  // Course details come from the public course API
  const course = courseData?.course;

  // Purchase status comes from the separate private API
  const purchased = user && purchaseData?.purchased === true;

  const lectures = course?.lectures ?? [];

  // Only use an explicitly free lecture as a public preview
  const previewLecture = lectures.find(
    (lecture) => lecture?.isPreviewFree && lecture?.lectureUrl
  );

  const purchaseHandler = async () => {
    // Guests must log in before purchasing
    if (!user) {
      navigate("/login");
      return;
    }

    await checkoutSession(courseId);
  };

  const continueHandler = () => {
    navigate("course-progress");
  };

  // Redirect to the payment page once the checkout session is created
  useEffect(() => {
    if (isSuccess) {
      if (data?.url) {
        window.location.href = data.url;
      } else {
        toast.error("Server response error");
      }
    }

    if (isError) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          "Could not start checkout. Please try again."
      );
    }
  }, [data, isSuccess, isError, error]);

  /* ---------------- Loading ---------------- */
  if (detailsLoading) {
    return (
      <div className="pt-14 md:pt-16">
        <div className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-800">
          <div className="mx-auto max-w-7xl space-y-3 px-4 py-8 md:px-8 md:py-12">
            <Skeleton className="h-8 w-3/4 bg-white/20" />
            <Skeleton className="h-4 w-1/2 bg-white/20" />
            <Skeleton className="h-4 w-1/3 bg-white/20" />
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:px-8 lg:grid-cols-5 lg:gap-10">
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-3">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-2">
            <Skeleton className="aspect-video w-full rounded-xl" />
            <Skeleton className="mt-4 h-10 w-full" />
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- Error / not found ---------------- */
  if (detailsError || !course) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 pt-14 text-center md:pt-16">
        <p className="text-lg font-semibold text-zinc-900 dark:text-white">
          Course not found
        </p>

        <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          This course may have been removed, or it could not be loaded right
          now.
        </p>

        <Button variant="outline" onClick={() => navigate(-1)}>
          Go back
        </Button>
      </div>
    );
  }

  const updated = formatDate(course.updatedAt || course.createdAt);
  const enrolled = course.enrolledStudents?.length ?? 0;

  return (
    <div className="pt-14 md:pt-16">
      {/* ---------------- Hero ---------------- */}
      <section className="bg-gradient-to-br from-green-800 via-green-700 to-emerald-800 text-white">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-8 md:px-8 md:py-12">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
            {course.title}
          </h1>

          {course.subTitle && (
            <p className="max-w-3xl text-base text-green-50/90 md:text-lg">
              {course.subTitle}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-green-50/90">
            <span className="inline-flex items-center gap-2">
              <User size={16} />
              Created by{" "}
              <span className="font-medium text-yellow-200">
                {course.creator?.name || "Instructor"}
              </span>
            </span>

            {updated && (
              <span className="inline-flex items-center gap-2">
                <BadgeInfo size={16} />
                Last updated {updated}
              </span>
            )}

            <span className="inline-flex items-center gap-2">
              <Users size={16} />
              {enrolled} {enrolled === 1 ? "student" : "students"} enrolled
            </span>
          </div>
        </div>
      </section>

      {/* ---------------- Course sections ---------------- */}
      <nav
        aria-label="Course sections"
        className="mx-auto max-w-7xl px-4 pt-6 md:px-8"
      >
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {SECTIONS.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={`/courseinfo/${courseId}/${path}`}
              className={sectionLinkClass}
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* ---------------- Main content ---------------- */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:px-8 lg:grid-cols-5 lg:gap-10">
        {/* Left: description + lectures (below the player on mobile) */}
        <div className="order-2 space-y-8 lg:order-1 lg:col-span-3">
          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
              Description
            </h2>

            <div
              className="max-w-none break-words text-zinc-700 dark:text-zinc-300 [&_a]:text-green-700 [&_a]:underline [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5"
              dangerouslySetInnerHTML={{ __html: course.description || "" }}
            />
          </section>

          <Card className="w-full rounded-2xl border-yellow-200/60 dark:border-zinc-700 dark:bg-zinc-900">
            <CardHeader>
              <CardTitle>Course content</CardTitle>

              <CardDescription>
                {lectures.length}{" "}
                {lectures.length === 1 ? "lecture" : "lectures"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {lectures.length === 0 ? (
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Lectures will be added soon.
                </p>
              ) : (
                <ul className="divide-y divide-yellow-200/50 dark:divide-zinc-700">
                  {lectures.map((lecture, index) => {
                    const lectureUnlocked =
                      purchased || lecture?.isPreviewFree;

                    return (
                      <li
                        key={lecture?._id || index}
                        className="flex items-center gap-3 py-3 text-sm"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-50 text-xs font-semibold text-green-700 dark:bg-zinc-800 dark:text-green-400">
                          {index + 1}
                        </span>

                        <p className="min-w-0 flex-1 truncate text-zinc-800 dark:text-zinc-200">
                          {lecture?.lectureTitle}
                        </p>

                        <span
                          className="shrink-0 text-green-700 dark:text-green-400"
                          title={lectureUnlocked ? "Unlocked" : "Locked"}
                        >
                          {lectureUnlocked ? (
                            <PlayCircle size={16} />
                          ) : (
                            <Lock size={16} className="text-zinc-400" />
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: preview + purchase (first on mobile, sticky on desktop) */}
        <aside className="order-1 lg:order-2 lg:col-span-2">
          <div className="lg:sticky lg:top-24">
            <Card className="overflow-hidden rounded-2xl border-yellow-200/60 shadow-md dark:border-zinc-700 dark:bg-zinc-900">
              <CardContent className="flex flex-col gap-4 p-4">
                <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                  {previewLecture?.lectureUrl ? (
                    <ReactPlayer
                      url={previewLecture.lectureUrl}
                      width="100%"
                      height="100%"
                      controls
                      playsinline
                    />
                  ) : course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title || "Course thumbnail"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                      No preview available
                    </div>
                  )}
                </div>

                {previewLecture?.lectureTitle && (
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    Preview: {previewLecture.lectureTitle}
                  </p>
                )}

                <Separator />

                <p className="text-2xl font-bold text-green-700 dark:text-green-400">
                  {formatPrice(course.price)}
                </p>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                {user && purchaseLoading ? (
                  <Button
                    disabled
                    className="h-11 w-full bg-green-600 text-white hover:bg-green-700"
                  >
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Checking purchase status...
                  </Button>
                ) : user && purchaseError ? (
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    className="h-11 w-full"
                  >
                    Retry purchase check
                  </Button>
                ) : purchased ? (
                  <Button
                    onClick={continueHandler}
                    className="h-11 w-full bg-green-600 text-white hover:bg-green-700"
                  >
                    Continue course
                  </Button>
                ) : (
                  <Button
                    onClick={purchaseHandler}
                    disabled={checkoutLoading}
                    className="h-11 w-full bg-green-600 text-white hover:bg-green-700"
                  >
                    {checkoutLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Please wait...
                      </>
                    ) : user ? (
                      "Purchase course"
                    ) : (
                      "Login to purchase"
                    )}
                  </Button>
                )}
              </CardFooter>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CourseInfo;
