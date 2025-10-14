// bootstrap/server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Configurar views (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../resources/views'));

// Middleware para corpo das requisições
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.send('Servidor funcionando 🚀');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
