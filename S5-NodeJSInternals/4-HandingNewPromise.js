// Example 1:New promise
// Code is evaluated in synchronous manner, except for the resolve()
// function wrappedPromise() {
//   return new Promise((resolve) => {
//     console.log("Inside Promise executor");

//     resolve("done");
//   });
// }

// wrappedPromise()
//     .then((val) => {
//         console.log("Promise then:", val)
//     });

// console.log("End of script");


// Example 2:
// function wrappedPromise() {
//   return new Promise((resolve) => {
//     console.log("Inside Promise executor");

//     process.nextTick(() => {
//       console.log("process.nextTick inside Promise");
//     });

//     setTimeout(() => {
//       console.log("setTimeout inside Promise");
//     }, 0);

//     Promise.resolve().then(() => {
//       console.log("Promise.then inside Promise");
//     });

//     resolve("done");
//   });
// }

// wrappedPromise().then((val) => console.log("Promise then:", val));

// console.log("End of script");



// Example 3:
function wrappedPromise() {
  return new Promise((resolve) => {
    console.log("Inside Promise executor");

    process.nextTick(() => {
      console.log("process.nextTick inside Promise");
    });

    setTimeout(() => {
      console.log("setTimeout inside Promise");
    }, 0);

    Promise.resolve().then(() => {
      console.log("Promise.then inside Promise");       //P1
      Promise.resolve().then(() => {
        console.log("Nested Promise.then");             //P2
      });  

    });

    resolve("done");                                    //P3
  });
}

wrappedPromise().then((val) => console.log("Promise then:", val));

console.log("End of script");