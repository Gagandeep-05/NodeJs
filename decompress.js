import zlib from 'zlib';
import fs from 'fs';
const readStream = fs.createReadStream('text.txt');
const writeStream = fs.createWriteStream('detest.txt');

const gzip = zlib.createGzip();
readStream.pipe(gzip).pipe(writeStream);