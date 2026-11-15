const asyncFunction1 = (cb) => {
    setTimeout(() => {
        console.log("Async Function 1");            
        cb();
        cb();
        cb();
    }, 1000);
};

const asyncFunction2 = (cb) => {
    setTimeout(() => {
        console.log("Async Function 2");
        cb();
    }, 1000);
};

const asyncFunction3 = (cb) => {
    setTimeout(() => {
        console.log("Async Function 3");
        cb();
    }, 1000);
};


// Callback Hell / Pyramid of Doom
const main =  () => {
    console.log("Step 1");
    asyncFunction1(() => {
        asyncFunction2(() => {
            asyncFunction3(() => {
                console.log("All Done");
            });
        });
    });
    console.log("Step 2");
};

main();



// Splitting CBs to isolated functions
// const cb3 = () => {
//     console.log("All Done");
// }

// const cb2 = () => {
//     asyncFunction3(cb3);
// }

// const cb1 = () => {
//     asyncFunction2(cb2);
// }


// const main =  () => {
//     console.log("Step 1");
//     asyncFunction1(cb1);
//     console.log("Step 2");
// };

// main();

// Linting
// Lines of code that a function
// Total charcters in line ==> 70-75

//