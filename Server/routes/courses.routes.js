import express from "express"
import { authenticationMiddleware } from "../middleware/isAuthenticated.js"
import { createCourse, createLecture, deleteCourse, deleteLecture, getCourse, getCourses, getCreatorCourses, getLectureById, getLectures, getSearchedCourses, toglePublish, updateCourse, updateLecture } from "../controllers/coursesController.js"
import upload from "../utils/multer.js"
import { adminOnly } from "../middleware/isAuthorised.js"
const router = express.Router()

router.route("/").post(authenticationMiddleware,createCourse)
router.route("/home").get(getCourses)
router.route("/search").get(getSearchedCourses)
router.route("/").get(authenticationMiddleware,getCreatorCourses)
router.route("/:courseId").get(getCourse)
router.route("/:courseId").put(authenticationMiddleware,upload.single("thumbnail"),updateCourse)
router.route("/:courseId/lectures").post(authenticationMiddleware,adminOnly,createLecture)
router.route("/:courseId/lectures").get(authenticationMiddleware, getLectures)
router.route("/:courseId/lectures/:lectureId").post(authenticationMiddleware,adminOnly,updateLecture)
router.route("/lectures/:lectureId").get(authenticationMiddleware,getLectureById)
router.route("/lectures/:lectureId").delete(authenticationMiddleware,adminOnly,deleteLecture)
router.route("/:courseId").delete(authenticationMiddleware,deleteCourse)
// router.route("/:courseId").patch(authenticationMiddleware,toglePublish)

export default router;