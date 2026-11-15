require('dotenv').config();
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).send("Hello World");
})

// console.log(process.env)

const PORT = parseInt(process.env.PORT);
app.listen(PORT, () => {
    console.log("Server is running on port: ", PORT)
})


