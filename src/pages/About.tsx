import { motion } from 'motion/react';
import { CheckCircle2, Globe, Users, Award } from 'lucide-react';
import { useSettings } from '../hooks/useSettings';

export default function About() {
  const { settings } = useSettings();

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="text-accent font-bold text-xs uppercase tracking-[0.3em]">Наша история</div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9]">
              МЫ ДЕЛАЕМ <br />
              КИТАЙ <span className="text-black/20">БЛИЖЕ.</span>
            </h1>
            <p className="text-xl text-black/60 font-light leading-relaxed max-w-xl">
              {settings.aboutText}
            </p>
          </div>
          <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1000" 
              alt="Office" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Mission */}
        <section className="bg-neutral rounded-[60px] p-12 md:p-24 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold tracking-tighter uppercase">Наша миссия</h2>
            <p className="text-black/60 leading-relaxed">
              Расширять возможности местного бизнеса, предоставляя прозрачный, надежный и эффективный доступ к крупнейшему производственному хабу мира. Мы не просто доставляем коробки; мы строим партнерские отношения.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {[
              { icon: <Globe />, label: 'Глобальный охват' },
              { icon: <Users />, label: 'Клиент прежде всего' },
              { icon: <Award />, label: 'Качество' },
              { icon: <CheckCircle2 />, label: 'Прозрачность' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl space-y-4 shadow-sm">
                <div className="text-accent">{item.icon}</div>
                <div className="font-bold text-sm uppercase tracking-widest">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Team/Values */}
        <section className="space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Почему нам доверяют</h2>
            <p className="text-black/40 max-w-xl mx-auto">Годы опыта и физическое присутствие как в Китае, так и в Казахстане.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'Команда на месте', 
                desc: 'Наши сотрудники в Гуанчжоу проверяют каждый товар перед тем, как он покинет склад.' 
              },
              { 
                title: 'Юридическая чистота', 
                desc: 'Мы берем на себя все таможенное оформление и юридические требования.' 
              },
              { 
                title: 'Отслеживание в реальном времени', 
                desc: 'Знайте точно, где находится ваш груз на каждом этапе пути.' 
              },
            ].map((value, i) => (
              <div key={i} className="space-y-4 border-l-2 border-accent pl-8 py-4">
                <h4 className="text-xl font-bold">{value.title}</h4>
                <p className="text-black/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
