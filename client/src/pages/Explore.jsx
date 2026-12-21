import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

export default function Explore() {
  const [spaces, setSpaces] = useState([]);

  useEffect(() => {
    API.get('/spaces').then((res) => setSpaces(res.data)).catch(() => setSpaces([]));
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

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {spaces.map((s) => (
          <article key={s._id} className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-sm">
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
