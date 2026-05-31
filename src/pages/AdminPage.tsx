import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Star, Sun, Heart, Users, Save, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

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
  order_index: number;
}

interface Horoscope {
  id: string;
  zodiac_sign_id: string;
  date: string;
  content: string;
  category: string;
}

interface Profile {
  id: string;
  email: string;
  display_name: string;
  is_admin: boolean;
  created_at: string;
}

type Tab = 'signs' | 'horoscopes' | 'compatibility' | 'users';

export function AdminPage() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('signs');
  const [signs, setSigns] = useState<ZodiacSign[]>([]);
  const [horoscopes, setHoroscopes] = useState<Horoscope[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [editingSign, setEditingSign] = useState<ZodiacSign | null>(null);
  const [newHoroscope, setNewHoroscope] = useState({ zodiac_sign_id: '', content: '', category: 'general' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (profile && !profile.is_admin) {
      navigate('/');
    }
  }, [profile, navigate]);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    if (activeTab === 'signs') {
      const { data } = await supabase.from('zodiac_signs').select('*').order('order_index');
      if (data) setSigns(data);
    } else if (activeTab === 'horoscopes') {
      const { data } = await supabase.from('horoscopes').select('*').order('date', { ascending: false }).limit(50);
      if (data) setHoroscopes(data);
      const { data: s } = await supabase.from('zodiac_signs').select('id, name, symbol').order('order_index');
      if (s) setSigns(s as unknown as ZodiacSign[]);
    } else if (activeTab === 'users') {
      const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
      if (data) setUsers(data);
    }
  };

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const saveSign = async () => {
    if (!editingSign) return;
    setSaving(true);
    const { error } = await supabase
      .from('zodiac_signs')
      .update({
        name: editingSign.name,
        element: editingSign.element,
        planet: editingSign.planet,
        date_start: editingSign.date_start,
        date_end: editingSign.date_end,
        character: editingSign.character,
        strengths: editingSign.strengths,
        weaknesses: editingSign.weaknesses,
      })
      .eq('id', editingSign.id);
    setSaving(false);
    if (!error) {
      showMessage('Знак сохранён');
      setEditingSign(null);
      loadData();
    }
  };

  const addHoroscope = async () => {
    if (!newHoroscope.zodiac_sign_id || !newHoroscope.content) return;
    setSaving(true);
    const today = new Date().toISOString().split('T')[0];
    const { error } = await supabase
      .from('horoscopes')
      .insert({ ...newHoroscope, date: today });
    setSaving(false);
    if (!error) {
      showMessage('Гороскоп добавлен');
      setNewHoroscope({ zodiac_sign_id: '', content: '', category: 'general' });
      loadData();
    }
  };

  const deleteHoroscope = async (id: string) => {
    await supabase.from('horoscopes').delete().eq('id', id);
    loadData();
    showMessage('Гороскоп удалён');
  };

  if (!profile?.is_admin) return null;

  const tabs = [
    { key: 'signs' as Tab, label: 'Знаки', icon: Star },
    { key: 'horoscopes' as Tab, label: 'Гороскопы', icon: Sun },
    { key: 'compatibility' as Tab, label: 'Совместимость', icon: Heart },
    { key: 'users' as Tab, label: 'Пользователи', icon: Users },
  ];

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-8 h-8 text-gold-400" />
          <h1 className="font-display text-3xl font-bold text-white">Панель администратора</h1>
        </div>

        {message && (
          <div className="mb-6 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm animate-fade-in-down">
            {message}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-mystic-900/60 border border-gold-400/30 text-gold-400'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Signs Tab */}
        {activeTab === 'signs' && (
          <div className="space-y-4">
            {editingSign ? (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">Редактирование: {editingSign.symbol} {editingSign.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Название</label>
                    <input value={editingSign.name} onChange={e => setEditingSign({ ...editingSign, name: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Стихия</label>
                    <input value={editingSign.element} onChange={e => setEditingSign({ ...editingSign, element: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Планета</label>
                    <input value={editingSign.planet} onChange={e => setEditingSign({ ...editingSign, planet: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Начало периода</label>
                    <input value={editingSign.date_start} onChange={e => setEditingSign({ ...editingSign, date_start: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Конец периода</label>
                    <input value={editingSign.date_end} onChange={e => setEditingSign({ ...editingSign, date_end: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Характер</label>
                  <textarea value={editingSign.character} onChange={e => setEditingSign({ ...editingSign, character: e.target.value })} rows={3} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none resize-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Сильные стороны (через запятую)</label>
                  <textarea value={editingSign.strengths} onChange={e => setEditingSign({ ...editingSign, strengths: e.target.value })} rows={2} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none resize-none" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Слабые стороны (через запятую)</label>
                  <textarea value={editingSign.weaknesses} onChange={e => setEditingSign({ ...editingSign, weaknesses: e.target.value })} rows={2} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none resize-none" />
                </div>
                <div className="flex gap-3">
                  <button onClick={saveSign} disabled={saving} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-mystic-600 to-mystic-700 text-white rounded-xl hover:from-mystic-500 hover:to-mystic-600 transition-all disabled:opacity-50">
                    <Save className="w-4 h-4" />
                    {saving ? 'Сохранение...' : 'Сохранить'}
                  </button>
                  <button onClick={() => setEditingSign(null)} className="px-5 py-2.5 bg-white/5 border border-white/10 text-gray-300 rounded-xl hover:bg-white/10 transition-all">
                    Отмена
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid gap-3">
                {signs.map(sign => (
                  <div key={sign.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:border-mystic-500/30 transition-all">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{sign.symbol}</span>
                      <div>
                        <p className="text-white font-medium">{sign.name}</p>
                        <p className="text-gray-500 text-xs">{sign.element} | {sign.planet}</p>
                      </div>
                    </div>
                    <button onClick={() => setEditingSign(sign)} className="px-4 py-2 text-sm text-mystic-400 hover:text-white bg-mystic-900/30 rounded-lg transition-colors">
                      Редактировать
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Horoscopes Tab */}
        {activeTab === 'horoscopes' && (
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-gold-400" />
                Добавить гороскоп
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Знак зодиака</label>
                    <select value={newHoroscope.zodiac_sign_id} onChange={e => setNewHoroscope({ ...newHoroscope, zodiac_sign_id: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none appearance-none">
                      <option value="">Выберите знак</option>
                      {signs.map(s => (
                        <option key={s.id} value={s.id}>{s.symbol} {s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Категория</label>
                    <select value={newHoroscope.category} onChange={e => setNewHoroscope({ ...newHoroscope, category: e.target.value })} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none appearance-none">
                      <option value="general">Общий</option>
                      <option value="love">Любовь</option>
                      <option value="career">Карьера</option>
                      <option value="health">Здоровье</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Текст гороскопа</label>
                  <textarea value={newHoroscope.content} onChange={e => setNewHoroscope({ ...newHoroscope, content: e.target.value })} rows={4} className="w-full p-3 bg-night-900/80 border border-white/10 rounded-xl text-white focus:border-mystic-500 focus:outline-none resize-none" placeholder="Введите текст гороскопа..." />
                </div>
                <button onClick={addHoroscope} disabled={saving || !newHoroscope.zodiac_sign_id || !newHoroscope.content} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-mystic-600 to-mystic-700 text-white rounded-xl hover:from-mystic-500 hover:to-mystic-600 transition-all disabled:opacity-50">
                  <Plus className="w-4 h-4" />
                  Добавить
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-white">Последние гороскопы</h3>
              {horoscopes.map(h => (
                <div key={h.id} className="flex items-start justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{h.date}</span>
                      <span className="text-xs px-2 py-0.5 bg-mystic-900/50 text-mystic-400 rounded">{h.category}</span>
                    </div>
                    <p className="text-gray-300 text-sm truncate">{h.content}</p>
                  </div>
                  <button onClick={() => deleteHoroscope(h.id)} className="ml-3 p-2 text-gray-500 hover:text-red-400 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compatibility Tab */}
        {activeTab === 'compatibility' && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400">
              Данные совместимости загружены автоматически. Вы можете управлять ими через базу данных.
              Совместимость основана на астрологических принципах взаимодействия стихий и планет.
            </p>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-3">
            {users.map(u => (
              <div key={u.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl">
                <div>
                  <p className="text-white font-medium">{u.display_name}</p>
                  <p className="text-gray-500 text-sm">{u.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  {u.is_admin && (
                    <span className="px-2 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs rounded-lg">Админ</span>
                  )}
                  <span className="text-xs text-gray-500">{new Date(u.created_at).toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
