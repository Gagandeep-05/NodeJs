import fs from 'fs';
import http from 'http';
const server = http.createServer((req, res) => {
    if (req.url === '/login') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('login successful');
        const logmsg = `user logged in at ${new Date().toLocaleString()}\n`;
        fs.appendFile('log.txt', logmsg, (err) => {
            if (err) {
                console.error('Error writing to log file', err);
            }
            console.log(logmsg);
        });
        res.end();
    } else if (req.url === '/home') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('welcome to home');
        res.end();
    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.write('about us page');
        res.end();
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.write('page not found');
        res.end();
    }
});
server.listen(4000, () => {
    console.log('Server is listening on port 4000');
});