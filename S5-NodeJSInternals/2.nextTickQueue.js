// process.nextTick --> mIcroTaskQueue
// Example
// setTimeout(() => {
//     console.log("MT")
// }, 0)


// Promise.resolve().then(() => {
//     console.log("PC");   
// })

// console.log("MS");

// process.nextTick(() => console.log('NT'));


// Example 2
// setTimeout(() => {
//     console.log("MT")
// }, 0)


// process.nextTick(() => console.log('NT 1'));

// Promise.resolve().then(() => {
//     console.log("PC 1");   

// })


// process.nextTick(() => console.log('NT 2'));

// Promise.resolve().then(() => {
//     console.log("PC 2");   

// })

// console.log("MS");


// Example 3

setTimeout(() => {
    console.log("T2")
    Promise.resolve().then(() => {
        console.log("IP");
        process.nextTick(() => console.log('NT'));
   
    })
}, 0)

setTimeout(() => {
    console.log("T1")
}, 0)


console.log("MS");



