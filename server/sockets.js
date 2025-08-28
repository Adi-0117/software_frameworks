// sockets.js (all the socket logic)
function initSockets(io) {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('chatMessage', (data) => {
      const message = {
        id: socket.id,
        user: data?.user || 'Anonymous',
        text: data?.text || '',
        when: Date.now()
      };
      io.emit('chatMessage', message);
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
}

module.exports = { initSockets };
