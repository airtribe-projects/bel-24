### Q1. Which of the following best describes JavaScript?
A. A statically typed, compiled, class-based language
B. A lightweight interpreted (or JIT compiled), prototype-based, dynamic language
C. A markup language used to structure web pages
D. A strongly typed, ahead-of-time compiled systems language

(B)

### Q2. Who created JavaScript and in what year?
A. Tim Berners-Lee in 1991
B. James Gosling in 1995
C. Brendan Eich in 1995 at Netscape
D. Guido van Rossum in 1991

(C)

### Q3. What is the main difference between a compiled language and an interpreted language?
A. Compiled languages run line-by-line at runtime; interpreted languages translate the entire program first
B. Compiled languages translate the entire program before execution; interpreted languages translate line-by-line at runtime
C. Compiled languages are always slower than interpreted languages
D. There is no difference; the terms mean the same thing

(B)

### Q4. What does JIT (Just-In-Time) compilation do?
A. It compiles the entire program before execution starts
B. It only interprets code and never compiles
C. It identifies frequently executed (hot) code and compiles it to machine code at runtime for faster reuse
D. It translates machine code back to source code

(C)

### Q5. What does it mean that JavaScript has "first-class functions"?
A. Functions are the most important part of the language and must always be used
B. Functions can be stored in variables, passed as arguments, returned from other functions, and stored in objects/arrays
C. Functions can only be declared at the top level of a file
D. Functions cannot be reassigned once defined

(B)

### Q6. Which of the following is NOT a first-class citizen in JavaScript?
A. Functions
B. Objects
C. Arrays
D. Statements (like `if`)

(D)

### Q7. What sits at the top of the prototype chain in JavaScript (just before `null`)?
A. Array.prototype
B. Function.prototype
C. Object.prototype
D. window

(C)



### Q8. In prototype-based inheritance, how do objects inherit in JavaScript?
A. From classes defined as blueprints
B. Directly from other objects via a `[[Prototype]]` link
C. From interfaces only
D. They do not inherit at all

(B)



### Q9. Which statement about garbage collection in JavaScript is correct?
A. Developers must manually call `free()` to release memory
B. JavaScript has no memory management at all
C. The runtime automatically manages memory and the garbage collector frees unused objects
D. Garbage collection guarantees that memory leaks can never occur

(C)

### Q10. Which of the following can still happen in JavaScript despite garbage collection?
A. Double-free errors
B. Manual deallocation bugs
C. Logical memory leaks (e.g., growing caches that are never cleared)
D. Dangling pointers

(C)