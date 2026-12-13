const bcrypt = require('bcrypt');
const SALT_ROUND = 5;
const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
const mongoose = require('mongoose');

const usersModel = require("../../src/models/usersModel")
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
    // console.log(uri);
    await mongoose.connect(uri);

    // console.log("MongoDB Connected:", mongoose.connection.readyState);

}, 5000)

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongoServer.stop();
}, 5000)

beforeEach(async () => {
    await usersModel.deleteMany({});
})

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
        expect(bcrypt.compareSync(user.password, dbUser.password)).toBe(true); 
        // console.log(user.password, plainTextPassword, dbUser.password);
        // // expect(bcrypt.compareSync(plainTextPassword, dbUser.password)).toBe(true); 
    })

    // Handling Async Errors
    it('should throw an error if name is missing', async () => {
            const user = {
                email: "test2@example.com",
                password: "password123",
                role: "user"
            };
        await expect(registerUser(user)).rejects.toThrow("User validation failed: name: Path `name` is required.");
    });

    it('should throw an error if email is already in use', async () => {
        const user1 = {
            name: "John Doe",
            email: "test@example.com",
            password: "password123",
            role: "user"
        };

        const user2 = {
            name: "Jane Doe",
            email: "test@example.com", // Same email
            password: "password456",
            role: "admin"
        };

            // Register first user
        await registerUser(user1);

            // Try to register second user with the same email
        await expect(registerUser(user2)).rejects.toThrow("E11000 duplicate key error collection");
    });

})





