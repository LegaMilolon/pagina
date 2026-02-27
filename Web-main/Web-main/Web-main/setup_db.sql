CREATE DATABASE IF NOT EXISTS clinica_veterinaria;
USE clinica_veterinaria;
CREATE TABLE IF NOT EXISTS mensajes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    telefono VARCHAR(20),
    email VARCHAR(100),
    mensaje TEXT
);
