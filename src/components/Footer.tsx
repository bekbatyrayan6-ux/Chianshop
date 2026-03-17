import { Link } from 'react-router-dom';
import { useSettings } from '../hooks/useSettings';
import { auth } from '../firebase';
import ShareButton from './ShareButton';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-bold tracking-tighter">
            CHINASHOP<span className="text-accent">.</span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            {settings.footerDesc}
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Компания</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/" className="hover:text-white transition-colors">Главная</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">О нас</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Контакты</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Услуги</Link></li>
            {auth.currentUser?.email === 'bekbatyrayan6@gmail.com' && (
              <li className="pt-4 border-t border-white/10">
                <Link to="/admin/settings" className="text-accent font-bold hover:text-white transition-colors">Управление сайтом</Link>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Поддержка</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/catalog" className="hover:text-white transition-colors">Каталог</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Поддержка в WhatsApp</Link></li>
            <li><Link to="/admin" className="hover:text-white transition-colors">Доступ администратора</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Рассылка</h4>
          <p className="text-sm text-white/60 mb-4">Получайте последние новости о поступлениях и тарифах на доставку.</p>
          <div className="space-y-4">
            <form className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Email адрес" 
                className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm flex-grow focus:outline-none focus:border-accent transition-colors"
              />
              <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded-full hover:bg-accent hover:text-white transition-all">
                ПОДПИСАТЬСЯ
              </button>
            </form>
            <div className="pt-2">
              <ShareButton variant="outline" className="w-full border-white/10 text-white hover:bg-white/5" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-white/40">
        <p>© 2026 CHINASHOP. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        <div className="flex space-x-8">
          <Link to="#" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
          <Link to="#" className="hover:text-white transition-colors">Условия использования</Link>
        </div>
      </div>
    </footer>
  );
}
