import { useState, useEffect } from 'react';
import { User, signInWithPopup, GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { collection, getDocs, query, limit, orderBy } from 'firebase/firestore';
import { db, auth } from '../../firebase';
import { Link } from 'react-router-dom';
import { Package, Users, TrendingUp, ArrowRight, LogIn, ShieldAlert, Smartphone, Globe } from 'lucide-react';

const ADMIN_EMAIL = 'bekbatyrayan6@gmail.com';

export default function AdminDashboard({ user }: { user: User | null }) {
  const [stats, setStats] = useState({ products: 0, leads: 0 });
  const [recentLeads, setRecentLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    if (!user || !isAdmin) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const productsSnap = await getDocs(collection(db, 'products'));
        const leadsSnap = await getDocs(collection(db, 'leads'));
        setStats({ products: productsSnap.size, leads: leadsSnap.size });

        const recentLeadsQuery = query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(5));
        const recentLeadsSnap = await getDocs(recentLeadsQuery);
        setRecentLeads(recentLeadsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error: any) {
        console.error('Error fetching admin data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, isAdmin]);

  const handleLoginPopup = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error('Login error:', error);
      setError('Не удалось войти через всплывающее окно. Попробуйте другой способ.');
    }
  };

  const handleLoginRedirect = () => {
    const provider = new GoogleAuthProvider();
    signInWithRedirect(auth, provider);
  };

  if (!user) {
    return (
      <div className="pt-40 pb-20 px-6 flex flex-col items-center justify-center min-h-screen bg-neutral">
        <div className="bg-white p-12 rounded-[40px] shadow-2xl text-center space-y-8 max-w-md w-full">
          <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto">
            <Package size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Доступ администратора</h2>
            <p className="text-black/40">Пожалуйста, войдите в авторизованный аккаунт для управления магазином.</p>
          </div>
          
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <button 
              onClick={handleLoginPopup}
              className="w-full bg-black text-white py-4 rounded-full font-bold flex items-center justify-center hover:bg-accent transition-all"
            >
              <LogIn className="mr-2" size={20} />
              Войти через Google
            </button>
            <button 
              onClick={handleLoginRedirect}
              className="w-full bg-neutral text-black py-4 rounded-full font-bold flex items-center justify-center hover:bg-black hover:text-white transition-all border border-black/5"
            >
              <Smartphone className="mr-2" size={20} />
              Вход для мобильных устройств
            </button>
          </div>
          <p className="text-[10px] text-black/30 uppercase tracking-widest font-bold">
            Используйте аккаунт: {ADMIN_EMAIL}
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-40 pb-20 px-6 flex flex-col items-center justify-center min-h-screen bg-neutral">
        <div className="bg-white p-12 rounded-[40px] shadow-2xl text-center space-y-8 max-w-md w-full">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Нет доступа</h2>
            <p className="text-black/40">Ваш аккаунт ({user.email}) не имеет прав администратора.</p>
          </div>
          <button 
            onClick={() => auth.signOut()}
            className="w-full bg-black text-white py-4 rounded-full font-bold flex items-center justify-center hover:bg-accent transition-all"
          >
            Выйти и сменить аккаунт
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-neutral">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-neutral">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter uppercase">Панель управления</h1>
            <p className="text-black/40">С возвращением, {user.displayName}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/admin/settings" className="bg-accent text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-black transition-colors flex items-center">
              <Globe size={16} className="mr-2" /> Управление сайтом
            </Link>
            <Link to="/admin/products" className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-accent transition-colors flex items-center">
              <Package size={16} className="mr-2" /> Товары
            </Link>
            <Link to="/admin/leads" className="bg-white text-black px-6 py-3 rounded-full text-sm font-bold hover:bg-neutral transition-colors border border-black/5 flex items-center">
              <Users size={16} className="mr-2" /> Заявки
            </Link>
          </div>
        </div>

        {/* Quick Actions / Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link to="/admin/settings" className="group bg-white p-10 rounded-[40px] shadow-sm hover:bg-accent hover:text-white transition-all duration-500">
            <div className="flex flex-col h-full justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-accent transition-colors">
                  <Globe size={24} />
                </div>
                <h3 className="text-xl font-bold tracking-tight uppercase">Контент сайта</h3>
                <p className="text-sm text-black/40 group-hover:text-white/60">Редактирование текстов, контактов и заголовков.</p>
              </div>
              <div className="pt-6 flex items-center font-bold text-xs uppercase tracking-widest">
                Перейти <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          {[
            { label: 'Всего товаров', value: stats.products, icon: <Package />, color: 'bg-blue-500', link: '/admin/products' },
            { label: 'Всего заявок', value: stats.leads, icon: <Users />, color: 'bg-accent', link: '/admin/leads' },
            { label: 'Конверсия', value: '4.2%', icon: <TrendingUp />, color: 'bg-green-500', link: '#' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-8">
                <div className={`p-4 rounded-2xl text-white ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold tracking-tighter">{stat.value}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] uppercase tracking-widest font-bold text-black/40">{stat.label}</div>
                {stat.link !== '#' && (
                  <Link to={stat.link} className="text-xs font-bold text-accent hover:underline flex items-center">
                    Управлять <ArrowRight size={12} className="ml-1" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Leads */}
        <div className="bg-white rounded-[40px] shadow-sm overflow-hidden">
          <div className="p-10 border-b border-black/5 flex justify-between items-center">
            <h3 className="text-xl font-bold tracking-tight">Последние заявки</h3>
            <Link to="/admin/leads" className="text-accent text-sm font-bold flex items-center hover:underline">
              Смотреть все <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-neutral/50 text-[10px] uppercase tracking-widest font-bold text-black/40">
                  <th className="px-10 py-4">Имя</th>
                  <th className="px-10 py-4">Телефон</th>
                  <th className="px-10 py-4">Тип</th>
                  <th className="px-10 py-4">Статус</th>
                  <th className="px-10 py-4">Дата</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-neutral/30 transition-colors">
                    <td className="px-10 py-6 font-medium">{lead.name}</td>
                    <td className="px-10 py-6 text-black/60">{lead.phone}</td>
                    <td className="px-10 py-6">
                      <span className="bg-neutral px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {lead.type === 'calculation' ? 'Расчет' : 'Контакт'}
                      </span>
                    </td>
                    <td className="px-10 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        lead.status === 'new' ? 'bg-accent/10 text-accent' : 'bg-green-100 text-green-600'
                      }`}>
                        {lead.status === 'new' ? 'Новая' : 'Обработана'}
                      </span>
                    </td>
                    <td className="px-10 py-6 text-black/40 text-xs">
                      {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleDateString() : 'Только что'}
                    </td>
                  </tr>
                ))}
                {recentLeads.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-10 py-20 text-center text-black/40">
                      Заявок пока нет.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
