const pool = require('../config/db');

exports.create = async (user_id, amount, date, category, type, description) => {
  const result = await pool.query(
    'INSERT INTO expenses (user_id, amount, date, category, type, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [user_id, amount, date, category || 'Ponctuelle', type || 'Variable', description]
  );
  return result.rows[0];
};

exports.findAllByUser = async (user_id) => {
  const result = await pool.query('SELECT * FROM expenses WHERE user_id = $1', [user_id]);
  return result.rows;
};

exports.findById = async (id, user_id) => {
  const result = await pool.query('SELECT * FROM expenses WHERE id = $1 AND user_id = $2', [id, user_id]);
  return result.rows[0];
};

exports.delete = async (id, user_id) => {
  const result = await pool.query('DELETE FROM expenses WHERE id = $1 AND user_id = $2 RETURNING *', [id, user_id]);
  return result.rowCount > 0 ? result.rows[0] : null;
};