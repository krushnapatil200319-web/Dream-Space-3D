import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Copy, Grid3X3, Layers, Moon, Plus, Save, Sun, Trash2 } from 'lucide-react';
import API from '../api/api';
import { useAuth } from '../context/AuthContext';
import RoomCanvas from '../components/RoomCanvas';
import { COLOR_SWATCHES, FURNITURE_CATALOG } from '../data/furnitureCatalog';

const DEFAULT_ITEMS = [
  { uid: 'rug_init', type: 'rug', name: 'Woven Area Rug', category: 'Decor', price: 320, position: [0, 0, 0.2], rotationY: 0, scale: 1.05, color: '#D8CCB8' },
  { uid: 'sofa_init', type: 'sofa', name: 'Linen 3-Seater Sofa', category: 'Seating', price: 1450, position: [0, 0, -1.5], rotationY: 0, scale: 1, color: '#EAE2D6' },
  { uid: 'table_init', type: 'coffee_table', name: 'Oak Coffee Table', category: 'Tables', price: 420, position: [0, 0, 0.1], rotationY: 0, scale: 1, color: '#B08A60' },
  { uid: 'lamp_init', type: 'lamp', name: 'Floor Lamp', category: 'Lighting', price: 210, position: [2.1, 0, -1.6], rotationY: 0, scale: 1, color: '#2F2D2A' },
  { uid: 'plant_init', type: 'plant', name: 'Potted Indoor Plant', category: 'Decor', price: 120, position: [-2.9, 0, -2.3], rotationY: 0, scale: 1, color: '#4E6E4E' },
  { uid: 'art_init', type: 'wall_art', name: 'Framed Wall Art', category: 'Decor', price: 180, position: [0, 2.0, -3.92], rotationY: 0, scale: 1, color: '#C06C4E' },
];

export default function Studio3D() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [designName, setDesignName] = useState('My Dream Room');
  const [roomType, setRoomType] = useState('Living Room');
  const [roomConfig, setRoomConfig] = useState({
    width: 10,
    depth: 8,
    wallColor: '#F4F0EA',
    floorColor: '#C7A984',
  });
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [selectedUid, setSelectedUid] = useState(null);
  const [showGrid, setShowGrid] = useState(true);
  const [showWalls, setShowWalls] = useState(true);
  const [timeOfDay, setTimeOfDay] = useState('day');
  const [activeTab, setActiveTab] = useState('catalog'); // catalog | room
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (!id) return;
    API.get(`/designs/${id}`)
      .then((res) => {
        const d = res.data;
        setDesignName(d.name);
        setRoomType(d.roomType || 'Living Room');
        if (d.roomConfig) setRoomConfig(d.roomConfig);
        if (Array.isArray(d.items)) setItems(d.items);
      })
      .catch(() => setStatusMsg('Could not load saved design.'));
  }, [id]);

  const selectedItem = items.find((i) => i.uid === selectedUid) || null;
  const totalBudget = items.reduce((sum, i) => sum + (Number(i.price) || 0), 0);

  const addFurniture = (template) => {
    const uid = `${template.type}_${Date.now()}`;
    const yPos = template.type === 'wall_art' ? 2.0 : 0;
    const zPos = template.type === 'wall_art' ? -roomConfig.depth / 2 + 0.08 : (Math.random() - 0.5) * 2;
    const xPos = (Math.random() - 0.5) * 2.5;
    const newItem = {
      uid,
      type: template.type,
      name: template.name,
      category: template.category,
      price: template.price,
      position: [Number(xPos.toFixed(2)), yPos, Number(zPos.toFixed(2))],
      rotationY: 0,
      scale: 1,
      color: template.defaultColor,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedUid(uid);
  };

  const updateSelected = (patch) => {
    if (!selectedUid) return;
    setItems((prev) =>
      prev.map((item) => (item.uid === selectedUid ? { ...item, ...patch } : item))
    );
  };

  const updateSelectedPos = (axisIndex, value) => {
    if (!selectedItem) return;
    const nextPos = [...selectedItem.position];
    nextPos[axisIndex] = Number(value);
    updateSelected({ position: nextPos });
  };

  const duplicateSelected = () => {
    if (!selectedItem) return;
    const uid = `${selectedItem.type}_${Date.now()}`;
    const copy = {
      ...selectedItem,
      uid,
      position: [selectedItem.position[0] + 0.8, selectedItem.position[1], selectedItem.position[2] + 0.4],
    };
    setItems((prev) => [...prev, copy]);
    setSelectedUid(uid);
  };

  const deleteSelected = () => {
    if (!selectedUid) return;
    setItems((prev) => prev.filter((i) => i.uid !== selectedUid));
    setSelectedUid(null);
  };

  const handleSave = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSaving(true);
    setStatusMsg('');
    try {
      const payload = { name: designName, roomType, roomConfig, items };
      if (id) {
        await API.put(`/designs/${id}`, payload);
        setStatusMsg('Design updated in MongoDB.');
      } else {
        const { data } = await API.post('/designs', payload);
        setStatusMsg('Design saved to MongoDB!');
        navigate(`/studio/${data._id}`, { replace: true });
      }
    } catch (err) {
      setStatusMsg(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-61px)] flex-col overflow-hidden bg-sand-50 lg:flex-row">
      {/* Left Sidebar: Catalog & Room */}
      <aside className="flex w-full flex-col border-b border-sand-200 bg-white lg:w-72 lg:border-b-0 lg:border-r">
        <div className="flex border-b border-sand-200">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-xs font-semibold uppercase tracking-wide ${
              activeTab === 'catalog' ? 'border-b-2 border-terracotta-500 text-terracotta-600' : 'text-stone-500'
            }`}
          >
            <Box className="h-3.5 w-3.5" /> Furniture
          </button>
          <button
            onClick={() => setActiveTab('room')}
            className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-xs font-semibold uppercase tracking-wide ${
              activeTab === 'room' ? 'border-b-2 border-terracotta-500 text-terracotta-600' : 'text-stone-500'
            }`}
          >
            <Layers className="h-3.5 w-3.5" /> Room
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {activeTab === 'catalog' ? (
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {FURNITURE_CATALOG.map((item) => (
                <button
                  key={item.type}
                  onClick={() => addFurniture(item)}
                  className="flex items-center justify-between rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2.5 text-left transition hover:border-terracotta-500 hover:bg-white"
                >
                  <div>
                    <p className="text-xs font-semibold text-charcoal">{item.name}</p>
                    <p className="text-[11px] text-stone-500">{item.category} · ${item.price}</p>
                  </div>
                  <Plus className="h-4 w-4 shrink-0 text-terracotta-500" />
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4 p-1">
              <div>
                <label className="text-xs font-semibold text-stone-600">Room Width ({roomConfig.width}m)</label>
                <input
                  type="range" min="6" max="16" step="0.5"
                  value={roomConfig.width}
                  onChange={(e) => setRoomConfig({ ...roomConfig, width: Number(e.target.value) })}
                  className="mt-1 w-full accent-terracotta-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600">Room Depth ({roomConfig.depth}m)</label>
                <input
                  type="range" min="6" max="14" step="0.5"
                  value={roomConfig.depth}
                  onChange={(e) => setRoomConfig({ ...roomConfig, depth: Number(e.target.value) })}
                  className="mt-1 w-full accent-terracotta-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600">Wall Color</label>
                <input
                  type="color"
                  value={roomConfig.wallColor}
                  onChange={(e) => setRoomConfig({ ...roomConfig, wallColor: e.target.value })}
                  className="mt-1 h-9 w-full cursor-pointer rounded-lg border border-sand-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-stone-600">Floor Color</label>
                <input
                  type="color"
                  value={roomConfig.floorColor}
                  onChange={(e) => setRoomConfig({ ...roomConfig, floorColor: e.target.value })}
                  className="mt-1 h-9 w-full cursor-pointer rounded-lg border border-sand-200"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowGrid((v) => !v)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-lg border py-2 text-xs font-medium ${
                    showGrid ? 'border-terracotta-500 bg-terracotta-500/10 text-terracotta-600' : 'border-sand-200 text-stone-600'
                  }`}
                >
                  <Grid3X3 className="h-3.5 w-3.5" /> Grid
                </button>
                <button
                  onClick={() => setShowWalls((v) => !v)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-lg border py-2 text-xs font-medium ${
                    showWalls ? 'border-terracotta-500 bg-terracotta-500/10 text-terracotta-600' : 'border-sand-200 text-stone-600'
                  }`}
                >
                  Walls
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Budget footer */}
        <div className="border-t border-sand-200 bg-sand-50 px-4 py-3 text-xs">
          <div className="flex justify-between text-stone-600">
            <span>Items in room</span>
            <span className="font-semibold text-charcoal">{items.length}</span>
          </div>
          <div className="mt-1 flex justify-between text-sm font-semibold text-charcoal">
            <span>Estimated Total</span>
            <span>${totalBudget.toLocaleString()}</span>
          </div>
        </div>
      </aside>

      {/* Center 3D Viewport */}
      <div className="relative flex flex-1 flex-col">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-200 bg-white px-4 py-2.5">
          <div className="flex flex-1 items-center gap-2">
            <input
              value={designName}
              onChange={(e) => setDesignName(e.target.value)}
              className="w-48 rounded-lg border border-sand-200 bg-sand-50 px-2.5 py-1.5 text-sm font-semibold text-charcoal focus:border-terracotta-500 focus:outline-none sm:w-64"
            />
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="hidden rounded-lg border border-sand-200 bg-sand-50 px-2 py-1.5 text-xs text-stone-700 sm:block"
            >
              <option>Living Room</option>
              <option>Bedroom</option>
              <option>Dining</option>
              <option>Home Office</option>
              <option>Studio</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-sand-200 bg-sand-50 p-1" aria-label="Room lighting mode">
              <button
                type="button"
                onClick={() => setTimeOfDay('day')}
                aria-pressed={timeOfDay === 'day'}
                title="Day mode"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold transition ${timeOfDay === 'day' ? 'bg-amber-100 text-amber-800 shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
              >
                <Sun className="h-3.5 w-3.5" /> Day
              </button>
              <button
                type="button"
                onClick={() => setTimeOfDay('night')}
                aria-pressed={timeOfDay === 'night'}
                title="Night mode"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold transition ${timeOfDay === 'night' ? 'bg-indigo-950 text-indigo-100 shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
              >
                <Moon className="h-3.5 w-3.5" /> Night
              </button>
            </div>
            {statusMsg && <span className="text-xs font-medium text-terracotta-600">{statusMsg}</span>}
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-1.5 text-xs font-medium text-white transition hover:bg-stone-800 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : id ? 'Update Design' : 'Save Design'}
            </button>
          </div>
        </div>

        <div className="min-h-[380px] flex-1">
          <RoomCanvas
            roomConfig={roomConfig}
            items={items}
            selectedUid={selectedUid}
            onSelectItem={setSelectedUid}
            showGrid={showGrid}
            showWalls={showWalls}
            timeOfDay={timeOfDay}
          />
        </div>
      </div>

      {/* Right Inspector */}
      <aside className="w-full border-t border-sand-200 bg-white p-4 lg:w-64 lg:border-l lg:border-t-0">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Item Inspector</h2>

        {!selectedItem ? (
          <p className="mt-4 text-xs leading-relaxed text-stone-500">
            Click any 3D furniture piece inside the room to move, rotate, resize, or recolor it.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-sm font-semibold text-charcoal">{selectedItem.name}</p>
              <p className="text-xs text-stone-500">{selectedItem.category} · ${selectedItem.price}</p>
            </div>

            <div>
              <label className="text-xs font-medium text-stone-600">Move X ({selectedItem.position[0].toFixed(1)}m)</label>
              <input
                type="range" min={-roomConfig.width / 2 + 0.5} max={roomConfig.width / 2 - 0.5} step="0.1"
                value={selectedItem.position[0]}
                onChange={(e) => updateSelectedPos(0, e.target.value)}
                className="w-full accent-terracotta-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-stone-600">Move Z ({selectedItem.position[2].toFixed(1)}m)</label>
              <input
                type="range" min={-roomConfig.depth / 2 + 0.1} max={roomConfig.depth / 2 - 0.5} step="0.1"
                value={selectedItem.position[2]}
                onChange={(e) => updateSelectedPos(2, e.target.value)}
                className="w-full accent-terracotta-500"
              />
            </div>

            {selectedItem.type === 'wall_art' && (
              <div>
                <label className="text-xs font-medium text-stone-600">Height Y ({selectedItem.position[1].toFixed(1)}m)</label>
                <input
                  type="range" min="0.8" max="2.8" step="0.1"
                  value={selectedItem.position[1]}
                  onChange={(e) => updateSelectedPos(1, e.target.value)}
                  className="w-full accent-terracotta-500"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-stone-600">Rotate ({selectedItem.rotationY}°)</label>
              <input
                type="range" min="-180" max="180" step="5"
                value={selectedItem.rotationY}
                onChange={(e) => updateSelected({ rotationY: Number(e.target.value) })}
                className="w-full accent-terracotta-500"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-stone-600">Scale ({selectedItem.scale.toFixed(2)}x)</label>
              <input
                type="range" min="0.6" max="1.6" step="0.05"
                value={selectedItem.scale}
                onChange={(e) => updateSelected({ scale: Number(e.target.value) })}
                className="w-full accent-terracotta-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-600">Material Color</label>
              <div className="flex flex-wrap gap-1.5">
                {COLOR_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    onClick={() => updateSelected({ color: hex })}
                    className={`h-6 w-6 rounded-full border ${
                      selectedItem.color === hex ? 'ring-2 ring-terracotta-500 ring-offset-1' : 'border-sand-300'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={duplicateSelected}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-sand-300 py-1.5 text-xs font-medium text-charcoal hover:bg-sand-50"
              >
                <Copy className="h-3.5 w-3.5" /> Duplicate
              </button>
              <button
                onClick={deleteSelected}
                className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-red-200 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
