const asyncFunction1 = () => {
    const p1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 1");            
            reject("F1");
        }, 500);
    })

    return p1; 
};

const asyncFunction2 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 2");
            resolve("F2");
        }, 100);
    })
};

const asyncFunction3 = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 3");
            reject("F3");
        }, 800);
    })
};


const main =  () => {
    // Executes async code simultaneously
    // Fails fast
    // const resp = Promise.all([asyncFunction1(), asyncFunction2(), asyncFunction3()]);

    // resp
    //     .then(res => console.log(res))
    //     .catch(err => console.log("Error Occured", err));


    // Executes async code simultaneously
    // Returns the status of each promise
    // const resp = Promise.allSettled([asyncFunction1(), asyncFunction2(), asyncFunction3()]);

    // console.log(resp);

    // resp
    //     .then(res => console.log(res))
    //     .catch(err => console.log("Error Occured", err));

    // Fastest fulfilled promise
    // const resp = Promise.any([asyncFunction1(), asyncFunction2(), asyncFunction3()]);

    // console.log(resp);

    // resp
    //     .then(res => console.log("Result", res))
    //     .catch(err => console.log("Error Occured", err));

    // Fastest settled promise
    const resp = Promise.race([asyncFunction1(), asyncFunction2(), asyncFunction3()]);

    console.log(resp);

    resp
        .then(res => console.log("Result", res))
        .catch(err => console.log("Error Occured", err));


   
};

main();

