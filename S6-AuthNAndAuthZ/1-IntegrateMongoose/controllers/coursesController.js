const {courses} = require('../models/coursesModel');

const getAllCourses =  (req, res) => {
    res.send(courses);
};

const createAcourse = (req, res) => {
    console.log("Request Body:", req.body); 
    const course = req.body;
    course['id'] = courses.length;
    courses.push(course); 
    res.send(course);
}

const getCourseById = (req, res) => {
    // console.log(courses);
    const courseId = parseInt(req.params.courseId);
    const course =  courses[courseId];
    
    if (!course) return res.status(404).send("Course not found");
    
    return res.send(course);
};


module.exports = {getAllCourses, getCourseById, createAcourse};