/* What is a Promise?
- Represents a value that **may be** available now, later, or never
- It is a better way to handle async code
- You have something to hold on to. It would either return some value or throw an error

Promises States: 
- PENDING
- SETTLED
    - FULFILLED
    - REJECTED

*/

const asyncFunction1 = () => {
    const p1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 1");            
            reject("F1");
        }, 1000);
    })

    return p1; // Type of Promise
};

const asyncFunction2 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 2");
            resolve("F2");
        }, 1000);
    })
};

const asyncFunction3 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 3");
            resolve("F3");
        }, 1000);
    })
};


const main =  () => {
    console.log("Step 1");
    
    // Similar to Calback hell
    // asyncFunction1().then(() => {
    //   asyncFunction2().then(() => {
    //     asyncFunction3().then(() => {
    //         console.log("All Done");
    //     })
    //   })  
    // })
    
    
    // asyncFunction1(() => {
    //     asyncFunction2(() => {
    //         asyncFunction3(() => {
    //             console.log("All Done");
    //         });
    //     });
    // });


    asyncFunction1()
        .catch((err) => {
            console.log("Error occured", err);
        })
        .then((res1) =>  {
            console.log("Response from F1", res1);
            return asyncFunction2();
        })
        .catch((err) => {
            console.log("Error occured", err);
        })
        .then((res2) => {
            console.log("Response from F2", res2);
            return asyncFunction3();
        })
        .catch((err) => {
            console.log("Error occured", err);
        })
        .then((res3) => {
            console.log("Response from F3", res3);
            // console.log("All Done")
        })
        
        .catch((err) => {
            console.log("Error occured", err);
        })
        .finally(() =>{
            console.log("All Done");
        })

    console.log("Step 2");
};

main();

