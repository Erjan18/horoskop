import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Star, Heart, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

interface FavoriteSign {
  id: string;
  zodiac_sign_id: string;
  zodiac_signs: { name: string; slug: string; symbol: string };
}

export function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteSign[]>([]);
  const [displayName, setDisplayName] = useState('');
  const [zodiacSign, setZodiacSign] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name);
      setZodiacSign(profile.zodiac_sign);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('favorites')
      .select('id, zodiac_sign_id, zodiac_signs(name, slug, symbol)')
      .eq('user_id', user.id)
      .then(({ data }) => { if (data) setFavorites(data as unknown as FavoriteSign[]); });
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    await supabase
      .from('profiles')
      .update({ display_name: displayName, zodiac_sign: zodiacSign })
      .eq('id', user.id);
    await refreshProfile();
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const removeFavorite = async (id: string) => {
    await supabase.from('favorites').delete().eq('id', id);
    setFavorites(prev => prev.filter(f => f.id !== id));
  };

  if (!user) return null;

  return (
    <div className="py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold text-white mb-4 animate-fade-in-down">
            Личный кабинет
          </h1>
        </div>

        {/* Profile Info */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8 animate-fade-in-up">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-mystic-900/50 border border-mystic-700/30 flex items-center justify-center">
              <User className="w-8 h-8 text-mystic-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">{profile?.display_name}</h2>
              <p className="text-gray-400 text-sm">{profile?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Отображаемое имя</label>
              <input
                type="text"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Ваш знак зодиака</label>
              <input
                type="text"
                value={zodiacSign}
                onChange={e => setZodiacSign(e.target.value)}
                placeholder="Например: Овен"
                className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-mystic-500 focus:outline-none transition-colors"
              />
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-mystic-600 to-mystic-700 hover:from-mystic-500 hover:to-mystic-600 text-white font-medium rounded-xl transition-all duration-300 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saved ? 'Сохранено!' : saving ? 'Сохранение...' : 'Сохранить'}
            </button>
          </div>
        </div>

        {/* Favorites */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <h2 className="font-display text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-gold-400" fill="currentColor" />
            Избранные знаки
          </h2>

          {favorites.length === 0 ? (
            <div className="text-center py-8">
              <Heart className="w-10 h-10 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">Вы ещё не добавили избранных знаков</p>
              <Link to="/zodiac" className="text-mystic-400 text-sm hover:text-mystic-300 mt-2 inline-block">
                Перейти к знакам зодиака
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {favorites.map(fav => (
                <div key={fav.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                  <Link to={`/zodiac/${fav.zodiac_signs.slug}`} className="flex items-center gap-3 hover:text-gold-400 transition-colors">
                    <span className="text-2xl">{fav.zodiac_signs.symbol}</span>
                    <span className="text-white">{fav.zodiac_signs.name}</span>
                  </Link>
                  <button
                    onClick={() => removeFavorite(fav.id)}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                  >
                    <Heart className="w-4 h-4" fill="currentColor" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
