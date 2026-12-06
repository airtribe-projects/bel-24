const courses = require('../models/coursesModel');

const getAllCourses =  () => {
    // let courseList;
    // for (let i=0; i< 100; i++) {
    //     courseList = courses.find();
    // }
    
    // return courseList;
    return courses.find();
};

const getCourseById = (courseId) => {
    const course = courses.findById(parseInt(courseId));
    return course;
};


const createACourse = (course) => {
    return courses.create(course);
}

module.exports = {getAllCourses, getCourseById, createACourse};