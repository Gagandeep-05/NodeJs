import express from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index2.html'));
});

io.on('connection', (socket) => {
    console.log('A user connected');
    
    setInterval(() => {
        const data = new Date().toLocaleTimeString();
        socket.emit('message', 'Server message: ' + data);
    }, 2000);
    
    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

httpServer.listen(3000, () => {
    console.log('Server is running on port 3000');
});