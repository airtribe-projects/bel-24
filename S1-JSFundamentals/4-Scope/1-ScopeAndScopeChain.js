/* Scope: Which part of the code can accessed a variable.
    Global
    Function
    Block
*/


// Global Scope
// let school = "ABC";

// function greet() {
//   console.log(school);
// }

// console.log(school);

// greet();


// Function Scope

// let school = "ABC";

// function greet() {
//     let address = "bangalore";
//     console.log(school, address);
//     function xyz() {
//         console.log(address); 
//     }

//     xyz();
// }

// greet();

// console.log(school, address);


// Block Scope

// {
//     let blockScope = "true";
//     console.log(blockScope);   
// }

// console.log(blockScope);


// var --> global and function scope but it doesn't have block scope

// {
//     var blockScope = "true";
//     console.log(blockScope);   
// }

// console.log(blockScope);


let school = "ABC";

function greet() {
    let address = "bangalore";
    console.log(school, address);
}

greet();

// console.log(school, address);
