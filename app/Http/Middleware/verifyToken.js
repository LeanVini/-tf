// app/Http/Middleware/verifyToken.js
const jwt = require('jsonwebtoken');
const secret = 'meu-segredo';

module.exports = (req, res, next) => {
  const token = req.cookies?.token || req.headers['authorization']?.replace('Bearer ', '');
  if (!token) {
    return res.render('login');
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('Token inválido:', err);
    return res.render('login');
  }
};
