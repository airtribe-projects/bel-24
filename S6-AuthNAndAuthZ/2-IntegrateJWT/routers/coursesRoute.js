const express = require('express');
const router = express.Router();

const {getAllCourses, getCourseById, createAcourse} = require('../controllers/coursesController');

router.get('/', getAllCourses);
router.post('/', createAcourse);
router.get("/:courseId", getCourseById);

module.exports = router;