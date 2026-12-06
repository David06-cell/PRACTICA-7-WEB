require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Rutas de productos
app.use('/productos', require('./routes/productoRoutes'));

// Rutas de autenticación
app.use('/auth', require('./routes/authRoutes'));

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de productos funcionando correctamente'
    });
});

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB conectado correctamente');

        app.listen(process.env.PORT || 3000, () => {
            console.log('Servidor funcionando en el puerto 3000');
        });
    })
    .catch(error => {
        console.error('Error al conectar MongoDB:', error.message);
    });