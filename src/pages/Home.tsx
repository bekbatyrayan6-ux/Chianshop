import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import LeadMagnet from '../components/LeadMagnet';
import Reviews from '../components/Reviews';
import { useSettings } from '../hooks/useSettings';

export default function Home() {
  const { settings } = useSettings();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
            alt="Logistics" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 uppercase">
              {settings.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={word === 'КАЗАХСТАН' ? 'text-accent' : ''}>
                  {word}{' '}
                  {i === 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="text-xl md:text-2xl text-black/60 max-w-2xl mx-auto font-light leading-relaxed">
              {settings.heroSubtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/services" 
              className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-accent transition-all flex items-center group"
            >
              Наши услуги
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link 
              to="/catalog" 
              className="bg-neutral text-black px-10 py-4 rounded-full font-bold hover:bg-black hover:text-white transition-all"
            >
              Смотреть каталог
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: 'Лет опыта', value: '8+' },
            { label: 'Успешных доставок', value: '15k+' },
            { label: 'Активных клиентов', value: '2.5k' },
            { label: 'Партнеров в Китае', value: '500+' },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold tracking-tighter text-accent">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Почему выбирают нас</h2>
            <p className="text-black/40 max-w-xl mx-auto">Мы предоставляем комплексную экосистему для импорта товаров без лишних хлопот.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { 
                icon: <ShieldCheck size={40} />, 
                title: 'Полная гарантия', 
                desc: 'Мы страхуем каждый груз и гарантируем качество поставляемой продукции.' 
              },
              { 
                icon: <Truck size={40} />, 
                title: 'Быстрая логистика', 
                desc: 'Прямые маршруты из Гуанчжоу и Иу в Алматы и Астану.' 
              },
              { 
                icon: <Zap size={40} />, 
                title: 'Экспертный поиск', 
                desc: 'Наша команда в Китае посещает заводы, чтобы вы получили лучшие цены.' 
              },
            ].map((benefit, i) => (
              <div key={i} className="space-y-6 group">
                <div className="text-accent group-hover:scale-110 transition-transform duration-500">{benefit.icon}</div>
                <h3 className="text-2xl font-bold tracking-tight uppercase">{benefit.title}</h3>
                <p className="text-black/60 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-32 px-6 bg-neutral">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Как это работает</h2>
              <p className="text-black/40 max-w-md">Простой процесс из 4 шагов, чтобы доставить ваш товар из Китая до двери.</p>
            </div>
            <div className="text-8xl font-bold text-black/5 hidden md:block select-none uppercase">Процесс</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Консультация', desc: 'Обсуждаем ваши требования и характеристики товара.' },
              { step: '02', title: 'Поиск', desc: 'Находим лучших производителей и ведем переговоры о цене.' },
              { step: '03', title: 'Контроль качества', desc: 'Инспекция товаров на нашем складе в Китае.' },
              { step: '04', title: 'Доставка', desc: 'Таможенное оформление и доставка в ваш город.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl space-y-6 hover:shadow-2xl transition-all duration-500 group">
                <div className="text-accent font-bold text-xl">{item.step}</div>
                <h4 className="text-xl font-bold uppercase">{item.title}</h4>
                <p className="text-sm text-black/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1494412574743-01947f155f31?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Company Video"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-black border-b-[12px] border-b-transparent ml-2"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <Reviews />

      {/* Lead Magnet */}
      <LeadMagnet />
    </div>
  );
}
