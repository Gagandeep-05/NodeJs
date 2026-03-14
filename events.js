import { EventEmitter } from 'events';

const bookings = new EventEmitter();

bookings.on('booked',(user) => {
    console.log(`email sent to ${user}`);
});

bookings.on('booked',(user) => {
    console.log(`ticket generated for ${user}`);
});

bookings.on('booked',(user, seatType) => {
    console.log(`booking confirmed for ${user} in ${seatType} class`);
});

bookings.emit('booked','Gagandeep','Economy');
bookings.emit('booked','sanjay','Business');
bookings.emit('booked','raj','First');
