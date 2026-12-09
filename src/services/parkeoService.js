/**
 * Valida que los campos obligatorios de entrada no estén vacíos.
 * @param {Array<string>} campos - Lista de valores a verificar.
 * @returns {boolean} true si todos son válidos.
 */
function validarCamposObligatorios(campos) {
    return campos.every((campo) => campo !== undefined && campo !== null && String(campo).trim() !== '');
}

/**
 * Calcula el valor total de una reserva según la tarifa por hora y el tiempo.
 * @param {number} tarifaHora - Valor por hora de la celda.
 * @param {number} horas - Cantidad de horas estimadas (mínimo 1).
 * @returns {number} Total a pagar.
 */
function calcularTarifaReserva(tarifaHora, horas) {
    const horasValidas = Number(horas);
    const tarifaValida = Number(tarifaHora);
    if (isNaN(horasValidas) || horasValidas <= 0 || isNaN(tarifaValida) || tarifaValida < 0) {
        throw new Error('Las horas y la tarifa deben ser valores numéricos positivos.');
    }
    return tarifaValida * horasValidas;
}

/**
 * Genera un identificador único de ticket para verificación QR.
 * @param {string} codigoCelda - Código de la celda reservada (ej. A-01).
 * @param {string} placa - Placa del vehículo.
 * @returns {string} Código único de reserva.
 */
function generarCodigoTicket(codigoCelda, placa) {
    const marcaTiempo = Date.now().toString().slice(-5);
    return `PRK-${codigoCelda.toUpperCase()}-${placa.toUpperCase().trim()}-${marcaTiempo}`;
}

module.exports = {
    validarCamposObligatorios,
    calcularTarifaReserva,
    generarCodigoTicket
};