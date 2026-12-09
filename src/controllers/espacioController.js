const EspacioModel = require('../models/espacioModel');

// Lista todas las celdas del parqueadero
async function obtenerEspacios(req, res) {
    try {
        const espacios = await EspacioModel.listarTodos();
        return res.status(200).json({ estado: 'ok', datos: espacios });
    } catch (error) {
        return res.status(500).json({ estado: 'error', mensaje: 'Error al consultar espacios.' });
    }
}

module.exports = { obtenerEspacios };