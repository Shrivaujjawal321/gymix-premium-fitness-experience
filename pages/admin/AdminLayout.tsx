import React, { useState } from 'react';
import AdminSidebar, { AdminView } from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';
import AdminDashboard from './AdminDashboard';
import MembersPage from './MembersPage';
import PlansPage from './PlansPage';
import PaymentsPage from './PaymentsPage';
import StaffPage from './StaffPage';
import TrainersPage from './TrainersPage';
import { useAuth } from '../../contexts/AuthContext';

interface AdminLayoutProps {
  onLogout: () => void;
}

const viewTitles: Record<AdminView, string> = {
  DASHBOARD: 'Dashboard',
  MEMBERS: 'Members',
  PLANS: 'Membership Plans',
  PAYMENTS: 'Payments',
  INVOICES: 'Invoices',
  STAFF: 'Staff',
  TRAINERS: 'Trainers',
  SETTINGS: 'Settings',
};

const AdminLayout: React.FC<AdminLayoutProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState<AdminView>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <AdminDashboard onNavigateToMembers={() => setCurrentView('MEMBERS')} />;
      case 'MEMBERS':
        return <MembersPage />;
      case 'PLANS':
        return <PlansPage />;
      case 'PAYMENTS':
        return <PaymentsPage />;
      case 'INVOICES':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-black uppercase mb-2">Invoices</h2>
            <p className="text-gray-500">Invoice management page coming soon...</p>
          </div>
        );
      case 'STAFF':
        return <StaffPage />;
      case 'TRAINERS':
        return <TrainersPage />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      {/* Sidebar */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity ${
          isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />
      <div
        className={`fixed left-0 top-0 h-screen z-40 transition-transform lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <AdminSidebar
          currentView={currentView}
          onNavigate={(view) => {
            setCurrentView(view);
            setIsSidebarOpen(false);
          }}
          onLogout={handleLogout}
        />
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        <AdminNavbar
          title={viewTitles[currentView]}
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
        <main className="p-6">{renderContent()}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
