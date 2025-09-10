const pool = require('../config/db');

exports.create = async (user_id, amount, date, source, type, description) => {
  const result = await pool.query(
    'INSERT INTO revenues (user_id, amount, date, source, type, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [user_id, amount, date, source, type || 'Fixe', description]
  );
  return result.rows[0];
};

exports.findAllByUser = async (user_id) => {
  const result = await pool.query('SELECT * FROM revenues WHERE user_id = $1', [user_id]);
  return result.rows;
};

exports.findById = async (id, user_id) => {
  const result = await pool.query('SELECT * FROM revenues WHERE id = $1 AND user_id = $2', [id, user_id]);
  return result.rows[0];
};

exports.delete = async (id, user_id) => {
  const result = await pool.query('DELETE FROM revenues WHERE id = $1 AND user_id = $2 RETURNING *', [id, user_id]);
  return result.rowCount > 0 ? result.rows[0] : null;
};