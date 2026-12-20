const fs = require('fs'); 

const readableStream = fs.createReadStream('../input/leviathan.txt', {encoding: 'utf8', highWaterMark: 1 * 1024});
let totalChunk= 0;

readableStream.on('data', (chunk) => {
    totalChunk++;
    console.log("$$ Received Chunk", chunk.length, totalChunk);
})


readableStream.on('end', ( )=> {
    console.log("Stream ended");
})



readableStream.on('error', (err )=> {
    console.log("Stream ended with error", err);
})
