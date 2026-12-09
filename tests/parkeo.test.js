const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
    validarCamposObligatorios,
    calcularTarifaReserva,
    generarCodigoTicket
} = require('../src/services/parkeoService');

describe('Pruebas Unitarias por Módulo - Sistema Parkeo', () => {
    it('Módulo Autenticación: debe aprobar campos completos y rechazar vacíos', () => {
        assert.equal(validarCamposObligatorios(['Juan Pérez', 'jperez', '1234']), true);
        assert.equal(validarCamposObligatorios(['Juan Pérez', '', '1234']), false);
        assert.equal(validarCamposObligatorios([null, 'jperez', '1234']), false);
    });

    it('Módulo Reservas: debe calcular correctamente la tarifa según horas y tipo de vehículo', () => {
        assert.equal(calcularTarifaReserva(4000, 3), 12000);
        assert.equal(calcularTarifaReserva(2000, 2), 4000);
    });

    it('Módulo Reservas: debe lanzar error si las horas son cero o negativas', () => {
        assert.throws(() => calcularTarifaReserva(4000, 0), /valores numéricos positivos/);
        assert.throws(() => calcularTarifaReserva(4000, -2), /valores numéricos positivos/);
    });

    it('Módulo Tickets QR: debe generar el código con formato PRK-CELDA-PLACA-ID', () => {
        const ticket = generarCodigoTicket('a-01', 'xyz789');
        assert.match(ticket, /^PRK-A-01-XYZ789-\d{5}$/);
    });
});