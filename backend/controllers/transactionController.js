import Transaction from '../models/Transaction.js';

// Only these fields can come from the client (never "user")
const pickFields = ({ type, amount, category, description, date } = {}) => ({
  type, amount, category, description, date,
});

export async function getTransactions(req, res) {
  const list = await Transaction.find({ user: req.userId }).sort({ date: -1, createdAt: -1 });
  res.json(list);
}

export async function createTransaction(req, res) {
  const item = await Transaction.create({ ...pickFields(req.body), user: req.userId });
  res.status(201).json(item);
}

export async function updateTransaction(req, res) {
  const item = await Transaction.findOne({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  item.set(pickFields(req.body));
  await item.save();
  res.json(item);
}

export async function deleteTransaction(req, res) {
  const item = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!item) return res.status(404).json({ message: 'Transaction not found' });
  res.json({ message: 'Deleted' });
}
