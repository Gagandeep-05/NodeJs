import { EventEmitter } from 'events';
import fs from 'fs';
const EventEmitter = new EventEmitter();

const calculating = new EventEmitter();

calculating.on('calculate', (sub1 , sub2, sub3) => {
    const total = (sub1 + sub2 + sub3) / 3;
    console.log(`Total percentage is: ${total}`);
    fs.writeFileSync("cgpa.txt", total.toString(), (err)=> {
        if(err) {
            console.error('Error writing to file', err);
        }
        console.log('CGPA written to file successfully');
    });
});

calculating.emit('calculate', 85, 90, 95);