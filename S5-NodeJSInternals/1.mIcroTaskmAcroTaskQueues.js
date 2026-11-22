// Example 1
// setTimeout(() => {
//     console.log("Main Timer")
// }, 0)

// console.log("Main script");



// Event Loop
// while(true) {
//     1. If callstack is empty
//     2. if there are any events that can be scheduled
// }



// Example 2

// Promise.resolve().then(() => {
//     console.log("PC");   
// })

// console.log("MS");


// Example 3:


// setTimeout(() => {
//     console.log("MT")
// }, 0)


// Promise.resolve().then(() => {
//     console.log("PC");   
// })

// console.log("MS");


// Example 4
// for (let i=0; i< 10; i++) {
//     setTimeout(() => {
//         console.log(`MT ${i}`)
//     }, 0)


//     Promise.resolve().then(() => {
//         console.log(`PC ${i}`);   
//     });
// }


// Example 5
// setTimeout(() => {
//     console.log("MT")
// }, 0)


// Promise.resolve().then(() => {
//     console.log("PC");   
//     Promise.resolve().then(() => {
//         console.log("IP");  // Inner Promise   
//     })
// })

// console.log("MS");



// Example 6
setTimeout(() => {
    console.log("OT")
    Promise.resolve().then(() => {
        console.log("IP");   
    })

}, 0)    


Promise.resolve().then(() => {
    console.log("OP");   
    setTimeout(() => {
        console.log("IT")
    }, 0)    
})

console.log("MS");

