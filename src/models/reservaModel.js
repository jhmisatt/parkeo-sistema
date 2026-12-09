const db = require('../config/db');

class ReservaModel {
    // Inserta una nueva reserva activa
    static async crear({ codigo_ticket, id_usuario, id_espacio, placa_vehiculo, horas_estimadas, total_pagar }) {
        const [resultado] = await db.query(
            `INSERT INTO reservas (codigo_ticket, id_usuario, id_espacio, placa_vehiculo, horas_estimadas, total_pagar)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [codigo_ticket, id_usuario, id_espacio, placa_vehiculo, horas_estimadas, total_pagar]
        );
        return resultado.insertId;
    }

    // Lista las reservas activas con información cruzada de usuario y celda
    static async listarActivas() {
        const [filas] = await db.query(
            `SELECT r.id_reserva, r.codigo_ticket, r.placa_vehiculo, r.horas_estimadas, r.total_pagar,
                    r.fecha_inicio, e.id_espacio, e.codigo_celda, u.nombre_completo
             FROM reservas r
             INNER JOIN espacios e ON r.id_espacio = e.id_espacio
             INNER JOIN usuarios u ON r.id_usuario = u.id_usuario
             WHERE r.estado_reserva = 'activa'
             ORDER BY r.fecha_inicio DESC`
        );
        return filas;
    }

    // Marca una reserva como finalizada y retorna el id_espacio asociado
    static async finalizar(idReserva) {
        const [filas] = await db.query('SELECT id_espacio FROM reservas WHERE id_reserva = ?', [idReserva]);
        if (filas.length === 0) return null;

        await db.query("UPDATE reservas SET estado_reserva = 'finalizada' WHERE id_reserva = ?", [idReserva]);
        return filas[0].id_espacio;
    }
}

module.exports = ReservaModel;