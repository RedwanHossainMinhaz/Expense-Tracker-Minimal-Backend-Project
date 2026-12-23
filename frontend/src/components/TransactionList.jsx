import { money } from './Summary.jsx';

export default function TransactionList({ items, onEdit, onDelete }) {
  if (items.length === 0) return <p>No transactions yet. Add your first one above.</p>;

  return (
    <ul className="list">
      {items.map((t) => (
        <li key={t._id}>
          <div className="info">
            <b>{t.category}</b>
            <small>{t.date.slice(0, 10)} {t.description}</small>
          </div>
          <strong className={t.type}>{t.type === 'income' ? '+' : '-'}{money(t.amount)}</strong>
          <div className="actions">
            <button className="secondary" onClick={() => onEdit(t)}>Edit</button>
            <button className="secondary expense" onClick={() => onDelete(t._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
