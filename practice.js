const fs = require('fs');
const zlib = require('zlib')
const EventEmitter = require('events');
const event = new EventEmitter();


event.on('fileCreate',() => {
    console.log("file created successfully");

    const glib = zlib.createGzip();
    const input = fs.createReadStream('report.txt');
    const output = fs.createWriteStream('report.txt.gz');

    input.pipe(glib).pipe(output);

    output.on('finish',() => {
        event.emit('fileCompressed');
    })
});

event.on('fileCompressed', () => {
    console.log("file compressed successfully")

    const gliz = zlib.createGunzip();
    const input1 = fs.createReadStream('report.txt.gz');
    const output1 = fs.createWriteStream('report1.txt');
    input1.pipe(gliz).pipe(output1);

    output1.on('finish',() => {
        event.emit('fileDecompress')
    })
});

event.on('fileDecompress',() => {
    console.log("file decompress successfully");
});



fs.writeFileSync('report.txt','hello its your report card',(err) => {
    if(err) throw err;
    event.emit('fileCreate')
});
