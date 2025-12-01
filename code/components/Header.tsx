
import React from 'react';
import { View } from '../types.ts';

interface HeaderProps {
  currentView: View;
  navigateTo: (view: View) => void;
}

const NavLink: React.FC<{
  view: View;
  currentView: View;
  navigateTo: (view: View) => void;
  children: React.ReactNode;
}> = ({ view, currentView, navigateTo, children }) => (
  <button
    onClick={() => navigateTo(view)}
    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      currentView === view
        ? 'bg-accent-gold text-primary-dark'
        : 'text-light-gray hover:bg-dark-blue-light hover:text-white'
    }`}
    aria-current={currentView === view ? 'page' : undefined}
  >
    {children}
  </button>
);

export default function Header({ currentView, navigateTo }: HeaderProps) {
  return (
    <header className="bg-primary-dark/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => navigateTo('home')} className="flex-shrink-0 text-white font-black text-xl tracking-wider">
              SAMARAHAN <span className="text-accent-gold">RIDES</span>
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink view="home" currentView={currentView} navigateTo={navigateTo}>Home</NavLink>
              <NavLink view="booking" currentView={currentView} navigateTo={navigateTo}>Book a Ride</NavLink>
              <NavLink view="admin" currentView={currentView} navigateTo={navigateTo}>Admin</NavLink>
            </div>
          </div>
          <div className="md:hidden">
             {/* Mobile menu button can be added here if more links are needed */}
          </div>
        </div>
      </nav>
    </header>
  );
}
