// function test() {
//     test();
// }

// test()

setTimeout(() => {
    console.log("T1");
})

function recursiveNextTick() {
    process.nextTick(recursiveNextTick);  
}

recursiveNextTick();

Promise.resolve().then(() => {
    console.log("P1");
})


console.log("MS");
