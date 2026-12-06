const Producto = require('../models/Producto');

// Obtener todos los productos
exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Obtener un producto por ID
exports.obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json(producto);
    } catch (error) {
        res.status(400).json({ mensaje: 'ID inválido' });
    }
};

// Crear producto
exports.crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body;

        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
        }

        const producto = new Producto({ nombre, descripcion, precio });
        await producto.save();

        res.status(201).json(producto);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Actualizar producto
exports.actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json(producto);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Eliminar producto
exports.eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }

        res.json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(400).json({ mensaje: 'ID inválido' });
    }
};