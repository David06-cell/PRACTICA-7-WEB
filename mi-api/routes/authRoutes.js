const express = require('express');
const router = express.Router();

const { registrar, login } = require('../controllers/authController');

// Registrar usuario
router.post('/registro', registrar);

// Iniciar sesión
router.post('/login', login);

module.exports = router;