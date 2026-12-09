import { API_BASE_URL } from "@/lib/config";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const courseApi = createApi({
  reducerPath: "courseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/something/course`,
    tagTypes: ["refetchTable","refetchHome", "refetchLectures", "lecture"],
    credentials: "include",
  }),
  endpoints: (builder) => ({

    createCourse: builder.mutation({
      query: ({ title, category }) => ({
        url: "/",
        method: "POST",
        body: { title, category },
      }),
      invalidatesTags: ["refetchTable"],
    }),

    getCourses: builder.query({
      query: () => ({
        url: "/home",
        method: "GET",
        providesTags: ["refetchHome"],
      }),
    }),


    getSearchedCourses: builder.query({
  query: ({ searchQuery, categories, sort }) => {
    let queryString = `/search?query=${encodeURIComponent(searchQuery)}`;

    if (categories && categories.length > 0) {
      const categoryString = categories
        .map(encodeURIComponent)
        .join(",");

      queryString += `&categories=${categoryString}`;
    }

    if (sort) {
      queryString += `&sort=${encodeURIComponent(sort)}`;
    }

    return {
      url: queryString,
      method: "GET",
    };
  },
}),







    getCreatorCourses: builder.query({
      query: () => ({
        url: "/",
        method: "GET",
      }),
      providesTags: ["refetchTable"],
    }),

    updateCoure: builder.mutation({
      query: ({ formData, courseId }) => ({
        url: `/${courseId}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["refetchTable","refetchHome"],
    }),

    getCourse: builder.query({
      query: (courseId) => ({
        url: `/${courseId}`,
        method: "GET",
      }),
    }),
    createLecture: builder.mutation({
      query: ({ lectureTitle, courseId }) => ({
        url: `/${courseId}/lectures`,
        method: "POST",
        body: { lectureTitle },
      }),
    }),


    getLecture: builder.query({
      query: (lectureId) => ({
        url: `/lectures/${lectureId}`,
        method: "GET",
      }),
      providesTags: ["lecture"],
    }),

    getLectures: builder.query({
      query: (courseId) => ({
        url: `/${courseId}/lectures`,
        method: "GET",
      }),
      providesTags: ["refetchLectures"],
    }),


    updateLecture: builder.mutation({
      query: ({
        lectureTitle,
        videoInfo,
        isPreviewFree,
        courseId,
        lectureId,
      }) => ({
        url: `/${courseId}/lectures/${lectureId}`,
        method: "POST",
        body: { lectureTitle, videoInfo, isPreviewFree },
      }),
      invalidatesTags: ["refetchLectures", "lecture"],
    }),


    deleteLecture: builder.mutation({
      query: (lectureId) => ({
        url: `/lectures/${lectureId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["refetchLectures, refetchLectures"],
    }),
    deleteCourse: builder.mutation({
  query: (courseId) => ({
    url: `/${courseId}`,
    method: "DELETE",
  }),
  invalidatesTags: ["refetchTable", "refetchHome"],
}),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCoursesQuery,
  useGetSearchedCoursesQuery,
  useGetCreatorCoursesQuery,
  useUpdateCoureMutation,
  useGetCourseQuery,
  useCreateLectureMutation,
  useGetLecturesQuery,
  useUpdateLectureMutation,
  useDeleteLectureMutation,
  useGetLectureQuery,
  useToglePublishMutation,
  useDeleteCourseMutation,
} = courseApi;
