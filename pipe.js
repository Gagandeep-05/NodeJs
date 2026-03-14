const fs = require('fs');
const readstream = fs.createReadStream('rstream.txt');
const writestream = fs.createWriteStream('writestream.txt');

readstream.pipe(writestream);
