const express = require("express");
const router = express.Router();
const {registerUser, loginUser} = require("../controllers/usersController");

router.post("/register", async (req, res) => {
    const user = req.body;
    const dbUser = await registerUser(user);
    res.status(201).send(dbUser);
});

router.post("/login",  async (req, res) => {
    const { email, password } = req.body;
    let token;
    try {
        token = await loginUser(email, password);
    } catch (e) {
        res.status(404).send({"message": "User not found"});
    }
    
    return res.status(200).send({token: token});
});

module.exports = router;
