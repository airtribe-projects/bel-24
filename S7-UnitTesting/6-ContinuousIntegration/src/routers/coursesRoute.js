const express = require('express');
const router = express.Router();
const {isAuthorized} = require('../middlewares/authMiddleware');
router.use(isAuthorized);

const {getAllCourses, getCourseById, createACourse} = require('../controllers/coursesController');

router.get('/', (req,res) => {
    const courses = getAllCourses();
    return courses;
});
router.post('/', (req,res) => { 
    if (req.decodedToken.role != "admin"){
        return res.status(401).send({ message: "Admin privilges required" });   
    }
    const course =  req.body;
    const dbCourse = createACourse(course);
    res.status(200).send(dbCourse);
});
router.get("/:courseId", (req,res) => { 
    const id = req.params.id;
    const dbCourse =  getCourseById(id);
    if (!dbCourse) {
        return res.status(404).send({message: "Course not found"});   
    }
    return res.status(200).send(dbCourse);
});

module.exports = router;