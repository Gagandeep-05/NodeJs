// using socket.io send a message from client to server using text box and a send button

import express from 'express';
const app = express();
import {createServer} from 'http';
import {Server} from 'socket.io';

const httpServer = createServer(app);
const io = new Server(httpServer);
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'clientTserver.html'));
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    
    socket.on('clientMessage', (msg) => {
        console.log('Message from client:', msg);
        io.emit('serverMessage', msg);
    });
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

httpServer.listen(3000);

