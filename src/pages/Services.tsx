import { motion } from 'motion/react';
import { Search, ShoppingBag, ShieldCheck, Truck, Globe, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Search className="w-8 h-8" />,
    title: 'Поиск поставщиков',
    description: 'Найдем надежных производителей в Китае с лучшими ценами и проверенной репутацией. Проведем переговоры от вашего имени.',
    features: ['Проверка заводов', 'Сравнение цен', 'Образцы товаров']
  },
  {
    icon: <ShoppingBag className="w-8 h-8" />,
    title: 'Выкуп и оплата',
    description: 'Осуществим безопасный выкуп товара на 1688, Taobao, Alibaba и других площадках. Берем на себя все валютные операции.',
    features: ['Конвертация валют', 'Защита сделки', 'Быстрая оплата']
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Инспекция качества',
    description: 'Наши сотрудники в Китае проверят товар на соответствие характеристикам и отсутствие брака перед отправкой.',
    features: ['Фото/видео отчет', 'Проверка упаковки', 'Замеры и тесты']
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: 'Логистика и доставка',
    description: 'Организуем оптимальный маршрут доставки из Китая в любую точку Казахстана. Консолидация грузов на нашем складе.',
    features: ['Авто/Авиа/ЖД', 'Складское хранение', 'Страхование груза']
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Таможенное оформление',
    description: 'Полное сопровождение груза при прохождении границы. Подготовка всех необходимых документов и сертификатов.',
    features: ['Декларирование', 'Сертификация', 'Юридическая поддержка']
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: 'Бизнес-туры',
    description: 'Организация поездок на выставки (Кантонская выставка) и посещение заводов. Услуги профессиональных переводчиков.',
    features: ['Визовая поддержка', 'Сопровождение', 'Трансфер']
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="max-w-3xl mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="text-accent font-bold text-xs uppercase tracking-[0.3em]">Наши услуги</div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight">
              ПОЛНЫЙ ЦИКЛ РАБОТЫ <br /> С КИТАЕМ
            </h1>
            <p className="text-xl text-black/60 leading-relaxed">
              Мы предоставляем комплексные решения для вашего бизнеса: от поиска идеи и товара до его получения на вашем складе в Казахстане.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-neutral p-10 rounded-[40px] hover:bg-black hover:text-white transition-all duration-500 flex flex-col h-full"
            >
              <div className="text-accent mb-8 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight uppercase">{service.title}</h3>
              <p className="text-black/60 group-hover:text-white/60 mb-8 leading-relaxed flex-grow">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-accent group-hover:text-white" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 bg-accent rounded-[60px] p-12 md:p-20 text-white text-center space-y-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter max-w-3xl mx-auto leading-tight">
            ГОТОВЫ НАЧАТЬ СВОЙ БИЗНЕС С КИТАЕМ?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Оставьте заявку на бесплатную консультацию, и мы поможем вам рассчитать стоимость и сроки доставки вашего товара.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-6">
            <Link 
              to="/contact" 
              className="bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-black hover:text-white transition-all flex items-center group"
            >
              СВЯЗАТЬСЯ С НАМИ
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="https://wa.me/77000000000" 
              target="_blank" 
              rel="noreferrer"
              className="bg-black/20 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold hover:bg-white hover:text-black transition-all"
            >
              WHATSAPP КОНСУЛЬТАЦИЯ
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
