const express = require('express');
const router = express.Router();

const auth = require('../middlewares/auth');

const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

// Consultar productos (público)
router.get('/', obtenerProductos);
router.get('/:id', obtenerProducto);

// Operaciones protegidas con JWT
router.post('/', auth, crearProducto);
router.put('/:id', auth, actualizarProducto);
router.delete('/:id', auth, eliminarProducto);

module.exports = router;