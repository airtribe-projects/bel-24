/* mAcroTaskQueue (6 phases --> Queue)
1. Timer Phase: setTimeout, setInterval
2. Pending Callback phase: (Application developers don't need to worry about them)
    -   Low level errors: TCP errors, DNS errors, DB calls
3. Idle/Prepare Phase: Internally used by NodeJS to maintain eventloop. Generally not used by devs
4. Poll phase: 
    - All I/O events related callbacks are handled here
5. Check Phase: 
    - for setImmediate callback
6. Close Phase: 
    - Handles socket closures
    - Cleanup like releasing database connections
*/

// Example 1
// setTimeout(() => {
//         console.log("SetTimeOut inside I/O");
// }, 0);

// setImmediate(() => {
//     console.log("setImmediate inside I/O");
// });

// Example 2
// const fs = require('fs');

// fs.readFile('./temp.text', () => {
//     setTimeout(() => {
//         console.log("SetTimeOut inside I/O");
//     },0);

//     setImmediate(() => {
//         console.log("setImmediate inside I/O");
//     })
// });


// Example 3: 
    const fs = require('fs');
    fs.readFile('./test.text', () => {
        // This will be called in I/O phase of event loop
        setTimeout(() => {
            console.log("ST");
        },0);

        setImmediate(() => {
            console.log("SI");
        })

        Promise.resolve().then(() => {
            console.log("P1");
        })
    });












