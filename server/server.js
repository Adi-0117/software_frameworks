// server.js (main entry)
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const { initSockets } = require('./sockets');
const { startListening } = require('./listen');

const app = express();

app.use(cors({ origin: 'http://localhost:4200' }));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST']
  }
});

initSockets(io);

startListening(server, 3000);

module.exports = { app, server, io };
