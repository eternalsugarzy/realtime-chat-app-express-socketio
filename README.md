# Realtime Chat App

Project harian ke-6 dari challenge **100 Days 100 Projects**.

Aplikasi chat realtime berbasis **room** — user pilih nama & nama room, lalu chat hanya terlihat oleh orang-orang di room yang sama.

## Stack

- [Express](https://expressjs.com/) — web server, serve file frontend
- [Socket.io](https://socket.io/) — komunikasi realtime dua arah (WebSocket) + fitur room bawaan

## Install Dependency

```bash
npm install
```

## Menjalankan Project

```bash
npm start
```

Lalu buka [http://localhost:3000](http://localhost:3000) di browser. Buka beberapa tab dengan room yang sama untuk coba chat realtime-nya.

## Struktur Folder

```
server.js          # server Express + logic Socket.io (join room, chat, dsb)
public/
  index.html        # halaman join room + halaman chat
  client.js          # logic socket.io di sisi browser
  style.css          # styling sederhana
```
