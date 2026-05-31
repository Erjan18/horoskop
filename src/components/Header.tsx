import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Star, User, LogOut, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/zodiac', label: 'Знаки зодиака' },
    { path: '/compatibility', label: 'Совместимость' },
    { path: '/horoscope', label: 'Гороскоп' },
    { path: '/about', label: 'О сайте' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-night-950/80 backdrop-blur-lg border-b border-mystic-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <Star className="w-7 h-7 text-gold-400 group-hover:rotate-[72deg] transition-transform duration-500" fill="currentColor" />
            <span className="font-display text-xl lg:text-2xl font-bold text-white">
              Звёздный <span className="text-gold-400">Путь</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'text-gold-400 bg-mystic-900/50'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                {profile?.is_admin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-2 text-sm text-gold-400 hover:text-gold-300 transition-colors"
                  >
                    <Shield className="w-4 h-4" />
                    Админ
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  <User className="w-4 h-4" />
                  {profile?.display_name || 'Профиль'}
                </Link>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2 bg-gradient-to-r from-mystic-600 to-mystic-700 hover:from-mystic-500 hover:to-mystic-600 text-white text-sm font-medium rounded-lg transition-all duration-300 shadow-lg shadow-mystic-900/30"
              >
                Войти
              </Link>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-night-950/95 backdrop-blur-lg border-t border-mystic-800/30">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.path)
                    ? 'text-gold-400 bg-mystic-900/50'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-mystic-800/30 pt-3 mt-3">
              {user ? (
                <>
                  {profile?.is_admin && (
                    <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm text-gold-400">
                      Панель администратора
                    </Link>
                  )}
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm text-gray-300">
                    Профиль
                  </Link>
                  <button onClick={() => { signOut(); setIsOpen(false); }} className="block px-4 py-3 text-sm text-red-400">
                    Выйти
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-sm text-mystic-400">
                  Войти
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
