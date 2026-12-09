CREATE DATABASE IF NOT EXISTS parkeo_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE parkeo_db;

-- 1. Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    rol ENUM('conductor', 'admin') DEFAULT 'conductor',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de Espacios de Parqueo
CREATE TABLE IF NOT EXISTS espacios (
    id_espacio INT AUTO_INCREMENT PRIMARY KEY,
    codigo_celda VARCHAR(10) NOT NULL UNIQUE,
    tipo_vehiculo ENUM('carro', 'moto') NOT NULL,
    tarifa_hora DECIMAL(10, 2) NOT NULL,
    estado ENUM('libre', 'ocupado', 'reservado') DEFAULT 'libre'
);

-- 3. Tabla de Reservas
CREATE TABLE IF NOT EXISTS reservas (
    id_reserva INT AUTO_INCREMENT PRIMARY KEY,
    codigo_ticket VARCHAR(25) NOT NULL UNIQUE,
    id_usuario INT NOT NULL,
    id_espacio INT NOT NULL,
    placa_vehiculo VARCHAR(15) NOT NULL,
    horas_estimadas INT NOT NULL,
    total_pagar DECIMAL(10, 2) NOT NULL,
    estado_reserva ENUM('activa', 'finalizada') DEFAULT 'activa',
    fecha_inicio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_espacio) REFERENCES espacios(id_espacio)
);

-- Datos semilla de espacios de parqueo
INSERT IGNORE INTO espacios (codigo_celda, tipo_vehiculo, tarifa_hora, estado) VALUES
('A-01', 'carro', 4000.00, 'libre'),
('A-02', 'carro', 4000.00, 'libre'),
('A-03', 'carro', 4000.00, 'ocupado'),
('M-01', 'moto', 2000.00, 'libre'),
('M-02', 'moto', 2000.00, 'libre'),
('M-03', 'moto', 2000.00, 'reservado');