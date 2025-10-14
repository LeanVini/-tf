// app/Routes/web.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const UserModel = require('../Models/UserModel');
const UserViewController = require('../Http/Controllers/User/UserViewController');
const verifyToken = require('../Http/Middleware/verifyToken');

const secret = 'meu-segredo';

// Login - GET
router.get('/login', (req, res) => {
  res.render('login');
});

// Login - POST
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = UserModel.findByEmail(email);

  if (!user || user.password !== password) {
    return res.render('login', { error: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    secret,
    { expiresIn: '1h' }
  );

  res.cookie('token', token);
  res.redirect('/users');
});

// Rota protegida
router.get('/users', verifyToken, UserViewController.index);

module.exports = router;
