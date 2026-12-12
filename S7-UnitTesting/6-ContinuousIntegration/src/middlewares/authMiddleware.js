const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

const isAuthorized = (req, res, next) => {
    const token = req.headers.authorization;
    
    if(!token) {
        return res.status(400).send({message: "Token is required"});
    }
    
    let decodedToken;

    try {
        // console.log("Calling JWT Verify");
        // console.log(token, JWT_SECRET_KEY);
        decodedToken = jwt.verify(token, JWT_SECRET_KEY);
    } catch (e) {
        // console.log("JWT Verification failed", token);
        return res.status(401).send({message: "Invalid Token"});
    }
    req.decodedToken = decodedToken;
    next();
}

module.exports = {isAuthorized};