// const student = {
//   name: "Rahul",

//   greet() {
//     console.log(this.name);
//   }
// };

// student.greet();


name = "Jay"
const student = {
  name: "Rahul",

  greet() {
    console.log(name);
    console.log(this.name);
  }
};

const grt = student.greet;
student.greet();

grt();

// // console.log()

// 'use strict'
// console.log("Global: ", this);


// function testThis() {
//     console.log("Function:", this)
// }
// testThis();

/*
| Environment | Location  | Strict? | `console.log(this)`   |
| ----------- | --------- | ------- | --------------------- |
| Browser     | Top level | No      | `window`              |
| Browser     | Function  | No      | `window`              |
| Browser     | Top level | Yes     | `window`              |
| Browser     | Function  | Yes     | `undefined`           |
| Node.js     | Top level | No      | `{}`                  |
| Node.js     | Function  | No      | `global`              |
| Node.js     | Top level | Yes     | `{}`                  |
| Node.js     | Function  | Yes     | `undefined`           |
*/

// 'use strict'
// const userAccount = {
//   balance: 5000,
//   withdraw(amount) {
//     this.balance -= amount; 
//     console.log(`Remaining balance: $${this.balance}`);
//   }
// };

// const wtd = userAccount.withdraw

// userAccount.withdraw(500)
// wtd(500);



// Tape and Glue method
// const user = {
//   name: "Jay",
//   greetDelayed() {  
//     const self = this;

//     setTimeout(function() {
//       console.log(self.name); 
//     }, 1000);
//   }
// };
// user.greetDelayed(); 


// ES6

// Arrow function, don't have my own this. They capture this from their outer lexical environment
// const user = {
//   name: "Jay",
//   greetDelayed() { 

//     setTimeout(() =>  {
//       console.log(this.name); 
//     }, 1000);
//   }
// };

// user.greetDelayed(); 


// Call, apply, bind

// Call: Immediately invokes the function with parameters

function greet(city, country) {
  console.log(
    `Hi, I am ${this.name} from ${city}, ${country}`
  );
}

const person = {
  name: "Jay"
};

// greet.call(person, "Bangalore", "India");

// // Apply: But call, it takes parameters in array
// greet.apply(person, ["Bangalore", "India"]);


// Bind: Attaches the function to the object but doesn't invoke it

const boundFn = greet.bind(person);

boundFn("Mumbai", "India");

// this.fnName.bind(this)