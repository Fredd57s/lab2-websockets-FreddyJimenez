const socket = io();

const form = document.getElementById('chat-form');
const input = document.getElementById('mensaje-input');
const chatBox = document.getElementById('chat-box');
const userCountSpan = document.querySelector('#user-count span');

// Enviar mensaje
form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value.trim()) {
        socket.emit('mensaje_texto', input.value);
        input.value = '';

        socket.emit('dejo_de_escribir'); 
        clearTimeout(typingTimeout);
    }
});

// Recibir mensaje
socket.on('mensaje_texto', (data) => {
    const div = document.createElement('div');
    div.textContent = data.text;
    
    if (data.senderId === socket.id) {
        div.classList.add('mensaje', 'me');
    } else {
        div.classList.add('mensaje', 'them');
    }

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
});

// Actualización de usuarios conectados (Reto 3)
socket.on('usuarios_conectados', (usersArray) => {
    userCountSpan.textContent = usersArray.length;
});



// Lógica para Imágenes (Reto 1)
const imageInput = document.getElementById('image-input');
const imgBtn = document.getElementById('img-btn');

imgBtn.addEventListener('click', () => {
    imageInput.click();
});

// Enviar una imagen
imageInput.addEventListener('change', function() {
    const file = this.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const base64Image = e.target.result; 
            socket.emit('mensaje_imagen', base64Image); 
        };
        reader.readAsDataURL(file);
    }
    this.value = ''; 
});

// Recibir mensaje de imagen del servidor
socket.on('mensaje_imagen', (data) => {
    const div = document.createElement('div');
    const img = document.createElement('img');
    
    img.src = data.image;
    div.appendChild(img);
    
    if (data.senderId === socket.id) {
        div.classList.add('mensaje', 'me');
    } else {
        div.classList.add('mensaje', 'them');
    }

    chatBox.appendChild(div);
    
    img.onload = () => {
        chatBox.scrollTop = chatBox.scrollHeight;
    };
});






// Indicador de Escritura (Reto 7)
const typingIndicator = document.getElementById('typing-indicator');
let typingTimeout;

// Detectar cuando el usuario escribe
input.addEventListener('input', () => {
    socket.emit('escribiendo');
    clearTimeout(typingTimeout);

    typingTimeout = setTimeout(() => {
        socket.emit('dejo_de_escribir');
    }, 1500);
});

// Funcion cuando otro usuario está escribiendo
socket.on('escribiendo', () => {
    typingIndicator.classList.add('active');
    chatBox.scrollTop = chatBox.scrollHeight;
});

// Funcion cuando otro usuario deja de escribir
socket.on('dejo_de_escribir', () => {
    typingIndicator.classList.remove('active');
});