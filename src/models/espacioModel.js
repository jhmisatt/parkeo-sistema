const db = require('../config/db');

class EspacioModel {
    // Obtiene todos los espacios ordenados por código de celda
    static async listarTodos() {
        const [filas] = await db.query(
            'SELECT id_espacio, codigo_celda, tipo_vehiculo, tarifa_hora, estado FROM espacios ORDER BY codigo_celda ASC'
        );
        return filas;
    }

    // Busca una celda específica por su ID
    static async buscarPorId(idEspacio) {
        const [filas] = await db.query(
            'SELECT id_espacio, codigo_celda, tipo_vehiculo, tarifa_hora, estado FROM espacios WHERE id_espacio = ?',
            [idEspacio]
        );
        return filas[0] || null;
    }

    // Actualiza el estado de disponibilidad (libre, ocupado, reservado)
    static async actualizarEstado(idEspacio, nuevoEstado) {
        const [resultado] = await db.query(
            'UPDATE espacios SET estado = ? WHERE id_espacio = ?',
            [nuevoEstado, idEspacio]
        );
        return resultado.affectedRows > 0;
    }
}

module.exports = EspacioModel;