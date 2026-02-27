const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'paginas')));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'alumno',
    password: 'alumnoipm',
    database: 'patitas_db'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL database');
});

app.get('/', (req, res) => {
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
    const query = 'INSERT INTO contactos (nombre, correo, mensaje, newsletter) VALUES (?, ?, ?, ?)';
    db.query(query, [nombre, correo, mensaje, newsletter ? 1 : 0], (err) => {
        if (err) throw err;
        res.redirect('/mensaje.html');
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});