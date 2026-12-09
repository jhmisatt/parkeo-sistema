const express = require('express');
const router = express.Router();

const { registrarUsuario, iniciarSesion } = require('../controllers/authController');
const { obtenerEspacios } = require('../controllers/espacioController');
const { crearReserva, obtenerReservasActivas, liberarReserva } = require('../controllers/reservaController');

// Rutas Módulo Autenticación
router.post('/auth/registro', registrarUsuario);
router.post('/auth/login', iniciarSesion);

// Rutas Módulo Espacios
router.get('/espacios', obtenerEspacios);

// Rutas Módulo Reservas
router.get('/reservas', obtenerReservasActivas);
router.post('/reservas', crearReserva);
router.put('/reservas/:id/liberar', liberarReserva);

module.exports = router;