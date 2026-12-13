const usersModel = require("../models/usersModel");
const bcrypt = require('bcrypt');
const SALT_ROUND = 5;
const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

const registerUser = async (reqUser) => {
    const user = {...reqUser};
    user.password = bcrypt.hashSync(user.password,SALT_ROUND )
    const dbUser = await usersModel.create(user);
    return dbUser;
};
 
const loginUser = async (email, password) => {
    
    const body = {
        email: email
    };

    const dbUser = await usersModel.findOne(body);

    if (!dbUser) {
        throw new Error("User not found");
    }


    // const userHashedPassword = bcrypt.hashSync(password, SALT_ROUND);
    // console.log(dbUser.password, userHashedPassword);
    // const isSamePassword = dbUser.password == userHashedPassword;
   
    const isSamePassword = bcrypt.compareSync(password, dbUser.password);
   
    if (!isSamePassword) {
        throw new Error("Invalid Password");
    }

    const token = jwt.sign({id: dbUser.id, role: dbUser.role}, JWT_SECRET_KEY, {expiresIn: '1h'});
    return {status: "ok", token};
}


module.exports = {registerUser, loginUser};