const socket = io(); // connect ke server socket.io di alamat yang sama

const joinScreen = document.getElementById('join-screen');
const chatScreen = document.getElementById('chat-screen');
const joinBtn = document.getElementById('join-btn');
const usernameInput = document.getElementById('username-input');
const roomInput = document.getElementById('room-input');
const roomTitle = document.getElementById('room-title');
const userList = document.getElementById('user-list');
const messages = document.getElementById('messages');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');

let username = '';

// Saat tombol "Join Room" diklik: kirim event 'join-room' ke server
joinBtn.addEventListener('click', () => {
  username = usernameInput.value.trim();
  const room = roomInput.value.trim();
  if (!username || !room) return;

  socket.emit('join-room', { username, room });

  joinScreen.classList.add('hidden');
  chatScreen.classList.remove('hidden');
  roomTitle.textContent = `Room: ${room}`;
});

// Saat form kirim pesan disubmit: kirim event 'chat-message' ke server
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit('chat-message', text);
  messageInput.value = '';
});

// Server broadcast pesan chat ke semua orang di room -> tampilkan di layar
socket.on('chat-message', ({ username: from, text }) => {
  addMessage(`${from}: ${text}`);
});

// Notifikasi sistem, misal "X bergabung ke room"
socket.on('system-message', (text) => {
  addMessage(text, true);
});

// Update daftar user yang sedang online di room ini
socket.on('room-users', (users) => {
  userList.innerHTML = '';
  users.forEach((u) => {
    const li = document.createElement('li');
    li.textContent = u;
    userList.appendChild(li);
  });
});

function addMessage(text, isSystem = false) {
  const li = document.createElement('li');
  li.textContent = text;
  if (isSystem) li.classList.add('system');
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight; // auto-scroll ke pesan terbaru
}
