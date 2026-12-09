import express, { json, response } from "express";
import { Course } from "../model/coursesModel.js";
import { deleteMedia, deleteVideo, uploadMedia } from "../utils/cloudinary.js";
import { Lecture } from "../model/createLectureModel.js";

export const createCourse = async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) {
      return res.status(500).json({
        success: false,
        message: "title and category are required",
      });
    }

    const course = await Course.create({
      title,
      category,
      creator: req.id,
    });
    return res.status(201).json({
      course,
      success: true,
      message: "course created successfully",
    });
  } catch (error) {
    console.log("error occoured in courses controller :", error);
    return res.status(500).json({
      success: false,
      message: "course creation failed",
    });
  }
};



export const getCourses = async(req, res)=>{
  try {
    const courses = await Course.find({isPublished:true}).populate({path:"creator", select:"name photoUrl"})
    return res.status(200).json({
      courses
    })
    
  } catch (error) {
    console.log("error is occurred in getCourses : ",error)
    return res.status(500).json({
      success:false,
      message:"getting courses failed"
    })
  }
}





export const getCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findOne({
      _id: courseId,
    })
      .populate({
        path: "creator",
        select: "name photoUrl",
      })
      .populate({
        path: "lectures",
        select: "lectureTitle isPreviewFree",
      });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      course,
    });

  } catch (error) {
    console.log("Error fetching course:", error);

    return res.status(500).json({
      success: false,
      message: "Fetching course failed",
    });
  }
};


// export const getSearchedCourses = async(req, res)=>{
//   try {
//     const {searchQeury = "", categories = [], sort = "" } = req.query
//     const searchCriteria = {
//       isPublished:true,
//       $or:[
//         { title: {$regex:searchQeury, $options:"i"}},
//         {subTitle:{$regex:searchQeury, $options:"i"}},
//         {category:{$regex:searchQeury, $options:"i"}}
//       ]
//     }

//     if (categories.length>0) {
//       searchCriteria.category = {$in:categories}
//     }
//     const sortCriteria = {}
//     if (sort ==="low") {
//       sortCriteria.price = -1
//     }else if (sort === "high") {
//       sortCriteria.price = 1
//     }
//     let  courses = await Course.find(searchCriteria).populate({path:"creator", select:"name photoUrl"}).sort(sortCriteria)
//     return res.status(200).json({
//       courses:courses || []
//     })

//   } catch (error) {
//     console.log(error)
//   }

// }



// export const getSearchedCourses = async (req, res) => {
//   try {
//      let { searchQeury = "", categories = "", sort = "" } = req.query;

//     categories = categories ? categories.split(",") : [];
   

//     const courses = await Course.aggregate([
//       {
//         $match: {
//           isPublished: true,
//           $or: [
//             { title: { $regex: searchQeury, $options: "i" } },
//             { subTitle: { $regex: searchQeury, $options: "i" } },
//             { category: { $regex: searchQeury, $options: "i" } }
//           ]
//         }
//       },

//       // ✅ Create relevance score
//       {
//         $addFields: {
//           score: {
//             $add: [
//               {
//                 $cond: [
//                   { $regexMatch: { input: "$title", regex: searchQeury, options: "i" } },
//                   3,
//                   0
//                 ]
//               },
//               {
//                 $cond: [
//                   { $regexMatch: { input: "$subTitle", regex: searchQeury, options: "i" } },
//                   2,
//                   0
//                 ]
//               },
//               {
//                 $cond: [
//                   { $regexMatch: { input: "$category", regex: searchQeury, options: "i" } },
//                   1,
//                   0
//                 ]
//               }
//             ]
//           }
//         }
//       },

//       // ✅ sort by relevance first
//       { $sort: { score: -1 } }
//     ]);

//     // Optional: category filter (extra refinement)
//     let filteredCourses = courses;

//     if (categories.length > 0) {
//       filteredCourses = courses.filter((course) =>
//         categories.includes(course.category)
//       );
//     }

//     // Optional: price sorting (applied AFTER search ranking)
//     if (sort === "low") {
//       filteredCourses.sort((a, b) => a.price - b.price);
//     } else if (sort === "high") {
//       filteredCourses.sort((a, b) => b.price - a.price);
//     }

//     return res.status(200).json({
//       courses: filteredCourses || []
//     });

//   } catch (error) {
//     console.log("search error:", error);
//     return res.status(500).json({
//       message: "Search failed",
//       success: false
//     });
//   }
// };








// const escapeRegex = (str = "") =>
//   String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// export const getSearchedCourses = async (req, res) => {
//   try {
//     let { searchQeury = "", categories = "", sort = "" } = req.query;

//     const safeQuery = escapeRegex(String(searchQeury).trim());
//     const parsedCategories =
//       typeof categories === "string" && categories.trim()
//         ? categories
//             .split(",")
//             .map((c) => c.trim())
//             .filter(Boolean)
//         : Array.isArray(categories)
//           ? categories
//           : [];

//     const courses = await Course.aggregate([
//       {
//         $match: {
//           isPublished: true,
//           $or: [
//             { title: { $regex: safeQuery, $options: "i" } },
//             { subTitle: { $regex: safeQuery, $options: "i" } },
//             { category: { $regex: safeQuery, $options: "i" } },
//           ],
//         },
//       },
//       {
//         $addFields: {
//           score: {
//             $add: [
//               {
//                 $cond: [
//                   {
//                     $regexMatch: {
//                       input: { $ifNull: ["$title", ""] },
//                       regex: safeQuery,
//                       options: "i",
//                     },
//                   },
//                   3,
//                   0,
//                 ],
//               },
//               {
//                 $cond: [
//                   {
//                     $regexMatch: {
//                       input: { $ifNull: ["$subTitle", ""] },
//                       regex: safeQuery,
//                       options: "i",
//                     },
//                   },
//                   2,
//                   0,
//                 ],
//               },
//               {
//                 $cond: [
//                   {
//                     $regexMatch: {
//                       input: { $ifNull: ["$category", ""] },
//                       regex: safeQuery,
//                       options: "i",
//                     },
//                   },
//                   1,
//                   0,
//                 ],
//               },
//             ],
//           },
//         },
//       },
//       {
//         $lookup: {
//           from: "users",
//           localField: "creator",
//           foreignField: "_id",
//           as: "creatorInfo",
//         },
//       },
//       {
//         $unwind: {
//           path: "$creatorInfo",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       {
//         $addFields: {
//           creator: {
//             $cond: [
//               { $ifNull: ["$creatorInfo._id", false] },
//               {
//                 _id: "$creatorInfo._id",
//                 name: "$creatorInfo.name",
//                 photoUrl: "$creatorInfo.photoUrl",
//               },
//               "$creator",
//             ],
//           },
//         },
//       },
//       {
//         $project: {
//           creatorInfo: 0,
//         },
//       },
//       { $sort: { score: -1 } },
//     ]);

//     let filteredCourses = courses;

//     if (parsedCategories.length > 0) {
//       filteredCourses = filteredCourses.filter((course) =>
//         parsedCategories.includes(course.category)
//       );
//     }

//     if (sort === "low") {
//       filteredCourses.sort((a, b) => Number(a.price ?? 0) - Number(b.price ?? 0));
//     } else if (sort === "high") {
//       filteredCourses.sort((a, b) => Number(b.price ?? 0) - Number(a.price ?? 0));
//     }

//     return res.status(200).json({
//       courses: filteredCourses,
//     });
//   } catch (error) {
//     console.log("search error:", error);
//     return res.status(500).json({
//       message: "Search failed",
//       success: false,
//     });
//   }
// };





const escapeRegex = (str = "") =>
  String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getSearchedCourses = async (req, res) => {
  try {
    // Keep the existing parameter name for compatibility
   const {
  query = "",
  categories = "",
  sort = "",
} = req.query;

const searchText = String(query).trim().toLowerCase();

    const tokens = searchText
      .split(/\s+/)
      .filter(Boolean);

    const parsedCategories =
      typeof categories === "string"
        ? categories.split(",").map((c) => c.trim()).filter(Boolean)
        : Array.isArray(categories)
          ? categories
          : [];

    // Every search word must match at least one searchable field
    const tokenConditions = tokens.map((token) => {
      const regex = escapeRegex(token);

      return {
        $or: [
          { title: { $regex: regex, $options: "i" } },
          { subTitle: { $regex: regex, $options: "i" } },
          { category: { $regex: regex, $options: "i" } },
        ],
      };
    });

    const matchConditions = {
      isPublished: true,
    };

    if (tokenConditions.length > 0) {
      matchConditions.$and = tokenConditions;
    }

    if (parsedCategories.length > 0) {
      matchConditions.category = { $in: parsedCategories };
    }

    const courses = await Course.aggregate([
      {
        $match: matchConditions,
      },
      {
        $lookup: {
          from: "users",
          localField: "creator",
          foreignField: "_id",
          as: "creatorInfo",
        },
      },
      {
        $unwind: {
          path: "$creatorInfo",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          creator: {
            $cond: [
              { $ifNull: ["$creatorInfo._id", false] },
              {
                _id: "$creatorInfo._id",
                name: "$creatorInfo.name",
                photoUrl: "$creatorInfo.photoUrl",
              },
              "$creator",
            ],
          },
        },
      },
      {
        $project: {
          creatorInfo: 0,
        },
      },
    ]);

    // Calculate relevance scores in JavaScript
    const normalizedCourses = courses.map((course) => {
      const title = String(course.title || "").toLowerCase();
      const subtitle = String(course.subTitle || "").toLowerCase();
      const category = String(course.category || "").toLowerCase();

      let score = 0;

      if (searchText) {
        // Exact title match
        if (title === searchText) {
          score += 10000;
        }

        // Title starts with the complete search phrase
        else if (title.startsWith(searchText)) {
          score += 7000;
        }

        // Title contains the complete search phrase
        else if (title.includes(searchText)) {
          score += 5000;
        }

        // Match individual search words
        const titleMatches = tokens.filter((word) =>
          title.includes(word)
        ).length;

        const subtitleMatches = tokens.filter((word) =>
          subtitle.includes(word)
        ).length;

        const categoryMatches = tokens.filter((word) =>
          category.includes(word)
        ).length;

        score += titleMatches * 500;
        score += subtitleMatches * 100;
        score += categoryMatches * 30;

        // Give extra priority when all words appear in the title
        if (tokens.length > 0 && titleMatches === tokens.length) {
          score += 2000;
        }

        // Complete subtitle match
        if (subtitle.includes(searchText)) {
          score += 300;
        }

        // Complete category match
        if (category === searchText) {
          score += 150;
        }
      }

      return {
        ...course,
        _searchScore: score,
      };
    });

    // Sort results
    if (sort === "low") {
      normalizedCourses.sort(
        (a, b) =>
          Number(a.price ?? 0) - Number(b.price ?? 0) ||
          b._searchScore - a._searchScore
      );
    } else if (sort === "high") {
      normalizedCourses.sort(
        (a, b) =>
          Number(b.price ?? 0) - Number(a.price ?? 0) ||
          b._searchScore - a._searchScore
      );
    } else {
      normalizedCourses.sort(
        (a, b) =>
          b._searchScore - a._searchScore ||
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    // Remove internal search score
    const filteredCourses = normalizedCourses.map(
      ({ _searchScore, ...course }) => course
    );

    return res.status(200).json({
      success: true,
      courses: filteredCourses,
    });

  } catch (error) {
    console.log("Search error:", error);

    return res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
};







export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.id;
    const courses = await Course.find({ creator: userId });

    return res.status(200).json({
      courses,
    });
  } catch (error) {
    console.log("error occoured in courses controller :", error);
    return res.status(500).json({
      success: false,
      message: "some error occoured in finding creator courses",
    });
  }
};

// export const updateCourse = async (req, res) => {
//   try {
//     const courseId = req.params.courseId;
//     const { title, subTitle, description, category, level, price, isPublished } = req.body;
//     const thumbnail = req.file;

//     let course = await Course.findById(courseId);

//     if (!course) {
//       return res.status(404).json({
//         message: "no course found",
//         success: false,
//       });
//     }
//     let updateThumbnail;
//     if (thumbnail) {
//       if (course.thumbnail) {
//         const publicId = course.thumbnail.split("/").pop().split(".")[0];
//         await deleteMedia(publicId);
//       }
//       updateThumbnail = await uploadMedia(thumbnail.path);
//     }
    
//     const parseIsPublished = isPublished === "true"

//     const updatedData = {
//       title,
//       subTitle,
//       description,
//       category,
//       level,
//       price,
//       isPublished:parseIsPublished
//     };

//     if (updateThumbnail) {
//       updatedData.thumbnail = updateThumbnail?.secure_url;
//     }

//     course = await Course.findByIdAndUpdate(courseId, updatedData, {
//       new: true,
//     });

//     return res.status(200).json({
//       course,
//       message: "course updated successfully",
//     });
//   } catch (error) {
//     console.log("error occoured in update course middleware :", error);
//     return res.status(500).json({
//       message: "course updation faild",
//       success: false,
//     });
//   }
// };



export const updateCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const { title, subTitle, description, category, level, price, isPublished } = req.body;
    const thumbnail = req.file;

    let course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        message: "no course found",
        success: false,
      });
    }

    let updateThumbnail;
    if (thumbnail) {
      if (course.thumbnail) {
        const publicId = course.thumbnail.split("/").pop().split(".")[0];
        await deleteMedia(publicId);
      }
      // Pass the file object (with buffer) instead of thumbnail.path
      updateThumbnail = await uploadMedia(thumbnail);
    }

    const parseIsPublished = isPublished === "true" || isPublished === true;

    const updatedData = {
      title,
      subTitle,
      description,
      category,
      level,
      isPublished: parseIsPublished,
    };

    if (price !== undefined && price !== "" && price !== "undefined") {
      const numericPrice = Number(price);
      if (!Number.isNaN(numericPrice)) {
        updatedData.price = numericPrice;
      }
    }

    if (updateThumbnail?.secure_url) {
      updatedData.thumbnail = updateThumbnail.secure_url;
    }

    course = await Course.findByIdAndUpdate(courseId, updatedData, {
      returnDocument: "after",
      runValidators: true,
    });

    return res.status(200).json({
      course,
      message: "course updated successfully",
    });
  } catch (error) {
    console.log("error occoured in update course middleware :", error);
    return res.status(500).json({
      message: "course updation faild",
      success: false,
    });
  }
};




// export const getCourse = async (req, res) => {
//   try {
//     const courseId = req.params.courseId;

//     const course = await Course.findById(courseId);
//     if (!course) {
//       return res.status(404).json({
//         message: "course not found",
//         success: false,
//       });
//     }

//     return res.status(200).json({
//       course,
//     });
//   } catch (error) {
//     console.log("error from getCourse controller: ", error);
//     return res.status(500).json({
//       message: "fetching course failed",
//       success: false,
//     });
//   }
// };





export const createLecture = async (req, res) => {
  try {
    const { lectureTitle } = req.body;
    const courseId = req.params.courseId;

    if (!courseId || !lectureTitle) {
      return res.status(400).json({
        message: "title to lecture is required",
        success: false,
      });
    }

    const lecture = await Lecture.create({ lectureTitle });
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        message: "course not found",
        success: false,
      });
    }
    course.lectures.push(lecture._id);
    console.log(course.level);
    await course.save();

    return res.status(201).json({
      course,
      success: true,
      message: "lecture to course added successfully",
    });
  } catch (error) {
    console.log("error in create Lecture controller ", error);
    return res.status(500).json({
      message: "failed to create lecture",
      success: false,
    });
  }
};

export const getLectures = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("lectures");

    if (!course) {
      return res.status(404).json({
        message: "course not found",
        success: false,
      });
    }
    res.status(200).json({
      lectures: course.lectures,
    });
  } catch (error) {
    console.log("error in get Lectures controller ", error);
    return res.status(500).json({
      message: "failed to get lectures",
      success: false,
    });
  }
};

export const updateLecture = async (req, res) => {
  try {
    const { lectureTitle, videoInfo, isPreviewFree } = req.body;
    const { courseId, lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);

    // if (!lectureTitle && !videoInfo && !isPreviewFree) {
    //   return res.status(500).json({
    //     success:false,
    //     message:"nothing to upadte"
    //   })
    // }

    if (!lecture) {
      return res.status(404).json({
        success: false,
        message: "lecture not found",
      });
    }
    if (lectureTitle) {
      lecture.lectureTitle = lectureTitle;
    }
    if (videoInfo?.lectureUrl && videoInfo?.publicId) {
      if (lecture.publicId) {
        await deleteVideo(lecture.publicId);
      };

      lecture.lectureUrl = videoInfo.lectureUrl;
      lecture.publicId = videoInfo.publicId;
    }
    if (isPreviewFree !== undefined) {
      lecture.isPreviewFree = isPreviewFree;
    }
    await lecture.save();

    const course = await Course.findById(courseId);

    if (course && !course.lectures.includes(lecture._id)) {
      course.lectures.push(lecture._id);
      await course.save();
    }
    return res.status(200).json({
      lecture,
      success: true,
      message: "lecture updated successfully",
    });
  } catch (error) {
    console.log("error from update lecture controller: ", error);
    return res.status(500).json({
      success: false,
      message: "updating lecture failed ",
    });
  }
};

export const deleteLecture = async (req, res) => {
  try {
    const lectureId = req.params.lectureId;
    const lecture = await Lecture.findByIdAndDelete(lectureId);

    if (!lecture) {
      return res.status(404).json({
        message: "no lecture found to delete",
      });
    }
    
    if (lecture.publicId) {
      await deleteVideo(lecture.publicId);
    }

    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } },
    );
    return res.status(200).json({
      success: true,
      message: "lecture removed successfully",
    });
  } catch (error) {
    console.log("error from delete lecture controller: ", error);
    return res.status(500).json({
      success: false,
      message: "deleting lecture failed ",
    });
  }
};

export const getLectureById = async (req, res) => {
  try {
    const lectureId = req.params.lectureId;

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({
        success: false,
        message: "lecture not found",
      });
    }
    return res.status(200).json({
      lecture,
      success: true,
    });
  } catch (error) {
    console.log("error from getLectureById controller: ", error);
    return res.status(500).json({
      success: false,
      message: "finding lecture failed ",
    });
  }
};

export const toglePublish = async (req, res) => {
  try {
    const courseId = req.params.courseId
    const {publish} = req.query
    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({
        success:false,
        message:"course not found"
      })
      
    }
    // console.log("publish value:", publish)
    course.isPublished = publish === "true"
    await course.save()
    const pubStatus = publish === "true" ? "published" : "private"

    return res.status(200).json({
      success:true,
      message:`course is set ${pubStatus}`
    })
    
  } catch (error) {
    console.log("error in togle publish controller : ", error)
  }



}











export const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Optional: ensure only the course creator (or admin) can delete it
    if (course.creator?.toString() !== req.id?.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this course",
      });
    }

    // Delete thumbnail from Cloudinary if present
    if (course.thumbnail) {
      const publicId = course.thumbnail.split("/").pop().split(".")[0];
      if (publicId) {
        await deleteMedia(publicId);
      }
    }

    // Delete associated lectures and their Cloudinary videos
    if (Array.isArray(course.lectures) && course.lectures.length > 0) {
      const lectures = await Lecture.find({ _id: { $in: course.lectures } });

      for (const lecture of lectures) {
        if (lecture.publicId) {
          await deleteVideo(lecture.publicId);
        }
      }

      await Lecture.deleteMany({ _id: { $in: course.lectures } });
    }

    await Course.findByIdAndDelete(courseId);

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleteCourse controller:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete course",
    });
  }
};