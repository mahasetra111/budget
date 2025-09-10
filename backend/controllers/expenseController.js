const Expense = require('../models/expense');

exports.addExpense = async (req, res) => {
  const { amount, date, category, description, type } = req.body;
  const user_id = req.user.id;

  try {
    const expense = await Expense.create(user_id, amount, date, category, type, description);
    res.status(201).json(expense);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getExpenses = async (req, res) => {
  const user_id = req.user.id;

  try {
    const expenses = await Expense.findAllByUser(user_id);
    res.json(expenses);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  const user_id = req.user.id;

  try {
    const deleted = await Expense.delete(id, user_id);
    if (!deleted) return res.status(404).json({ error: 'Dépense non trouvée' });
    res.json({ message: 'Dépense supprimée' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};