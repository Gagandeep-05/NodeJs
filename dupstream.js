const fs = require('fs');
const writeStream = fs.createWriteStream('wstream.txt', 'utf-8 ');
writeStream.write('this is the dat inserted in the file');
writeStream.end();
writeStream.on('finish', () => {
  console.log('Write stream finished');
  const readStream = fs.createReadStream('wstream.txt', 'utf-8');
  readStream.on('data', (chunk) => {
    console.log(chunk);
  });
readStream.on('end', () => {
    console.log('No more data to read.');
    });
readStream.on('error', (err) => {
    console.log(err.stack);
    });
});


writeStream.on('error', (err) => {
  console.log(err.stack);
});
