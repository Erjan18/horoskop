import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Star, Sun, Moon, ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ZodiacSign {
  id: string;
  name: string;
  slug: string;
  symbol: string;
  element: string;
  date_start: string;
  date_end: string;
}

export function HomePage() {
  const [signs, setSigns] = useState<ZodiacSign[]>([]);

  useEffect(() => {
    supabase
      .from('zodiac_signs')
      .select('id, name, slug, symbol, element, date_start, date_end')
      .order('order_index')
      .then(({ data }) => { if (data) setSigns(data); });
  }, []);

  const elementColor = (el: string) => {
    switch (el) {
      case 'Огонь': return 'from-red-500/20 to-orange-500/20 border-red-500/30';
      case 'Вода': return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30';
      case 'Земля': return 'from-green-500/20 to-emerald-500/20 border-green-500/30';
      case 'Воздух': return 'from-cyan-500/20 to-sky-500/20 border-cyan-500/30';
      default: return 'from-mystic-500/20 to-mystic-700/20 border-mystic-500/30';
    }
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div className="w-[600px] h-[600px] rounded-full border border-gold-400/30 animate-spin-slow" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-mystic-400/30 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />
          <div className="absolute w-[200px] h-[200px] rounded-full border border-gold-400/20 animate-spin-slow" style={{ animationDuration: '15s' }} />
        </div>

        <div className="text-center max-w-4xl mx-auto relative z-10">
          <div className="animate-fade-in-down">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-mystic-900/50 border border-mystic-700/30 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-gray-300">Откройте тайны звёзд</span>
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            Звёздный{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 animate-gradient-shift" style={{ backgroundSize: '200% auto' }}>
              Путь
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            Ваш персональный проводник в мире астрологии. Узнайте совместимость знаков, читайте ежедневные гороскопы и раскройте тайны своего характера.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
            <Link
              to="/zodiac"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-mystic-600 to-mystic-700 hover:from-mystic-500 hover:to-mystic-600 text-white font-medium rounded-xl transition-all duration-300 shadow-xl shadow-mystic-900/50 hover:shadow-mystic-600/30 hover:-translate-y-0.5"
            >
              <Star className="w-5 h-5" />
              Знаки зодиака
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/compatibility"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-medium rounded-xl border border-white/10 hover:border-gold-400/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5 text-gold-400" />
              Совместимость
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Что вас ждёт
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Погрузитесь в мир астрологии с нашими уникальными инструментами
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Sun, title: 'Ежедневный гороскоп', desc: 'Узнайте, что звёзды приготовили для вас сегодня', link: '/horoscope', color: 'text-gold-400' },
              { icon: Heart, title: 'Совместимость', desc: 'Проверьте совместимость вашего знака с другими', link: '/compatibility', color: 'text-red-400' },
              { icon: Moon, title: '12 знаков зодиака', desc: 'Подробные описания характеров и особенностей', link: '/zodiac', color: 'text-mystic-400' },
            ].map((feature, i) => (
              <Link
                key={i}
                to={feature.link}
                className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-gold-400/30 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <feature.icon className={`w-10 h-10 ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-300`} />
                <h3 className="font-display text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Zodiac Wheel */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Знаки зодиака
            </h2>
            <p className="text-gray-400">Выберите свой знак и узнайте больше</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {signs.map((sign, i) => (
              <Link
                key={sign.id}
                to={`/zodiac/${sign.slug}`}
                className={`group relative p-5 rounded-2xl bg-gradient-to-br ${elementColor(sign.element)} border backdrop-blur-sm hover:-translate-y-2 transition-all duration-500`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="text-center">
                  <span className="text-4xl block mb-2 group-hover:scale-125 transition-transform duration-300">{sign.symbol}</span>
                  <h3 className="text-white font-medium text-sm">{sign.name}</h3>
                  <p className="text-gray-400 text-xs mt-1">{sign.date_start} — {sign.date_end}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
