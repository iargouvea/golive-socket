const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);

    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

// rota simples para healthcheck
app.get('/', (req, res) => {
    res.send('Socket GoLive ativo no Render');
});

// Render define a porta automaticamente
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Socket rodando na porta ${PORT}`);
});
