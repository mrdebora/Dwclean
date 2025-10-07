import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { BookingPage } from './pages/BookingPage';
import { DashboardPage } from './pages/DashboardPage';
import { AuthPage } from './pages/AuthPage';
import { Service } from './lib/supabase';

type Page = 'home' | 'services' | 'booking' | 'dashboard' | 'login';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<Service | undefined>();

  const handleNavigate = (page: Page, service?: Service) => {
    setCurrentPage(page);
    if (service) {
      setSelectedService(service);
    } else {
      setSelectedService(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingNavigate = (service?: Service) => {
    if (!user) {
      setSelectedService(service);
      setCurrentPage('login');
    } else {
      setSelectedService(service);
      setCurrentPage('booking');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-emerald-500 mb-4"></div>
          <p className="text-xl text-slate-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {currentPage !== 'login' && (
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
      )}

      {currentPage === 'home' && (
        <HomePage onNavigateToBooking={handleBookingNavigate} />
      )}

      {currentPage === 'services' && (
        <HomePage onNavigateToBooking={handleBookingNavigate} />
      )}

      {currentPage === 'booking' && user && (
        <BookingPage
          selectedService={selectedService}
          onSuccess={() => handleNavigate('dashboard')}
        />
      )}

      {currentPage === 'dashboard' && user && (
        <DashboardPage onNavigateToBooking={() => handleNavigate('booking')} />
      )}

      {currentPage === 'login' && (
        <AuthPage onSuccess={() => {
          if (selectedService) {
            handleNavigate('booking', selectedService);
          } else {
            handleNavigate('home');
          }
        }} />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
