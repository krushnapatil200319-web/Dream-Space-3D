import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Plus, Trash2 } from 'lucide-react';
import API from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function MyDesigns() {
  const { user } = useAuth();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const endpoint = user ? '/designs/mine' : '/designs';
      const { data } = await API.get(endpoint);
      setDesigns(data);
    } catch (_err) {
      setDesigns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this 3D room design?')) return;
    await API.delete(`/designs/${id}`);
    setDesigns((prev) => prev.filter((d) => d._id !== id));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal">
            {user ? 'My 3D Room Designs' : 'Community 3D Rooms'}
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Open any saved layout directly in the interactive 3D Studio.
          </p>
        </div>
        <Link
          to="/studio"
          className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-800"
        >
          <Plus className="h-4 w-4" /> New 3D Room
        </Link>
      </div>

      {loading ? (
        <p className="mt-12 text-center text-sm text-stone-500">Loading 3D designs...</p>
      ) : designs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-sand-300 bg-white p-12 text-center">
          <p className="text-sm text-stone-600">No saved 3D room layouts yet.</p>
          <Link to="/studio" className="mt-4 inline-block rounded-full bg-charcoal px-5 py-2 text-sm text-white">
            Open 3D Studio
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((d) => (
            <div key={d._id} className="flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-terracotta-500/10 px-2.5 py-1 text-xs font-medium text-terracotta-600">
                  <Box className="h-3 w-3" /> {d.roomType}
                </span>
                <span className="text-xs text-stone-500">{d.items?.length || 0} items</span>
              </div>
              <h2 className="text-lg font-semibold text-charcoal">{d.name}</h2>
              <p className="mt-1 text-xs text-stone-500">
                Room: {d.roomConfig?.width}m × {d.roomConfig?.depth}m · Est. ${(d.estimatedTotal || 0).toLocaleString()}
              </p>

              <div className="mt-5 flex items-center gap-2 pt-3 border-t border-sand-100">
                <Link
                  to={`/studio/${d._id}`}
                  className="flex-1 rounded-full bg-charcoal py-2 text-center text-xs font-medium text-white hover:bg-stone-800"
                >
                  Open in 3D Studio
                </Link>
                {user && d.author && (d.author === user.id || d.author._id === user.id) && (
                  <button
                    onClick={() => handleDelete(d._id)}
                    className="rounded-full border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    title="Delete design"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
