import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password, 'user');
      navigate('/studio');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-serif text-3xl font-semibold text-charcoal">Create account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm">
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
        <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <input type="password" placeholder="Password (min 6 chars)" value={password} onChange={(e) => setPassword(e.target.value)} minLength={6} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <button type="submit" className="w-full rounded-full bg-charcoal py-2.5 text-sm font-medium text-white hover:bg-stone-800">Sign up</button>
      </form>
      <p className="mt-4 text-center text-sm text-stone-600">
        Have an account? <Link to="/login" className="font-medium text-terracotta-600 hover:underline">Log in</Link>
      </p>
    </div>
  );
}
