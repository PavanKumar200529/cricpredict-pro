import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'DLS Calculator', path: '/dls', icon: 'calculate' },
    { name: 'Venue Insights', path: '/venues', icon: 'stadium' },
    { name: 'Admin Panel', path: '/admin', icon: 'settings' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-primary-container text-on-surface font-body-md overflow-x-hidden">
      {/* Top Navigation Bar */}
      <header className="flex justify-between items-center w-full px-container-margin h-16 sticky top-0 z-50 bg-surface/70 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,210,255,0.1)]">
        <div className="flex items-center gap-base">
          <span className="font-headline-md text-headline-md font-extrabold text-secondary-fixed-dim tracking-tighter">
            CricPredict Pro
          </span>
        </div>
        <nav className="hidden md:flex gap-8 items-center h-full">
          <a className="font-label-caps text-label-caps text-on-surface-variant/70 hover:text-on-surface transition-all duration-300" href="#">Live Matches</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant/70 hover:text-on-surface transition-all duration-300" href="#">Series</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant/70 hover:text-on-surface transition-all duration-300" href="#">Rankings</a>
          <a className="font-label-caps text-label-caps text-on-surface-variant/70 hover:text-on-surface transition-all duration-300" href="#">Archive</a>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1">
            <span className="material-symbols-outlined text-on-surface-variant/50 text-sm">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-40 outline-none pl-2" placeholder="Search analytics..." type="text"/>
          </div>
          <button className="material-symbols-outlined text-on-surface-variant hover:text-secondary-fixed-dim transition-colors">notifications</button>
          <Link to="/admin" className="material-symbols-outlined text-on-surface-variant hover:text-secondary-fixed-dim transition-colors">settings</Link>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-secondary-fixed-dim/30">
            <div className="w-full h-full bg-secondary-container/20 flex items-center justify-center text-secondary-fixed-dim text-xs font-bold">
              DA
            </div>
          </div>
        </div>
      </header>

      {/* Side Navigation Bar - Desktop only */}
      <aside className="fixed left-0 top-0 h-full flex flex-col z-40 py-base bg-surface-container-lowest/80 backdrop-blur-2xl border-r border-white/5 w-64 hidden xl:flex pt-20">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-secondary-container/20 flex items-center justify-center border border-secondary-fixed-dim/20">
              <span className="material-symbols-outlined text-secondary-fixed-dim">analytics</span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface leading-tight">CricPredict</h2>
              <p className="font-label-caps text-[10px] tracking-widest text-on-surface-variant/60">PRECISION ANALYTICS</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-1 px-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg font-bold transition-transform duration-200 hover:translate-x-1 ${
                isActive(item.path)
                  ? 'bg-secondary-container/20 text-secondary-fixed-dim border-r-4 border-secondary-fixed-dim brightness-125'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-label-caps text-label-caps">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="mt-auto px-6 mb-8">
          <Link to="/" className="w-full py-3 bg-secondary-container text-on-secondary-container font-bold rounded flex items-center justify-center gap-2 shadow-lg shadow-secondary-container/20 hover:brightness-110 active:scale-95 transition-all">
            <span className="material-symbols-outlined">add</span>
            <span className="font-label-caps text-label-caps">New Prediction</span>
          </Link>
        </div>

        <div className="border-t border-white/5 px-3 py-4">
          <a className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-transform duration-200" href="#">
            <span className="material-symbols-outlined text-sm">help</span>
            <span className="font-label-caps text-label-caps">Help Center</span>
          </a>
          <a className="flex items-center gap-4 px-4 py-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-transform duration-200" href="#">
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="font-label-caps text-label-caps">Log Out</span>
          </a>
        </div>
      </aside>

      {/* Main Content Layout */}
      <div className="xl:ml-64 p-container-margin pt-8 max-w-[1440px] mx-auto min-h-screen">
        {children}
      </div>

      {/* Mobile Bottom Navigation (Visible only on mobile) */}
      <nav className="xl:hidden fixed bottom-0 left-0 w-full bg-surface-container-lowest/90 backdrop-blur-xl border-t border-white/10 grid grid-cols-4 h-16 z-50">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex flex-col items-center justify-center gap-1 ${
              isActive(item.path) ? 'text-secondary-container' : 'text-on-surface-variant'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive(item.path) ? 'fill-icon' : ''}`}>{item.icon}</span>
            <span className="text-[9px] font-label-caps">{item.name.split(' ')[0].toUpperCase()}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
