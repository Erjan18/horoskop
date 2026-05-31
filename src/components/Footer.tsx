import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-mystic-800/30 bg-night-950/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Star className="w-6 h-6 text-gold-400" fill="currentColor" />
              <span className="font-display text-lg font-bold text-white">Звёздный Путь</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Ваш проводник в мире астрологии. Узнайте больше о себе и своих близких через знаки зодиака.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Разделы</h4>
            <ul className="space-y-2">
              <li><Link to="/zodiac" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">Знаки зодиака</Link></li>
              <li><Link to="/compatibility" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">Совместимость</Link></li>
              <li><Link to="/horoscope" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">Гороскоп</Link></li>
              <li><Link to="/about" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">О сайте</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Стихии</h4>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-sm text-red-400">Огонь</span>
              <span className="text-sm text-blue-400">Вода</span>
              <span className="text-sm text-green-400">Земля</span>
              <span className="text-sm text-cyan-400">Воздух</span>
            </div>
          </div>
        </div>
        <div className="border-t border-mystic-800/30 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; 2026 Звёздный Путь. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
