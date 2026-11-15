// Syntactical Sugar over Promises
// async, await

// async
// We can use async keyword before a sync function
// const sum = async (a, b) => {
//     return a + b;
// }

// const total =  sum(1,5);

// console.log(total);



// Await

// const asyncFunction2 =  () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Async Function 2");
//             resolve("F2");
//         }, 100);
//     })
// };

// const res =  asyncFunction2()
//                 .then()

// console.log(res)


const asyncFunction1 = () => {
    const p1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Async Function 1");            
            resolve("F1");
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
            resolve("F3");
        }, 800);
    })
};

// try {

//     console.log(await asyncFunction1())
//     console.log(await asyncFunction2())
//     console.log(await asyncFunction3())
// } catch (e) {
//     console.log(e)
// }


const sum = (a, b) => {
    return a + b;
}

const total = await sum(1,5);

console.log(total);

const main = async () => {
    await asyncFunction1()
    await asyncFunction2()
    await asyncFunction3()
}

main()
setInterval(() => {
    console.log("Ping");
}, 5)


