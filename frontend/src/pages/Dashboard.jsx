import { useEffect, useState } from 'react';
import Summary from '../components/Summary.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionList from '../components/TransactionList.jsx';
import * as api from '../services/api.js';

export default function Dashboard({ user, onLogout }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      const { data } = await api.getTransactions();
      setItems(data);
      setError('');
    } catch (err) {
      setError(api.errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Returns true on success so the form knows it can reset
  async function save(data) {
    try {
      if (editing) await api.updateTransaction(editing._id, data);
      else await api.addTransaction(data);
      setEditing(null);
      await load();
      return true;
    } catch (err) {
      setError(api.errorMessage(err));
      return false;
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await api.deleteTransaction(id);
      if (editing?._id === id) setEditing(null);
      await load();
    } catch (err) {
      setError(api.errorMessage(err));
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Hello, {user.name}</h1>
        <button className="secondary" onClick={onLogout}>Log out</button>
      </header>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading your transactions...</p>
      ) : (
        <>
          <Summary items={items} />
          <TransactionForm
            key={editing?._id || 'new'}
            editing={editing}
            onSave={save}
            onCancel={() => setEditing(null)}
          />
          <section className="card">
            <div className="row">
              <h2>{showAll ? 'All transactions' : 'Recent transactions'}</h2>
              {items.length > 5 && (
                <button className="secondary" onClick={() => setShowAll(!showAll)}>
                  {showAll ? 'Show recent' : `Show all (${items.length})`}
                </button>
              )}
            </div>
            <TransactionList items={showAll ? items : items.slice(0, 5)} onEdit={setEditing} onDelete={remove} />
          </section>
        </>
      )}
    </div>
  );
}
