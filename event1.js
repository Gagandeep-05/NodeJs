const EventEmitter = require('events');
const event = new EventEmitter();

event.once('userRegistered',(name) => {
    console.log(`welcome ${name} you have been registered`);
});

event.on('userLoggedIn',(name) => {
    console.log(`🔑 ${name} has logged into the system.`)
});

event.emit('userRegistered','Gagandeep');
event.emit('userLoggedIn','Gagandeep');
event.emit('userLoggedIn','Gagandeep');

