require('dotenv').config();
const express = require('express');
const {logger} = require('./middlewares/loggerMiddleware');

const {isAuthorized} = require('./middlewares/authMiddleware');

const mongoose = require("mongoose");   // ODM, ORM
const MONGODB_URI = process.env.MONGODB_URI;

// const {MongoClient} = require('mongodb');

// const client = new MongoClient(process.env.MONGODB_URI);


const coursesRouter = require('./routers/coursesRoute');
const usersRouter = require('./routers/usersRoute');


const app = express();
app.use(express.json());
app.use(logger);
// app.use(isAuthorized);
app.use("/api/v1/courses", isAuthorized, coursesRouter);
app.use("/api/v1/users", usersRouter);

app.get('/', (req, res) => {
    res.status(200).send("Hello World");
});

const PORT = parseInt(process.env.PORT);


// Application Bootstrapping
// Multiple Dependencies ==> Use Promise.all
// async function connectToMongoDB() {
//   try {
//     await client.connect();
//     console.log("You successfully connected to MongoDB!");

//     app.listen(PORT, (err) => {
//         if (err) {
//             console.log(err)
//         }
//         console.log("Server is running on port: ", PORT)
//     })
//     return client;
//   } catch (err) {
//     console.dir(err);
//   }
// }

// connectToMongoDB()

mongoose.connect(MONGODB_URI)
        .then(() => {
          console.log("Connected to MongoDB via mongoose");
          app.listen(PORT, (err) => {
              if (err) {
                  console.log(err)
              }
              console.log("Server is running on port: ", PORT)
          })
        });


