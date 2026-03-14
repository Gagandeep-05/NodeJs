const fs = require('fs');
const writestream = fs.createWriteStream("wstream.txt","utf-8");

writestream.write("This is a write stream example\n");

writestream.end();
writestream.on("finish",()=>{
    console.log("Write stream finished");
})

writestream.on("error",(err)=>{
    console.log(err.stack);
})