const fs = require('fs');
const zlib = require('zlib');

const gzip = zlib.createGzip();
const input = fs.createReadStream('student.txt');
const output = fs.createWriteStream('student1.txt.gz');

input.pipe(gzip).pipe(output);

output.on('finish',() => {
    console.log("file successfully compressed");
})