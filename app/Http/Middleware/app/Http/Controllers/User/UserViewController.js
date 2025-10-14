// app/Http/Controllers/User/UserViewController.js
const UserModel = require('../../../../Models/UserModel');

module.exports = {
  index(req, res) {
    const currentUser = req.user;
    const users = UserModel.findAll();

    res.render('users', {
      currentUser,
      users
    });
  }
};
