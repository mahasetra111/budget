const Revenue = require('../models/revenue');

exports.addRevenue = async (req, res) => {
  const { amount, date, source, description, type } = req.body;
  const user_id = req.user.id;

  try {
    const revenue = await Revenue.create(user_id, amount, date, source, type, description);
    res.status(201).json(revenue);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getRevenues = async (req, res) => {
  const user_id = req.user.id;

  try {
    const revenues = await Revenue.findAllByUser(user_id);
    res.json(revenues);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteRevenue = async (req, res) => {
  const { id } = req.params;
  const user_id = req.user.id;

  try {
    const deleted = await Revenue.delete(id, user_id);
    if (!deleted) return res.status(404).json({ error: 'Revenu non trouvé' });
    res.json({ message: 'Revenu supprimé' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};