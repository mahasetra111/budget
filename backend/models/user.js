const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.register = async (full_name, email, password) => {
  const hashed = await bcrypt.hash(password, 10);
  const result = await pool.query(
    'INSERT INTO users (full_name, email, password, monthly_budget) VALUES ($1, $2, $3, $4) RETURNING id, full_name, email',
    [full_name, email, hashed, 0]
  );
  return result.rows[0];
};

exports.login = async (email) => {
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
};

exports.findById = async (id) => {
  const result = await pool.query('SELECT id, full_name, email, monthly_budget FROM users WHERE id = $1', [id]);
  return result.rows[0];
};