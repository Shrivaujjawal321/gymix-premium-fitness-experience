import React from 'react';
import { Bell, Search, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminNavbarProps {
  title: string;
  onMenuToggle?: () => void;
  isSidebarOpen?: boolean;
}

const AdminNavbar: React.FC<AdminNavbarProps> = ({
  title,
  onMenuToggle,
  isSidebarOpen,
}) => {
  const { user } = useAuth();

  return (
    <header className="h-20 bg-[#0D0D0D] border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Page Title */}
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight">{title}</h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
            Gym Management System
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-[#1A1A1A] rounded-xl px-4 py-2.5 border border-white/5">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-white text-sm focus:outline-none w-40 placeholder-gray-500"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl bg-[#1A1A1A] border border-white/5 hover:border-[#F97316]/30 transition-all">
          <Bell size={20} className="text-gray-400" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F97316] rounded-full flex items-center justify-center text-[10px] font-black text-black">
            3
          </span>
        </button>

        {/* User */}
        <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right">
            <p className="text-white text-sm font-bold">{user?.name}</p>
            <p className="text-[#F97316] text-[10px] font-black uppercase tracking-widest">
              {user?.role}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F97316] to-[#fb923c] flex items-center justify-center text-black font-black text-sm shadow-lg">
            {user?.name?.charAt(0) || 'A'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
