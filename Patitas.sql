CREATE USER 'alumno'@'localhost' IDENTIFIED BY 'alumnoipm';
CREATE DATABASE patitas_db;
GRANT ALL PRIVILEGES ON patitas_db.* TO 'alumno'@'localhost';
FLUSH PRIVILEGES; 

USE patitas_db;
CREATE TABLE contactos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    newsletter BOOLEAN DEFAULT FALSE,
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SELECT * FROM contactos;