/* Restricted variant of JS that makes the language 
- Safer
- More predictable
- Easier to debug

- Introduced in ES5
*/ 


//  How do we enable it
// "use strict"; // Should be written at the top of the file

// "use strict"; // Can also be written inside a function

// One strict mode is enabled it can not be disabled 


// Example 1: 

// "use strict"
// x = 10; 

// console.log(x); // Avoids accidentaly over writing globals. Stops polluting the global

// Example 2: 

// 'use strict'
// function test() {
//   name = "Jay";
// }

// test();
// console.log(name);

// {
   
//     function test() {
//         'use strict'
//         name = "Jay";
//     }
//     test()
// }


// console.log(name);

// 'use strict'
// function add(a, a) {
//   return a;

// }

// console.log(add(1, 2))

// 'use strict'
// let public = 10;

// console.log(public);