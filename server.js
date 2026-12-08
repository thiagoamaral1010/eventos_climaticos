const express = require('express');
const cors = require('cors');
const usuarioRoutes = require('./src/routes/usuario.routes');
const eventoRoutes = require('./src/routes/evento.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/usuario', usuarioRoutes);
app.use('/evento', eventoRoutes);

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
