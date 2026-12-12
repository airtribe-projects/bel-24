const bcrypt = require('bcrypt');
const SALT_ROUND = 5;
const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
const mongoose = require('mongoose');

let usersModel;
const { registerUser, loginUser } = require("../../src/controllers/usersController");
const { MongoMemoryServer } = require('mongodb-memory-server');



let mongoServer; 

/* Hooks
1. BeforeAll --> Before everything
2. AfterAll --> After Everything
3. BeforeEach -- Before every test
4. AfterEach --> After every test
*/

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = await mongoServer.getUri();
    console.log(uri);
    await mongoose.connect(uri);

    console.log("MongoDB Connected:", mongoose.connection.readyState);

    userModel = require("../../src/models/usersModel");
}, 5000)

afterAll(async () => {
    await mongoose.disconnect();
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
}, 5000)

describe("User Authentication Tests", () => {
    it('Should Register a new user successfully with all fields', async () => { 
        const user = {
            name: "John Doe",
            email: "test@example.com",
            password: "password123",
            role: "user"
        };
        
        const plainTextPassword = user.password;  

        const dbUser = await registerUser(user);

        expect(dbUser).toHaveProperty("_id");
        expect(dbUser.name).toBe(user.name);
        expect(dbUser.email).toBe(user.email);
        expect(dbUser.role).toBe(user.role);
        // expect(bcrypt.compareSync(plainTextPassword, dbUser.password)).toBe(true); 
    })
})





