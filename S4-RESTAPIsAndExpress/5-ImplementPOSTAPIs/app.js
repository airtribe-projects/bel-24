require('dotenv').config();
const express = require('express');
const app = express();
// library ==> body-parser
// app.use(bodyParser);
app.use(express.json());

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

// Logger Middleware
const logger = (req, res, next) => {
    console.log(`${req.method}: Request recieved on ${req.url}`);
    next()
}

app.use(logger);

app.get('/', (req, res) => {
    res.status(200).send("Hello World");
});

app.get('/api/v1/courses',  (req, res) => {
    res.send(courses);
});

app.post('/api/v1/courses',  (req, res) => {
    console.log("Request Body:", req.body); 
    const course = req.body;
    course['id'] = courses.length;
    courses.push(course); 
    res.send(course);
});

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


