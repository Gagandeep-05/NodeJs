const fs = require('fs');
const EventEmitter = require('events');
const emitter = new EventEmitter();



emitter.on('create',() => {
    fs.writeFile('log.txt','log start \n',(err) => {
        if(err) throw err;
        console.log("file created");
        emitter.emit('add');
    });
});

emitter.on('add',() => {
    fs.appendFile('log.txt', 'new log \n',(err) => {
        if(err) throw err;
        console.log("file appended successfully");
        emitter.emit('read');
    })
});

emitter.on('read',() => {
    fs.readFile('log.txt',(err, data) => {
        if(err) throw err;
        console.log(data);
    })
});

emitter.emit('create');