const bcrypt = require('bcryptjs');
const UsuarioModel = require('../models/usuarioModel');
const { validarCamposObligatorios } = require('../services/parkeoService');

// Controlador para el registro de nuevos usuarios
async function registrarUsuario(req, res) {
    try {
        const { nombre_completo, usuario, contrasena } = req.body;

        if (!validarCamposObligatorios([nombre_completo, usuario, contrasena])) {
            return res.status(400).json({ estado: 'error', mensaje: 'Todos los campos son obligatorios.' });
        }

        const existente = await UsuarioModel.buscarPorUsuario(usuario.trim());
        if (existente) {
            return res.status(409).json({ estado: 'error', mensaje: 'El nombre de usuario ya existe.' });
        }

        const salt = await bcrypt.genSalt(10);
        const contrasenaHash = await bcrypt.hash(contrasena, salt);

        const idUsuario = await UsuarioModel.crear({
            nombre_completo: nombre_completo.trim(),
            usuario: usuario.trim(),
            contrasenaHash
        });

        return res.status(201).json({
            estado: 'ok',
            mensaje: 'Usuario registrado correctamente.',
            datos: { id_usuario: idUsuario, nombre_completo: nombre_completo.trim(), usuario: usuario.trim() }
        });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: 'Error interno al registrar usuario.' });
    }
}

// Controlador para el inicio de sesión
async function iniciarSesion(req, res) {
    try {
        const { usuario, contrasena } = req.body;

        if (!validarCamposObligatorios([usuario, contrasena])) {
            return res.status(400).json({ estado: 'error', mensaje: 'Debe ingresar usuario y contraseña.' });
        }

        const usuarioEncontrado = await UsuarioModel.buscarPorUsuario(usuario.trim());
        if (!usuarioEncontrado) {
            return res.status(401).json({ estado: 'error', mensaje: 'Error en la autenticación.' });
        }

        const claveValida = await bcrypt.compare(contrasena, usuarioEncontrado.contrasena);
        if (!claveValida) {
            return res.status(401).json({ estado: 'error', mensaje: 'Error en la autenticación.' });
        }

        return res.status(200).json({
            estado: 'ok',
            mensaje: 'Autenticación satisfactoria.',
            usuario: {
                id_usuario: usuarioEncontrado.id_usuario,
                nombre_completo: usuarioEncontrado.nombre_completo,
                usuario: usuarioEncontrado.usuario,
                rol: usuarioEncontrado.rol
            }
        });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: 'Error interno en el inicio de sesión.' });
    }
}

module.exports = { registrarUsuario, iniciarSesion };