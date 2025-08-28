// listen.js (start the HTTP server)
function startListening(server, port = 3000) {
  server.listen(port, () => {
    console.log(`✅ Server listening at http://localhost:${port}`);
  });
}

module.exports = { startListening };
