import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Box, LogOut, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ theme = 'light', onToggleTheme = () => {} }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navClass = ({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-terracotta-600' : 'text-stone-600 hover:text-charcoal'}`;
  return (
    <header className="site-header sticky top-0 z-40 border-b border-sand-200 bg-sand-50/95 backdrop-blur">
      <div className="mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-serif text-lg font-semibold text-charcoal"><span className="rounded-xl bg-terracotta-500/10 p-2"><Box className="h-5 w-5 text-terracotta-500" /></span>Dream Space <span className="text-terracotta-600">3D</span></Link>
        <nav className="hidden items-center gap-5 xl:flex">
          <NavLink to="/" className={navClass} end>Home</NavLink><NavLink to="/studio" className={navClass}>3D Studio</NavLink><NavLink to="/designs" className={navClass}>My Rooms</NavLink><NavLink to="/explore" className={navClass}>Inspiration</NavLink><NavLink to="/services" className={navClass}>Services</NavLink><NavLink to="/about" className={navClass}>About</NavLink><NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} className="theme-toggle rounded-full border border-sand-300 p-2 text-charcoal transition hover:bg-sand-100">{theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</button>
          {user ? <><span className="hidden text-sm text-stone-600 sm:inline">{user.name}</span><button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-1 rounded-full border border-sand-300 px-3 py-2 text-xs font-medium text-charcoal hover:bg-sand-100"><LogOut className="h-3.5 w-3.5" /> Logout</button></> : <><Link to="/login" className="hidden text-sm font-medium text-stone-700 hover:text-charcoal sm:inline">Log in</Link><Link to="/register" className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800">Get started</Link></>}
        </div>
      </div>
    </header>
  );
}
