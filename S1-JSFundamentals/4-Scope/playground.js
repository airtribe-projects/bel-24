// Lexical (static) Scope: A function can access variables from the scope where it was created 
// This will make much more sense when we discuss `this` ==> dynamic


// function outer() {
//   let name = "Rahul";

//   function inner() {
//     console.log(name);
//   }

//   inner();
// }

// outer();


// Example 2

function outer() {
  let counter = 0;

  function inner() {
    counter++;
    console.log(counter);
  }

  return inner;
}

const fn = outer();

fn();       // Calling the inner (inner was returned at line 28)
fn();
fn();

const add = (a, b, c) => {
    console.log("Add ran for ", a, b, c);   //
    return a + b + c;
}


add(2,3,4)
add(1,2,3)
add(2,3,4)

function memo (fn) {
    const cache = {};

    return function memoizedResponse (p1, p2, p3) {
        const key = JSON.stringify([p1, p2, p3]);


        
        console.log(p1, p2, p3);
        if (cache[key]) {
            return cache[key];
        }

        const result  = fn(p1, p2, p3);
        cache[key] = result;
        
        return result;
    }
}

const memoAdd = memo(add);

memoAdd(2,3,4)

memoAdd(3,2,4)

memoAdd(1,2,3)
// Cache
memoAdd(2,3,4)
