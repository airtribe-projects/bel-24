const { expectFailure } = require('node:test');
const {add} = require('../../src/utils/sample');

// Defines a Test Suite
// Collection of tests
// Test Driven Development (TDD)
describe("Test addition of 2 numbers", () => {
    test("Should add 2 positive numbers", () => {
        const total = add(1,2);
        expect(total).toBe(3);
    });
    

    test("Should add 2 negative numbers", () => {
        const total = add(-1,-2);
        expect(total).toBe(-3);
    });


    test("Should have two params", () => {
        const total = add();
        expect(total).toBe(null);
    });


    test("Should accept only numbers", () => {
        const total = add(1, "Jay");
        expect(total).toBe(null);
    });
    
})