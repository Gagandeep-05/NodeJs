const fs = require('fs');

fs.writeFile('student.txt','Welcome to Node.js File System Module',(err) => {
    console.log("file made successfully and content added");

    fs.readFile("student.txt",'utf-8',(err, data) => {
    console.log("file containing : ");
    console.log(data);
    });
});

 