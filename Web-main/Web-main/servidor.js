const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const port = 3000;

// Configuración de la conexión a MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'alumno',
    password: 'alumnoipm',
    database: 'patitas_db'
});

db.connect((err) => {
    if (err) {
        console.error('Error conectando a MySQL:', err);
        return;
    }
    console.log('Conectado a MySQL');
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'paginas')));

// Rutas
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'principal.html'));
});
app.get('/principal.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'principal.html'));
});
app.get('/clinica.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'clinica.html'));
});
app.get('/cirugia.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'cirugia.html'));
});
app.get('/vacunacion.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'vacunacion.html'));
});
app.get('/mensaje.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'paginas', 'mensaje.html'));
});

app.post('/contacto', (req, res) => {
    const { nombre, correo, mensaje, newsletter } = req.body;
    const newsletterValue = newsletter === 'on' ? 1 : 0;
    const query = 'INSERT INTO contactos (nombre, correo, mensaje, newsletter) VALUES (?, ?, ?, ?)';
    db.query(query, [nombre, correo, mensaje, newsletterValue], (err, result) => {
        if (err) {
            console.error('Error al guardar en la base de datos:', err);
            res.status(500).send('Error al procesar el formulario');
            return;
        }
        console.log('Datos guardados:', { nombre, correo, mensaje, newsletter: newsletterValue });
        res.redirect('/mensaje.html');
    });
});

app.listen(port, () => {
    console.log('Servidor en http://localhost:3000');
});