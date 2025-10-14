// bootstrap/server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Configura o EJS como motor de view
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../resources/views'));

// Middleware para JSON
app.use(express.json());

// Rota inicial de teste
app.get('/', (req, res) => {
  res.send('Servidor funcionando íº€');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
