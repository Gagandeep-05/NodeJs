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
    res.sendFile(path.join(__dirname, 'broadcast1.html'));
});

let client = 0;
io.on("connection",(socket) => {
    socket.emit("broadcast", "welcome");
    client++;
    socket.broadcast.emit("broadcast",`${client} clients connected`);
    socket.on("disconnect", () => {
        client--;
        io.emit("broadcast",`${client} clients connected`);
    });
});

httpServer.listen(3000);