import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/studio');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-serif text-3xl font-semibold text-charcoal">Log in</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm">
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <button type="submit" className="w-full rounded-full bg-charcoal py-2.5 text-sm font-medium text-white hover:bg-stone-800">Log in</button>
        <p className="text-center text-xs text-stone-500">Demo: demo@dreamspace.app / dream1234</p>
      </form>
      <p className="mt-4 text-center text-sm text-stone-600">
        No account? <Link to="/register" className="font-medium text-terracotta-600 hover:underline">Sign up</Link>
      </p>
    </div>
  );
}
