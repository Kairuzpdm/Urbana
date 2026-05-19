CREATE DATABASE IF NOT EXISTS logistica_urbana;
USE logistica_urbana;

CREATE TABLE IF NOT EXISTS routes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    driver_name VARCHAR(100) NOT NULL,
    status INT DEFAULT 0 COMMENT '0: PENDING, 1: IN_PROGRESS, 2: COMPLETED',
    lat DECIMAL(10, 8) NOT NULL,
    lng DECIMAL(11, 8) NOT NULL,
    distance_km DECIMAL(5, 2)
);

-- Insertar datos de prueba iniciales (mock data migrada)
INSERT INTO routes (name, driver_name, status, lat, lng, distance_km) VALUES
('Ruta Zona Norte', 'Carlos Lopez', 1, -17.38, -66.15, 12.5),
('Ruta Centro', 'Maria Gomez', 2, -17.39, -66.16, 5.2),
('Ruta Sur', 'Juan Perez', 0, -17.41, -66.14, 8.9);
