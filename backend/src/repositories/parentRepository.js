const db = require('../db/postgres');

exports.createParent = ({ id, email, passwordHash }) =>
  db.query('INSERT INTO parents (id, email, password_hash) VALUES ($1,$2,$3) RETURNING id, email, created_at', [id, email, passwordHash]);

exports.findByEmail = (email) =>
  db.query('SELECT * FROM parents WHERE email = $1', [email]);
