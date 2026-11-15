const fs = require('fs');

const filePath = "../input/book.txt"; 

console.time("ReadFile");
const data = fs.readFileSync(filePath, 'utf-8');

console.log(`File reading completed`);
console.timeEnd('ReadFile');

console.time("LoopTime");

for(let i=0; i < 100; i++) {
    // console.log(`Doing more work ${i}`);
}

console.timeEnd("LoopTime")
