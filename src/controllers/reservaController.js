const EspacioModel = require('../models/espacioModel');
const ReservaModel = require('../models/reservaModel');
const {
    validarCamposObligatorios,
    calcularTarifaReserva,
    generarCodigoTicket
} = require('../services/parkeoService');

// Crea una reserva e integra la actualización del estado de la celda
async function crearReserva(req, res) {
    try {
        const { id_usuario, id_espacio, placa_vehiculo, horas_estimadas } = req.body;

        if (!validarCamposObligatorios([id_usuario, id_espacio, placa_vehiculo, horas_estimadas])) {
            return res.status(400).json({ estado: 'error', mensaje: 'Faltan datos obligatorios para la reserva.' });
        }

        const espacio = await EspacioModel.buscarPorId(id_espacio);
        if (!espacio) {
            return res.status(404).json({ estado: 'error', mensaje: 'La celda seleccionada no existe.' });
        }

        if (espacio.estado !== 'libre') {
            return res.status(409).json({ estado: 'error', mensaje: 'La celda no se encuentra disponible.' });
        }

        const totalPagar = calcularTarifaReserva(espacio.tarifa_hora, horas_estimadas);
        const codigoTicket = generarCodigoTicket(espacio.codigo_celda, placa_vehiculo);

        const idReserva = await ReservaModel.crear({
            codigo_ticket: codigoTicket,
            id_usuario,
            id_espacio,
            placa_vehiculo: placa_vehiculo.toUpperCase().trim(),
            horas_estimadas: Number(horas_estimadas),
            total_pagar: totalPagar
        });

        // Cambiar el estado de la celda a 'reservado'
        await EspacioModel.actualizarEstado(id_espacio, 'reservado');

        return res.status(201).json({
            estado: 'ok',
            mensaje: 'Reserva confirmada exitosamente.',
            ticket: {
                id_reserva: idReserva,
                codigo_ticket: codigoTicket,
                codigo_celda: espacio.codigo_celda,
                placa_vehiculo: placa_vehiculo.toUpperCase().trim(),
                horas_estimadas: Number(horas_estimadas),
                total_pagar: totalPagar
            }
        });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: error.message || 'Error al crear la reserva.' });
    }
}

// Consulta las reservas activas
async function obtenerReservasActivas(req, res) {
    try {
        const reservas = await ReservaModel.listarActivas();
        return res.status(200).json({ estado: 'ok', datos: reservas });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: 'Error al consultar reservas activas.' });
    }
}

// Finaliza una reserva y libera nuevamente la celda
async function liberarReserva(req, res) {
    try {
        const { id } = req.params;
        const idEspacioLiberado = await ReservaModel.finalizar(id);

        if (!idEspacioLiberado) {
            return res.status(404).json({ estado: 'error', mensaje: 'Reserva no encontrada.' });
        }

        await EspacioModel.actualizarEstado(idEspacioLiberado, 'libre');
        return res.status(200).json({ estado: 'ok', mensaje: 'Reserva finalizada y celda liberada.' });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: 'Error al liberar la celda.' });
    }
}

module.exports = { crearReserva, obtenerReservasActivas, liberarReserva };