import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser, registerUser, errorMessage } from '../services/api.js';

export default function AuthPage({ mode, onLogin }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await (isRegister ? registerUser : loginUser)(form);
      onLogin(data);
    } catch (err) {
      setError(errorMessage(err));
      setLoading(false);
    }
  }

  return (
    <main className="auth">
      <form className="card" onSubmit={submit}>
        <h1>{isRegister ? 'Create your account' : 'Log in to Expense Tracker'}</h1>
        {error && <p className="error">{error}</p>}
        {isRegister && (
          <label>Name<input name="name" value={form.name} onChange={change} required /></label>
        )}
        <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
        <label>Password
          <input type="password" name="password" value={form.password} onChange={change} required minLength={6} />
        </label>
        <button disabled={loading}>
          {loading ? 'Please wait...' : isRegister ? 'Create account' : 'Log in'}
        </button>
        <p>
          {isRegister ? 'Already registered? ' : 'New here? '}
          <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link>
        </p>
      </form>
    </main>
  );
}
