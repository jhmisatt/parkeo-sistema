const db = require('../config/db');

class UsuarioModel {
    // Busca un usuario por su nombre de cuenta
    static async buscarPorUsuario(usuario) {
        const [filas] = await db.query(
            'SELECT id_usuario, nombre_completo, usuario, contrasena, rol FROM usuarios WHERE usuario = ?',
            [usuario]
        );
        return filas[0] || null;
    }

    // Registra un nuevo usuario en la base de datos
    static async crear({ nombre_completo, usuario, contrasenaHash, rol = 'conductor' }) {
        const [resultado] = await db.query(
            'INSERT INTO usuarios (nombre_completo, usuario, contrasena, rol) VALUES (?, ?, ?, ?)',
            [nombre_completo, usuario, contrasenaHash, rol]
        );
        return resultado.insertId;
    }
}

module.exports = UsuarioModel;