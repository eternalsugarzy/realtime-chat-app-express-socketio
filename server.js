// Server utama: Express untuk serve file HTML/CSS/JS, Socket.io untuk komunikasi realtime.
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app); // socket.io butuh http server "mentah", bukan langsung dari express
const io = new Server(server);

const PORT = process.env.PORT || 3000;

// Semua file di folder public/ (html, css, js) otomatis bisa diakses browser
app.use(express.static('public'));

// Simpan daftar user per room di memori (hilang kalau server restart)
// ponytail: in-memory only, ganti ke Redis/DB kalau butuh multi-instance atau persist history
const roomUsers = {}; // { roomName: [{ id, username }] }

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Client kirim event 'join-room' saat pertama masuk, bawa nama room + username
  socket.on('join-room', ({ room, username }) => {
    socket.join(room); // fitur bawaan socket.io: kelompokkan koneksi ke satu "room"
    socket.data.room = room;
    socket.data.username = username;

    if (!roomUsers[room]) roomUsers[room] = [];
    roomUsers[room].push({ id: socket.id, username });

    // Kabari semua orang di room itu saja (bukan semua user di server) bahwa ada yang join
    io.to(room).emit('system-message', `${username} bergabung ke room "${room}"`);
    io.to(room).emit('room-users', roomUsers[room].map((u) => u.username));
  });

  // Terima pesan chat, lalu broadcast hanya ke user lain di room yang sama
  socket.on('chat-message', (text) => {
    const { room, username } = socket.data;
    if (!room) return; // jaga-jaga kalau belum join room

    io.to(room).emit('chat-message', { username, text, time: Date.now() });
  });

  socket.on('disconnect', () => {
    const { room, username } = socket.data;
    if (!room) return;

    roomUsers[room] = (roomUsers[room] || []).filter((u) => u.id !== socket.id);
    io.to(room).emit('system-message', `${username} keluar dari room`);
    io.to(room).emit('room-users', roomUsers[room].map((u) => u.username));
  });
});

server.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});
