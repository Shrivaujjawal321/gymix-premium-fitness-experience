
import React from 'react';
import { AppView } from '../types';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { label: 'Home', view: AppView.Home },
    { label: 'About', view: AppView.About },
    { label: 'Services', view: AppView.Classes }, // Using Classes for Service listing
    { label: 'Pricing', view: AppView.Pricing },
    { label: 'AI Health', view: AppView.AiHub },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate(AppView.Home)}
        >
          <img 
            src="https://framerusercontent.com/images/32H3RhX6Z4I7BadkP74sgOIcDJA.svg" 
            alt="Gymix Logo" 
            className="h-8"
          />
        </div>

        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onNavigate(item.view)}
              className={`text-sm font-semibold uppercase tracking-widest transition-colors hover:text-[#F97316] ${
                currentView === item.view ? 'text-[#F97316]' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="relative group">
            <button className="text-sm font-semibold uppercase tracking-widest text-white flex items-center gap-1 group-hover:text-[#F97316]">
              All Pages <ChevronDown size={14} />
            </button>
            <div className="absolute top-full right-0 mt-2 w-48 bg-[#1A1A1A] border border-white/10 rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-2xl">
              <button onClick={() => onNavigate(AppView.Blog)} className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F97316] text-white transition-colors">Blog</button>
              <button onClick={() => onNavigate(AppView.Contact)} className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F97316] text-white transition-colors">Contact</button>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onNavigate(AppView.Contact)}
          className="bg-[#F97316] text-black px-8 py-3 rounded-lg font-bold text-sm uppercase flex items-center gap-2 hover:bg-[#fb923c] transition-all transform hover:scale-105"
        >
          Join Now <ArrowRight size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
