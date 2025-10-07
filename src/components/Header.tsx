import { Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type HeaderProps = {
  onNavigate: (page: string) => void;
  currentPage: string;
};

export const Header = ({ onNavigate, currentPage }: HeaderProps) => {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      onNavigate('home');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-2xl font-bold text-slate-900 hover:text-emerald-600 transition-colors"
          >
            <Sparkles className="text-emerald-500" size={32} />
            DW Clean
          </button>

          <nav className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`font-medium transition-colors ${
                currentPage === 'home' ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => onNavigate('services')}
              className={`font-medium transition-colors ${
                currentPage === 'services' ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Serviços
            </button>
            {user ? (
              <>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`font-medium transition-colors ${
                    currentPage === 'dashboard' ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-slate-700"
                >
                  <LogOut size={18} />
                  Sair
                </button>
              </>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition-all shadow-sm hover:shadow-md"
              >
                Entrar
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
