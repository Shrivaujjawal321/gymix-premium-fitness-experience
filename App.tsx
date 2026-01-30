
import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AiHubPage from './pages/AiHubPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import ClassesPage from './pages/ClassesPage';
import PricingPage from './pages/PricingPage';
import BlogPage from './pages/BlogPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import { AuthProvider, useAuth } from './contexts/AuthContext';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.Home);
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toUpperCase();
      if (Object.values(AppView).includes(hash as AppView)) {
        setCurrentView(hash as AppView);
      } else {
        setCurrentView(AppView.Home);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Handle admin routes
  const isAdminRoute = currentView === AppView.AdminLogin || currentView === AppView.Admin;

  // Show loading state during auth initialization
  if (isLoading && isAdminRoute) {
    return (
      <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#F97316]/20 border-t-[#F97316] rounded-full animate-spin" />
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  // Admin login page
  if (currentView === AppView.AdminLogin) {
    if (isAuthenticated) {
      window.location.hash = '#ADMIN';
      return null;
    }
    return (
      <AdminLoginPage
        onLoginSuccess={() => {
          window.location.hash = '#ADMIN';
        }}
      />
    );
  }

  // Admin panel
  if (currentView === AppView.Admin) {
    if (!isAuthenticated) {
      window.location.hash = '#ADMIN_LOGIN';
      return null;
    }
    return (
      <AdminLayout
        onLogout={() => {
          window.location.hash = '#ADMIN_LOGIN';
        }}
      />
    );
  }

  // Regular website content
  const renderContent = () => {
    switch (currentView) {
      case AppView.AiHub:
        return <AiHubPage />;
      case AppView.About:
        return <AboutPage />;
      case AppView.Contact:
        return <ContactPage />;
      case AppView.Classes:
        return <ClassesPage />;
      case AppView.Pricing:
        return <PricingPage />;
      case AppView.Blog:
        return <BlogPage />;
      default:
        return <HomePage onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer onNavigate={setCurrentView} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
