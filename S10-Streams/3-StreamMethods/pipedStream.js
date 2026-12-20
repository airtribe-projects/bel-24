const fs = require('fs'); 

// Producer Consumer Problem
const readableStream = fs.createReadStream('../input/leviathan.txt', {encoding: 'utf8', highWaterMark: 49 * 1024});
const wStream = fs.createWriteStream('../output/OutputBook.txt', {encoding: 'utf8', highWaterMark: 50 * 1024});

// Automatically handles back pressure
readableStream.pipe(wStream);

readableStream.on('end', ( )=> {
    console.log("Stream ended");
})


readableStream.on('error', (err )=> {
    console.log("Stream ended with error", err);
})

wStream.on('drain', () => {
    console.log("Resuming readable stream");
    readableStream.resume();
})

wStream.on('error', (err) => {
  console.error('Error writing file:', err);
});