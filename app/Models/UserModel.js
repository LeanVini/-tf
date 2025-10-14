// app/Models/UserModel.js

// Usuários simulados — depois pode trocar por banco
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com', password: '123' },
  { id: 2, name: 'Bob', email: 'bob@example.com', password: '123' },
  { id: 3, name: 'Carol', email: 'carol@example.com', password: '123' }
];

module.exports = {
  findAll() {
    return users;
  },

  findByEmail(email) {
    return users.find(u => u.email === email);
  }
};
