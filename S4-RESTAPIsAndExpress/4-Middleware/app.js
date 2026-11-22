require('dotenv').config();
const express = require('express');

const app = express();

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

// Middleware
const logger = (req, res, next) => {
    console.log(`${req.method}: Request recieved on ${req.url}`);
    next()
}

app.use(logger);
const logger2 = (req, res, next) => {
    console.log(`Logger 2: ${req.method}: Request recieved on ${req.url}`);
    next()
}



app.get('/', (req, res) => {
    res.status(200).send("Hello World");
});



app.get('/api/v1/courses',  (req, res) => {
    res.send(courses);
});

app.use(logger2);
app.get("/api/v1/courses/:courseId", (req, res) => {
    const courseId = parseInt(req.params.courseId);
    const course =  courses[courseId];
    
    if (!course) return res.status(404).send("Course not found");
    
    return res.send(course);
})

const PORT = parseInt(process.env.PORT);
app.listen(PORT, () => {
    console.log("Server is running on port: ", PORT)
})


