import fs, { read } from 'fs';
const readstream = fs.createReadStream("readme.txt",{encoding: "utf8", start: 0, end: 4});
readstream.on("data", (chunk) => {
    console.log(chunk);
})
readstream.on("end", () => {
    console.log("No more data to read.");
})
readstream.on("error", (err) => {
    console.log(err.stack);
})