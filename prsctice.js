const fs = require('fs');
const zlib = require('zlib');

const glib = zlib.createGzip();
const input = fs.createReadStream('student.txt');
const output = fs.createWriteStream('student.txt.gz');
input.pipe(glib).pipe(output);
console.log("file compressed successfully");


