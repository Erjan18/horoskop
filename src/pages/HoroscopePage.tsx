import { useEffect, useState } from 'react';
import { Sun, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ZodiacSign {
  id: string;
  name: string;
  slug: string;
  symbol: string;
}

interface Horoscope {
  id: string;
  content: string;
  date: string;
  category: string;
  zodiac_sign_id: string;
}

export function HoroscopePage() {
  const [signs, setSigns] = useState<ZodiacSign[]>([]);
  const [selectedSign, setSelectedSign] = useState<string>('');
  const [horoscope, setHoroscope] = useState<Horoscope | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase
      .from('zodiac_signs')
      .select('id, name, slug, symbol')
      .order('order_index')
      .then(({ data }) => { if (data) setSigns(data); });
  }, []);

  useEffect(() => {
    if (!selectedSign) { setHoroscope(null); return; }
    setLoading(true);
    supabase
      .from('horoscopes')
      .select('*')
      .eq('zodiac_sign_id', selectedSign)
      .eq('category', 'general')
      .order('date', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        setHoroscope(data);
        setLoading(false);
      });
  }, [selectedSign]);

  const today = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-down">
            Ежедневный гороскоп
          </h1>
          <p className="text-gold-400 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            {today}
          </p>
        </div>

        {/* Sign Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-12">
          {signs.map(sign => (
            <button
              key={sign.id}
              onClick={() => setSelectedSign(sign.id)}
              className={`p-4 rounded-xl border text-center transition-all duration-300 hover:-translate-y-1 ${
                selectedSign === sign.id
                  ? 'bg-mystic-900/60 border-gold-400/50 shadow-lg shadow-mystic-900/30'
                  : 'bg-white/5 border-white/10 hover:border-mystic-500/30'
              }`}
            >
              <span className="text-2xl block mb-1">{sign.symbol}</span>
              <span className={`text-xs ${selectedSign === sign.id ? 'text-gold-400' : 'text-gray-400'}`}>
                {sign.name}
              </span>
            </button>
          ))}
        </div>

        {/* Horoscope Display */}
        {selectedSign && (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 animate-scale-in">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Sun className="w-10 h-10 text-gold-400 animate-spin-slow" />
              </div>
            ) : horoscope ? (
              <div className="text-center">
                <span className="text-6xl block mb-6 animate-float">
                  {signs.find(s => s.id === selectedSign)?.symbol}
                </span>
                <h2 className="font-display text-2xl font-bold text-white mb-2">
                  {signs.find(s => s.id === selectedSign)?.name}
                </h2>
                <div className="flex items-center justify-center gap-2 mb-8">
                  <Star className="w-4 h-4 text-gold-400" fill="currentColor" />
                  <span className="text-sm text-gray-400">Общий прогноз</span>
                  <Star className="w-4 h-4 text-gold-400" fill="currentColor" />
                </div>
                <p className="text-gray-200 text-lg leading-relaxed max-w-2xl mx-auto">
                  {horoscope.content}
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <Sun className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Гороскоп на сегодня ещё не опубликован</p>
              </div>
            )}
          </div>
        )}

        {!selectedSign && (
          <div className="text-center py-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl animate-fade-in-up">
            <Sun className="w-16 h-16 text-gold-400/30 mx-auto mb-4 animate-pulse-glow" />
            <p className="text-gray-400 text-lg">Выберите свой знак зодиака</p>
            <p className="text-gray-500 text-sm mt-1">чтобы узнать прогноз на сегодня</p>
          </div>
        )}
      </div>
    </div>
  );
}
