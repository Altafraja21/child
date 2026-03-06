const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const parentRepository = require('../repositories/parentRepository');
const { signToken } = require('../utils/jwt');

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const existing = await parentRepository.findByEmail(email);
    if (existing.rows.length) return res.status(409).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const parent = await parentRepository.createParent({ id: uuid(), email, passwordHash });
    return res.status(201).json({ parent: parent.rows[0] });
  } catch (error) {
    return next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const parent = await parentRepository.findByEmail(email);
    if (!parent.rows.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = parent.rows[0];
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken({ sub: user.id, email: user.email });
    return res.json({ token });
  } catch (error) {
    return next(error);
  }
};
