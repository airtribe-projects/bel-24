const coursesController = require("../../src/controllers/coursesController");
const coursesModel = require("../../src/models/coursesModel");

// Shown an intent that the model would be mocked
jest.mock("../../src/models/coursesModel");


describe("Testing courses controller", () => {
    describe("Testing getAllCourses method of the courses controller", () => {
        test("Should return all the courses", () => {
            const mockCourses = [{ _id: "1", name: "Course 1" }, { _id: "2", name: "Course 2" }];
            // Mocking find method, providing a concrete mock implementation of find
            coursesModel.find.mockReturnValue(mockCourses);
            const result = coursesController.getAllCourses(); 
            expect(result).toBe(mockCourses);
            expect(coursesModel.find).toHaveBeenCalledTimes(1);

        });
    }); 

    describe("Test getCourseById method", () => {
        it("Should return a course if found", () => {
            const mockCourse = { _id: "1", name: "Course 1" };
            
            coursesModel.findById = jest.fn().mockImplementation((id) => {
                return id === 3 ? mockCourse: null;
            })

            const result = coursesController.getCourseById("3");
            expect(result).toBe(mockCourse);
            expect(coursesModel.findById).toHaveBeenCalledTimes(1);
            //  Testing that model has been called with an integer value
            expect(coursesModel.findById).toHaveBeenCalledWith(3);
        }); 

        it("Should throw an error if course is not found", () => {

            // const mockCourse = { _id: "1", name: "Course 1" };
            
            coursesModel.findById = jest.fn().mockImplementation((id) => {
                throw new Error("Course Not Found");
            })

            // const result = coursesController.getCourseById("999");
            // expect(result).toThrow("Course Not Found");
            expect(() => coursesController.getCourseById("999")).toThrow("Course Not Found");
            expect(coursesModel.findById).toHaveBeenCalledWith(999);

        })
    });

    describe("Test creation of course", () => {
        test("Should create and return a course", () => {
            const mockCourse = { name: "New Course" };
            const savedCourse = { _id: "3", ...mockCourse };
            coursesModel.create.mockReturnValue(savedCourse);

            const result =  coursesController.createACourse(mockCourse);

            expect(result).toBe(savedCourse);

            expect(coursesModel.create).toHaveBeenCalledWith(mockCourse);

        })
    })



})
