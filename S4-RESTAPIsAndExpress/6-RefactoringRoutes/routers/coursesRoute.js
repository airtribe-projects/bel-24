const {courses} = require('../models/coursesModel');
const express = require('express');
const router = express.Router();


router.get('/',  (req, res) => {
    res.send(courses);
});

router.post('/',  (req, res) => {
    console.log("Request Body:", req.body); 
    const course = req.body;
    course['id'] = courses.length;
    courses.push(course); 
    res.send(course);
});

router.get("/:courseId", (req, res) => {
    // console.log(courses);
    const courseId = parseInt(req.params.courseId);
    const course =  courses[courseId];
    
    if (!course) return res.status(404).send("Course not found");
    
    return res.send(course);
});

module.exports = router;