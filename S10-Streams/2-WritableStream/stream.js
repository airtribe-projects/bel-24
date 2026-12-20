const fs = require('fs'); 

const wStream = fs.createWriteStream('../output/writeResponse.txt');


wStream.write('Hello World! \n');

for (let i=0; i< 1000; i++) {
    wStream.write(`Random Lines!, ${i} \n`);
}

wStream.end(()=> {
    console.log("Stream ended");
})



wStream.on('error', (err )=> {
    console.log("Stream ended with error", err);
})
