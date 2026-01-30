import React from 'react';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Receipt,
  UserCog,
  Dumbbell,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  Bell,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export type AdminView =
  | 'DASHBOARD'
  | 'MEMBERS'
  | 'PLANS'
  | 'PAYMENTS'
  | 'INVOICES'
  | 'STAFF'
  | 'TRAINERS'
  | 'SETTINGS';

interface AdminSidebarProps {
  currentView: AdminView;
  onNavigate: (view: AdminView) => void;
  onLogout: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentView,
  onNavigate,
  onLogout,
}) => {
  const { user, isAdmin, isManager } = useAuth();

  const menuItems = [
    { id: 'DASHBOARD' as AdminView, label: 'Dashboard', icon: LayoutDashboard, roles: ['ALL'] },
    { id: 'MEMBERS' as AdminView, label: 'Members', icon: Users, roles: ['ALL'] },
    { id: 'PLANS' as AdminView, label: 'Membership Plans', icon: CreditCard, roles: ['ALL'] },
    { id: 'PAYMENTS' as AdminView, label: 'Payments', icon: Receipt, roles: ['ALL'] },
    { id: 'INVOICES' as AdminView, label: 'Invoices', icon: FileText, roles: ['ALL'] },
    { id: 'STAFF' as AdminView, label: 'Staff', icon: UserCog, roles: ['ADMIN', 'MANAGER'] },
    { id: 'TRAINERS' as AdminView, label: 'Trainers', icon: Dumbbell, roles: ['ALL'] },
  ];

  const filteredMenuItems = menuItems.filter(
    (item) =>
      item.roles.includes('ALL') ||
      (isAdmin && item.roles.includes('ADMIN')) ||
      (isManager && item.roles.includes('MANAGER'))
  );

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0D0D0D] border-r border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <img
            src="https://framerusercontent.com/images/32H3RhX6Z4I7BadkP74sgOIcDJA.svg"
            alt="Gymix Logo"
            className="h-8"
          />
          <div>
            <span className="text-[#F97316] text-[10px] font-black uppercase tracking-widest">
              Admin Panel
            </span>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3 p-3 bg-[#1A1A1A] rounded-xl">
          <div className="w-10 h-10 rounded-full bg-[#F97316]/20 flex items-center justify-center text-[#F97316] font-black text-sm">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-bold truncate">{user?.name}</p>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
              {user?.role}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest px-3 mb-3">
          Navigation
        </p>
        <ul className="space-y-1">
          {filteredMenuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  currentView === item.id
                    ? 'bg-[#F97316] text-black'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon
                  size={20}
                  className={
                    currentView === item.id
                      ? 'text-black'
                      : 'text-gray-500 group-hover:text-[#F97316]'
                  }
                />
                <span className="text-sm font-bold uppercase tracking-wider flex-1 text-left">
                  {item.label}
                </span>
                {currentView === item.id && (
                  <ChevronRight size={16} className="text-black" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/5 space-y-2">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all group"
        >
          <LogOut size={20} className="text-gray-500 group-hover:text-red-500" />
          <span className="text-sm font-bold uppercase tracking-wider">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
