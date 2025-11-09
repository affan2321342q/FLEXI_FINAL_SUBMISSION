const express = require('express');
const router = express.Router();
const {
  getCourseProgress,
  markLessonComplete,
  getMyCoursesProgress,
  resetCourseProgress,
} = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.get('/my-courses', protect, getMyCoursesProgress);
router.route('/:courseId')
  .get(protect, getCourseProgress)
  .delete(protect, resetCourseProgress);
router.post('/:courseId/lesson/:lessonId', protect, markLessonComplete);

module.exports = router;