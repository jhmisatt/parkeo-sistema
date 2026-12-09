const express = require('express');
const cors = require('cors');
const path = require('path');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PUERTO = 3000;

app.use(cors());
app.use(express.json());

// Servir el módulo Frontend integrado desde la carpeta public
app.use(express.static(path.join(__dirname, '../public')));

// Integrar todos los endpoints REST bajo el prefijo /api
app.use('/api', apiRoutes);

app.listen(PUERTO, () => {
    console.log(`Sistema Parkeo integrado ejecutándose en http://localhost:${PUERTO}`);
});