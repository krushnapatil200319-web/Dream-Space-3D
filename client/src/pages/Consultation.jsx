import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import API from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function Consultation() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    roomType: 'Living Room',
    budgetRange: '$5,000 - $15,000',
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/consultations', form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-terracotta-500" />
        <h1 className="mt-4 font-serif text-2xl font-semibold text-charcoal">Request Received</h1>
        <p className="mt-2 text-sm text-stone-600">We’ll reach out to {form.email} to confirm your 3D design session.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-charcoal">Book a 3D Consultation</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm">
        <input placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <select value={form.roomType} onChange={(e) => setForm({ ...form, roomType: e.target.value })} className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm">
          <option>Living Room</option><option>Bedroom</option><option>Dining</option><option>Home Office</option><option>Full Home</option>
        </select>
        <input type="date" value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} required className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <textarea rows={3} placeholder="Project notes..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2.5 text-sm" />
        <button type="submit" className="w-full rounded-full bg-charcoal py-3 text-sm font-medium text-white hover:bg-stone-800">
          Request Consultation
        </button>
      </form>
    </div>
  );
}
