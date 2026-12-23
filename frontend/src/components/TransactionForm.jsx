import { useState } from 'react';

const blank = () => ({
  type: 'expense',
  amount: '',
  category: '',
  description: '',
  date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD, local time
});

export default function TransactionForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    editing ? { ...editing, date: editing.date.slice(0, 10) } : blank()
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const ok = await onSave({ ...form, amount: Number(form.amount) });
    if (ok) setForm(blank());
    setSaving(false);
  }

  return (
    <form className="card grid" onSubmit={submit}>
      <h2>{editing ? 'Edit transaction' : 'Add transaction'}</h2>
      <label>Type
        <select name="type" value={form.type} onChange={change}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>
      <label>Amount<input type="number" name="amount" min="0.01" step="0.01" value={form.amount} onChange={change} required /></label>
      <label>Category<input name="category" placeholder="Food, Salary, Rent" value={form.category} onChange={change} required /></label>
      <label>Date<input type="date" name="date" value={form.date} onChange={change} required /></label>
      <label className="wide">Description (optional)<input name="description" value={form.description} onChange={change} /></label>
      <div className="wide actions">
        <button disabled={saving}>{saving ? 'Saving...' : editing ? 'Save changes' : 'Add transaction'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
