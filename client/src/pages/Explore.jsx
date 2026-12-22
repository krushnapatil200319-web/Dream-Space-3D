import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

export default function Explore() {
  const [spaces, setSpaces] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('/spaces')
      .then((res) => {
        setSpaces(res.data);
        setStatus('ready');
      })
      .catch((err) => {
        setError(
          err.response
            ? `Server error ${err.response.status}: ${err.response.data?.message || 'could not load spaces'}`
            : `Cannot reach the API at ${API.defaults.baseURL}. Is the server running?`
        );
        setStatus('error');
      });
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal">Interior Inspiration</h1>
          <p className="mt-1 text-sm text-stone-600">Curated room concepts to inspire your next 3D furniture layout.</p>
        </div>
        <Link to="/studio" className="rounded-full bg-charcoal px-4 py-2 text-xs font-medium text-white hover:bg-stone-800">
          Recreate in 3D Studio
        </Link>
      </div>

      {status === 'loading' && <p className="mt-8 text-sm text-stone-600">Loading spaces…</p>}
      {status === 'error' && (
        <p className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
      )}
      {status === 'ready' && spaces.length === 0 && (
        <p className="mt-8 text-sm text-stone-600">No spaces yet. Run <code>npm run seed</code> in the server folder.</p>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {spaces.map((s) => (
          <article key={s._id} className="feature-card overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
            <img src={s.imageUrl} alt={s.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <div className="p-4">
              <div className="flex justify-between text-xs text-stone-500">
                <span>{s.roomType}</span>
                <span>{s.style}</span>
              </div>
              <h2 className="mt-1 text-base font-semibold text-charcoal">{s.title}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-stone-600">{s.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
