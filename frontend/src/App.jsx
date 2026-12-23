import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  const [user, setUser] = useState(() =>
    localStorage.getItem('token') ? JSON.parse(localStorage.getItem('user')) : null
  );

  function handleLogin({ token, user }) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  }

  function handleLogout() {
    localStorage.clear();
    setUser(null);
  }

  const auth = (mode) =>
    user ? <Navigate to="/" replace /> : <AuthPage key={mode} mode={mode} onLogin={handleLogin} />;

  return (
    <Routes>
      <Route path="/login" element={auth('login')} />
      <Route path="/register" element={auth('register')} />
      <Route
        path="/"
        element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
