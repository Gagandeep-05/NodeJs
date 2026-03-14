const fs = require('fs');
const {Transform} = require('stream');

const upperCase = new Transform({
    transform(chunk, encoding, callback){
        const upperCas = chunk.toString().toUpperCase();
        callback(null, upperCas);
    }
})
const input = fs.createReadStream('input.txt');
const output = fs.createWriteStream('output.txt');

input.pipe(upperCase).pipe(output);
output.on('finish',() => {
    console.log("transformation completed");
});
