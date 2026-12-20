const { Transform } = require('stream');
const fs = require('fs');

const readableStream = fs.createReadStream('../input/leviathan.txt', {encoding: 'utf8', highWaterMark: 49 * 1024});
const wStream = fs.createWriteStream('../output/OutputBookUpperCase.txt', {encoding: 'utf8', highWaterMark: 50 * 1024});

const lowerCaseTransform = new Transform({
    transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
});

readableStream
    .pipe(lowerCaseTransform)
    .pipe(wStream);

wStream.on('finish', () => {
    console.log('Finished transforming and writing to file.');
});