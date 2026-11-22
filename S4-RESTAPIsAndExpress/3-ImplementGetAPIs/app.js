require('dotenv').config();
const express = require('express');

const app = express();

// Design Course Rating applicaiton
// - Get all courses: GET /api/v1/courses
// - Get one single course: GET /api/v1/courses/courseId

const courses = [
    {
        id: 1,
        name: 'node.js',
        rating: 4.5,
        description: "Learn node js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    },
    {
        id: 2,
        name: 'React.js',
        rating: 4.5,
        description: "Learn React js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    },
    {
        id: 3,
        name: 'node.js',
        rating: 4.5,
        description: "Learn node js",
        instructions: "JC",
        difficulty: "Begineer",
        price: 200
    }
]

app.get('/', (req, res) => {
    res.status(200).send("Hello World");
});


// - Get all courses: GET /api/v1/courses
// Oprional queryb parameters
app.get('/api/v1/courses', (req, res) => {
    console.log(req.query);

    res.send(courses);
});


// 3. API for getting a single course
// DRY ==> Don't repeat yourself
// app.get("/api/v1/courses/0", (req, res) => {
//     return res.send(courses[0]);
// })

// app.get("/api/v1/courses/1", (req, res) => {
//     return res.send(courses[1]);
// })

// app.get("/api/v1/courses/2", (req, res) => {
//     return res.send(courses[2]);
// })

app.get("/api/v1/courses/:courseId", (req, res) => {
    // Access the courseId  param
    const courseId = parseInt(req.params.courseId);
    const course =  courses[courseId];
    
    if (!course) return res.status(404).send("Course not found");
    
    return res.send();
})




// console.log(process.env)

const PORT = parseInt(process.env.PORT);
app.listen(PORT, () => {
    console.log("Server is running on port: ", PORT)
})


