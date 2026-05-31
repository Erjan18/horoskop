import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ZodiacSign {
  id: string;
  name: string;
  slug: string;
  symbol: string;
}

interface CompatibilityResult {
  score: number;
  description: string;
}

export function CompatibilityPage() {
  const [signs, setSigns] = useState<ZodiacSign[]>([]);
  const [sign1, setSign1] = useState('');
  const [sign2, setSign2] = useState('');
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    supabase
      .from('zodiac_signs')
      .select('id, name, slug, symbol')
      .order('order_index')
      .then(({ data }) => { if (data) setSigns(data); });
  }, []);

  const checkCompatibility = async () => {
    if (!sign1 || !sign2) return;
    setLoading(true);
    setShowResult(false);

    const { data } = await supabase
      .from('compatibility')
      .select('score, description')
      .or(`and(sign1_id.eq.${sign1},sign2_id.eq.${sign2}),and(sign1_id.eq.${sign2},sign2_id.eq.${sign1})`)
      .maybeSingle();

    await new Promise(r => setTimeout(r, 1500));

    if (data) {
      setResult(data);
    } else {
      const s1 = signs.find(s => s.id === sign1);
      const s2 = signs.find(s => s.id === sign2);
      if (sign1 === sign2) {
        setResult({ score: 75, description: `Два ${s1?.name || 'знака'} вместе — это зеркальное отражение. Вы понимаете друг друга как никто другой, но и конфликты могут быть острее.` });
      } else {
        setResult({ score: 65, description: `${s1?.name || ''} и ${s2?.name || ''} — интересное сочетание. Каждый привносит в отношения что-то уникальное.` });
      }
    }

    setLoading(false);
    setShowResult(true);
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-gold-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const scoreBarColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-400';
    if (score >= 60) return 'from-gold-500 to-gold-400';
    if (score >= 40) return 'from-orange-500 to-yellow-400';
    return 'from-red-500 to-red-400';
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-down">
            Совместимость знаков
          </h1>
          <p className="text-gray-400 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            Узнайте, насколько гармоничен ваш союз по звёздам
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 animate-scale-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Первый знак</label>
              <select
                value={sign1}
                onChange={e => { setSign1(e.target.value); setShowResult(false); }}
                className="w-full p-4 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none transition-colors appearance-none"
              >
                <option value="">Выберите знак</option>
                {signs.map(s => (
                  <option key={s.id} value={s.id}>{s.symbol} {s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Второй знак</label>
              <select
                value={sign2}
                onChange={e => { setSign2(e.target.value); setShowResult(false); }}
                className="w-full p-4 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none transition-colors appearance-none"
              >
                <option value="">Выберите знак</option>
                {signs.map(s => (
                  <option key={s.id} value={s.id}>{s.symbol} {s.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-center mb-8">
            <Heart className="w-8 h-8 text-mystic-400 mx-auto animate-pulse-glow" />
          </div>

          <button
            onClick={checkCompatibility}
            disabled={!sign1 || !sign2 || loading}
            className="w-full py-4 bg-gradient-to-r from-mystic-600 to-mystic-700 hover:from-mystic-500 hover:to-mystic-600 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-mystic-900/30 hover:shadow-mystic-600/20"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-5 h-5 animate-spin" />
                Читаем звёзды...
              </span>
            ) : (
              'Проверить совместимость'
            )}
          </button>

          {showResult && result && (
            <div className="mt-10 animate-fade-in-up">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <span className="text-4xl">{signs.find(s => s.id === sign1)?.symbol}</span>
                  <Heart className="w-6 h-6 text-gold-400" fill="currentColor" />
                  <span className="text-4xl">{signs.find(s => s.id === sign2)?.symbol}</span>
                </div>
                <div className={`font-display text-6xl font-bold ${scoreColor(result.score)}`}>
                  {result.score}%
                </div>
                <p className="text-gray-400 text-sm mt-1">совместимость</p>
              </div>

              <div className="w-full h-3 bg-night-900 rounded-full overflow-hidden mb-6">
                <div
                  className={`h-full bg-gradient-to-r ${scoreBarColor(result.score)} rounded-full transition-all duration-1000`}
                  style={{ width: `${result.score}%` }}
                />
              </div>

              <p className="text-gray-300 text-center leading-relaxed">{result.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
