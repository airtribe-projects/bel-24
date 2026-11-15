const fs = require('fs');

const filePath = "../input/book.txt"; 

console.time("ReadFile");

function cb(err, msg) {
    if (err) {
        console.error(`[${Date.now()}] Error reading file:`, err.message);
        return;
    }
    console.timeEnd('ReadFile');   
}

const data = fs.readFile(filePath, 'utf-8', cb);


const data = fs.readFile((err, msg) {
    if (err) {
        console.error(`[${Date.now()}] Error reading file:`, err.message);
        return;
    }
    console.timeEnd('ReadFile');   
});

console.log(`File reading completed`);


console.time("LoopTime");

for(let i=0; i < 100; i++) {
    // console.log(`Doing more work ${i}`);
}

console.timeEnd("LoopTime")
