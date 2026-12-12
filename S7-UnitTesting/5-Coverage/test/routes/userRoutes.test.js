const request = require('supertest');

const express = require('express');
const {registerUser, loginUser} = require('../../src/controllers/usersController');

jest.mock("../../src/controllers/usersController");

const router = require("../../src/routers/usersRoute"); 

const app = express();
app.use(express.json());
app.use(router);

describe('User Authentication Routes', () => {
    describe('POST /register', () => {
        it('should successfully register a user', async () => {
            const user = {
                name: "John Doe",
                email: "john@example.com",
                password: "password123",
                role: "user"
            };

            // Mock the registerUser function to return the user object 
            // mockResolvedValue --> Async function
            // mockReturnedValue --> Sync function
            registerUser.mockResolvedValue(user);
            const response = await request(app)
                        .post('/register')
                        .send(user)
                        .expect(201);
            // toBe --> Which should be used for primitive comparison
            // toEqual --> Compare reference types
            // expect(response.body).toBe(user); 
            expect(response.body).toEqual(user); 
        });

        it('should return an error if login fails (user not found)', async () => {
            const user = {
                email: "nonexistent@example.com",
                password: "password123"
            };

            loginUser.mockRejectedValue(new Error("User not found"));

            const response = await request(app)
                .post('/login')
                .send(user)
                .expect(404);

            expect(response.body.message).toBe("User not found");
        });
    })
})



