import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Flame, Droplets, Mountain, Wind } from 'lucide-react';

interface ZodiacSign {
  id: string;
  name: string;
  slug: string;
  symbol: string;
  element: string;
  planet: string;
  date_start: string;
  date_end: string;
  character: string;
}

export function ZodiacCatalog() {
  const [signs, setSigns] = useState<ZodiacSign[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    supabase
      .from('zodiac_signs')
      .select('*')
      .order('order_index')
      .then(({ data }) => { if (data) setSigns(data); });
  }, []);

  const filtered = filter === 'all' ? signs : signs.filter(s => s.element === filter);

  const elementIcon = (el: string) => {
    switch (el) {
      case 'Огонь': return <Flame className="w-4 h-4" />;
      case 'Вода': return <Droplets className="w-4 h-4" />;
      case 'Земля': return <Mountain className="w-4 h-4" />;
      case 'Воздух': return <Wind className="w-4 h-4" />;
      default: return null;
    }
  };

  const elementGradient = (el: string) => {
    switch (el) {
      case 'Огонь': return 'from-red-500/10 to-orange-500/10 border-red-500/20 hover:border-red-400/40';
      case 'Вода': return 'from-blue-500/10 to-cyan-500/10 border-blue-500/20 hover:border-blue-400/40';
      case 'Земля': return 'from-green-500/10 to-emerald-500/10 border-green-500/20 hover:border-green-400/40';
      case 'Воздух': return 'from-cyan-500/10 to-sky-500/10 border-sky-500/20 hover:border-sky-400/40';
      default: return 'from-mystic-500/10 to-mystic-700/10 border-mystic-500/20';
    }
  };

  const elementTextColor = (el: string) => {
    switch (el) {
      case 'Огонь': return 'text-red-400';
      case 'Вода': return 'text-blue-400';
      case 'Земля': return 'text-green-400';
      case 'Воздух': return 'text-cyan-400';
      default: return 'text-gray-400';
    }
  };

  const elements = [
    { key: 'all', label: 'Все', color: 'text-white' },
    { key: 'Огонь', label: 'Огонь', color: 'text-red-400' },
    { key: 'Вода', label: 'Вода', color: 'text-blue-400' },
    { key: 'Земля', label: 'Земля', color: 'text-green-400' },
    { key: 'Воздух', label: 'Воздух', color: 'text-cyan-400' },
  ];

  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-down">
            Знаки зодиака
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            Двенадцать знаков, четыре стихии, бесконечные возможности для познания себя
          </p>
        </div>

        {/* Element Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {elements.map(el => (
            <button
              key={el.key}
              onClick={() => setFilter(el.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === el.key
                  ? `${el.color} bg-white/10 border border-white/20`
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {el.label}
            </button>
          ))}
        </div>

        {/* Signs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((sign, i) => (
            <Link
              key={sign.id}
              to={`/zodiac/${sign.slug}`}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${elementGradient(sign.element)} border backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-mystic-900/20`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-start gap-4">
                <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{sign.symbol}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-xl font-semibold text-white mb-1">{sign.name}</h3>
                  <p className="text-gray-400 text-sm mb-2">{sign.date_start} — {sign.date_end}</p>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1 text-xs ${elementTextColor(sign.element)}`}>
                      {elementIcon(sign.element)} {sign.element}
                    </span>
                    <span className="text-xs text-gray-500">{sign.planet}</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-gray-300 line-clamp-2">{sign.character}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
