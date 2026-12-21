import React, { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Studio3D from './pages/Studio3D';
import MyDesigns from './pages/MyDesigns';
import Explore from './pages/Explore';
import Consultation from './pages/Consultation';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

export default function App() {
  const location = useLocation();
  const isStudio = location.pathname.startsWith('/studio');
  const [theme, setTheme] = useState(() => localStorage.getItem('dreamspace-theme') || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('dreamspace-theme', theme);
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light');
  return (
    <div className="app-shell flex min-h-screen flex-col">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className={`flex-1 ${isStudio ? "" : "themeable"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<Studio3D />} />
          <Route path="/studio/:id" element={<Studio3D />} />
          <Route path="/designs" element={<MyDesigns />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
