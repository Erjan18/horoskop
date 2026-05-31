import { Star, Moon, Heart, Sparkles } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-down">
            О сайте
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            Добро пожаловать в мир астрологии
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-gold-400" />
              <h2 className="font-display text-2xl font-semibold text-white">Наша миссия</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              «Звёздный Путь» создан для тех, кто стремится лучше понять себя и окружающих через призму астрологии.
              Мы верим, что звёзды могут быть прекрасным инструментом для самопознания и улучшения отношений с людьми.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-300">
              <Star className="w-8 h-8 text-gold-400 mx-auto mb-3" />
              <h3 className="font-display text-lg font-semibold text-white mb-2">12 знаков</h3>
              <p className="text-gray-400 text-sm">Подробные описания каждого знака зодиака с характеристиками</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-300">
              <Heart className="w-8 h-8 text-red-400 mx-auto mb-3" />
              <h3 className="font-display text-lg font-semibold text-white mb-2">Совместимость</h3>
              <p className="text-gray-400 text-sm">Узнайте, какие знаки идеально подходят друг другу</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform duration-300">
              <Moon className="w-8 h-8 text-mystic-400 mx-auto mb-3" />
              <h3 className="font-display text-lg font-semibold text-white mb-2">Гороскопы</h3>
              <p className="text-gray-400 text-sm">Ежедневные прогнозы для каждого знака зодиака</p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Moon className="w-6 h-6 text-mystic-400" />
              <h2 className="font-display text-2xl font-semibold text-white">Что такое астрология?</h2>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Астрология — это древняя система знаний, которая изучает влияние небесных тел на жизнь людей.
              Она основана на наблюдении за движением планет, Солнца и Луны относительно созвездий зодиака.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Каждый из двенадцати знаков зодиака обладает уникальным набором качеств, сильных и слабых сторон.
              Понимание своего знака может помочь лучше осознать свои таланты, мотивации и жизненные вызовы.
            </p>
          </div>

          <div className="bg-gradient-to-r from-mystic-900/50 to-night-900/50 border border-mystic-700/30 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-white mb-3">Четыре стихии</h2>
            <p className="text-gray-400 mb-6">Каждый знак принадлежит одной из четырёх стихий</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: 'Огонь', signs: 'Овен, Лев, Стрелец', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
                { name: 'Земля', signs: 'Телец, Дева, Козерог', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
                { name: 'Воздух', signs: 'Близнецы, Весы, Водолей', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
                { name: 'Вода', signs: 'Рак, Скорпион, Рыбы', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
              ].map(el => (
                <div key={el.name} className={`p-4 rounded-xl border ${el.bg}`}>
                  <h4 className={`font-medium ${el.color} mb-1`}>{el.name}</h4>
                  <p className="text-gray-400 text-xs">{el.signs}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
