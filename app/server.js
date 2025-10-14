// bootstrap/server.js
const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const webRoutes = require('../app/Routes/web');

const app = express();

// Middlewares globais
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// Configuração do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'resources', 'views'));

// Rotas
app.use('/', webRoutes);

// Inicialização
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
