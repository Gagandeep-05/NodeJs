// compression and decompression library
import { buffer } from 'stream/consumers';
import zlib from 'zlib';

const data = 'Hello, world!';
zlib.gzip(data, (err, buffer) => {
    if(err) {
        console.error('Error during compression:', err);
    } else {
        console.log('Compressed data:', buffer.toString());
    }
});

zlib.gunzip(buffer, (err, buffer) => {
    if(err) {
        console.error('Error during decompression:', err);
    } else {
        console.log('Decompressed data:', buffer.toString());
    }
});