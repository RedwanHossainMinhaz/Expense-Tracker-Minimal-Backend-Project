export const money = (n) =>
  `${n < 0 ? '-' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function Summary({ items }) {
  const total = (type) =>
    items.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0);
  const income = total('income');
  const expense = total('expense');

  return (
    <section className="summary">
      <div className="card balance"><span>Current balance</span><strong>{money(income - expense)}</strong></div>
      <div className="card"><span>Total income</span><strong className="income">{money(income)}</strong></div>
      <div className="card"><span>Total expenses</span><strong className="expense">{money(expense)}</strong></div>
    </section>
  );
}
