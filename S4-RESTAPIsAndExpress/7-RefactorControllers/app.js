require('dotenv').config();
const express = require('express');
const {logger} = require('./middlewares/loggerMiddleware');

const coursesRouter = require('./routers/coursesRoute');


const app = express();
app.use(express.json());
app.use(logger);
app.use("/api/v1/courses", coursesRouter);
// app.use("/api/v2/courses", coursesRouterV2);

app.get('/', (req, res) => {
    res.status(200).send("Hello World");
});

const PORT = parseInt(process.env.PORT);
app.listen(PORT, (err) => {
    if (err) {
        console.log(err)
    }
    console.log("Server is running on port: ", PORT)
})
