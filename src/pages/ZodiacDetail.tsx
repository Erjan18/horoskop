import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Flame, Droplets, Mountain, Wind, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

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
  strengths: string;
  weaknesses: string;
  compatible_signs: string[];
}

export function ZodiacDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const [sign, setSign] = useState<ZodiacSign | null>(null);
  const [compatibleSigns, setCompatibleSigns] = useState<{ name: string; slug: string; symbol: string }[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from('zodiac_signs')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setSign(data);
          if (data.compatible_signs?.length) {
            supabase
              .from('zodiac_signs')
              .select('name, slug, symbol')
              .in('slug', data.compatible_signs)
              .then(({ data: compat }) => { if (compat) setCompatibleSigns(compat); });
          }
        }
      });
  }, [slug]);

  useEffect(() => {
    if (!user || !sign) return;
    supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('zodiac_sign_id', sign.id)
      .maybeSingle()
      .then(({ data }) => setIsFavorite(!!data));
  }, [user, sign]);

  const toggleFavorite = async () => {
    if (!user || !sign) return;
    if (isFavorite) {
      await supabase.from('favorites').delete().eq('user_id', user.id).eq('zodiac_sign_id', sign.id);
      setIsFavorite(false);
    } else {
      await supabase.from('favorites').insert({ user_id: user.id, zodiac_sign_id: sign.id });
      setIsFavorite(true);
    }
  };

  const elementIcon = (el: string) => {
    switch (el) {
      case 'Огонь': return <Flame className="w-5 h-5 text-red-400" />;
      case 'Вода': return <Droplets className="w-5 h-5 text-blue-400" />;
      case 'Земля': return <Mountain className="w-5 h-5 text-green-400" />;
      case 'Воздух': return <Wind className="w-5 h-5 text-cyan-400" />;
      default: return null;
    }
  };

  if (!sign) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/zodiac" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Все знаки
        </Link>

        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 animate-fade-in-up">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-6">
              <span className="text-7xl sm:text-8xl animate-float">{sign.symbol}</span>
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">{sign.name}</h1>
                <p className="text-gold-400 mt-1">{sign.date_start} — {sign.date_end}</p>
              </div>
            </div>
            {user && (
              <button
                onClick={toggleFavorite}
                className={`p-3 rounded-xl border transition-all duration-300 ${
                  isFavorite
                    ? 'bg-red-500/20 border-red-500/30 text-red-400'
                    : 'border-white/10 text-gray-400 hover:text-red-400 hover:border-red-500/30'
                }`}
              >
                <Heart className="w-6 h-6" fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-1">
                {elementIcon(sign.element)}
                <span className="text-sm text-gray-400">Стихия</span>
              </div>
              <p className="text-white font-medium">{sign.element}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-5 h-5 text-gold-400" />
                <span className="text-sm text-gray-400">Планета</span>
              </div>
              <p className="text-white font-medium">{sign.planet}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-white mb-3">Характер</h2>
              <p className="text-gray-300 leading-relaxed">{sign.character}</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-white mb-3">Сильные стороны</h2>
              <div className="flex flex-wrap gap-2">
                {sign.strengths.split(',').map((s, i) => (
                  <span key={i} className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-full">
                    {s.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-white mb-3">Слабые стороны</h2>
              <div className="flex flex-wrap gap-2">
                {sign.weaknesses.split(',').map((s, i) => (
                  <span key={i} className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-full">
                    {s.trim()}
                  </span>
                ))}
              </div>
            </div>

            {compatibleSigns.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-semibold text-white mb-3">Совместимые знаки</h2>
                <div className="flex flex-wrap gap-3">
                  {compatibleSigns.map(cs => (
                    <Link
                      key={cs.slug}
                      to={`/zodiac/${cs.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-mystic-900/50 border border-mystic-700/30 rounded-xl hover:border-gold-400/30 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span className="text-xl">{cs.symbol}</span>
                      <span className="text-white text-sm">{cs.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
