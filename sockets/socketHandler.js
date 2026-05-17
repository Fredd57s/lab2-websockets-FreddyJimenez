// Set para almacenar IDs
const connectedUsers = new Set();

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('Nuevo cliente conectado:', socket.id);
        
        // Añadir el nuevo usuario al Set
        connectedUsers.add(socket.id);        
        io.emit('usuarios_conectados', Array.from(connectedUsers));

        // Evento de chat
        socket.on('mensaje_texto', (msg) => {
            io.emit('mensaje_texto', { text: msg, senderId: socket.id });
        });

        // Evento de imagen (Reto 1)
        socket.on('mensaje_imagen', (imgBase64) => {
            io.emit('mensaje_imagen', { image: imgBase64, senderId: socket.id });
        });




        // Evento cuando alguien empieza a escribir
        socket.on('escribiendo', () => {
            socket.broadcast.emit('escribiendo');
        });

        // Evento cuando alguien deja de escribir
        socket.on('dejo_de_escribir', () => {
            socket.broadcast.emit('dejo_de_escribir');
        });

        // Evento de desconexión
        socket.on('disconnect', () => {
            console.log('Cliente desconectado:', socket.id);
            connectedUsers.delete(socket.id);
            io.emit('usuarios_conectados', Array.from(connectedUsers));
        });
    });
};