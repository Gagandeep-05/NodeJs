
import fs from 'fs';
const { Transform } = require('stream');

const upperCaseTr = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

const writeStream = fs.createWriteStream('output.txt', 'utf-8');

process.stdin.pipe(upperCaseTr).pipe(writeStream);

writeStream.on('finish', () => {
  console.log('Data has been written to output.txt in uppercase.');
});

writeStream.on('error', (err) => {
  console.error('Error writing to file:', err);
});

