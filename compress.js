import zlib from 'zlib';
import fs from 'fs';
const readStream = fs.createReadStream('text.txt');
const writeStream = fs.createWriteStream('text.txt.gz');

const gzip = zlib.createGzip();
readStream.pipe(gzip).pipe(writeStream);
