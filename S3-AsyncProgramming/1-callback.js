
// ------------- Library ----------------------
const asyncFunction = (cb) => {
    setTimeout(() => {
        console.log('In Between');
        cb();
        cb();
        cb();
    }, 1000);
}


// -----------Service Code ---------------
const callbackFn = () => {
    console.log('End');
    // Deducts amount from users wallet
}

const main = () => {
    console.log('Start');
    asyncFunction(callbackFn);
}



// const main = () => {
//     console.log('Start');
//     asyncFunction(() => console.log("End"));
// }

main();



// const asyncFunction =  async () => {
//     await setTimeout(async () => {
//         console.log('In Between');
//     }, 1000);
// }
// const main = async () => {
//     console.log('Start');
//     await asyncFunction();
//     console.log("End")
// }

// main();


/* Fundamental Problems of Callback: 
1. Inverted Ownership of callback function. The async funtions calls the callback.

Callback Hell / Pyramid of Doom
Anti pattern
*/ 