const fs  = require('fs');
const zlib  = require('zlib');

const glib = zlib.createGzip();
const inputFile = fs.createReadStream('report.txt');
const outputFile = fs.createWriteStream('report.txt.gz');

inputFile.pipe(glib).pipe(outputFile);
outputFile.on('finish',() => {
    console.log("compression completed");

    const glib = zlib.createGunzip();
    const input = fs.createReadStream('report.txt.gz');
    const output= fs.createWriteStream('repo.txt');

    input.pipe(glib).pipe(output);
    output.on('finish',() => {
        console.log("decompression completed");
    });
});