import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Link } from 'react-router-dom';
import { Save, ArrowLeft, Globe, Phone, Mail, MessageCircle, Info, Layout } from 'lucide-react';
import { motion } from 'motion/react';

const ADMIN_EMAIL = 'bekbatyrayan6@gmail.com';

export default function AdminSettings({ user }: { user: User | null }) {
  const [settings, setSettings] = useState({
    heroTitle: 'ИЗ КИТАЯ В КАЗАХСТАН',
    heroSubtitle: 'Премиальный сорсинг и логистика. Мы соединяем китайских производителей с вашим бизнесом.',
    whatsapp: '+77000000000',
    telegram: '@chinashop_kz',
    email: 'info@chinashop.kz',
    phone: '+7 777 000 00 00',
    aboutText: 'Премиальные услуги по импорту из Китая в Казахстан. Мы берем на себя все — от поиска до финальной доставки.',
    footerDesc: 'Премиальные услуги по импорту из Китая в Казахстан. Мы берем на себя все — от поиска до финальной доставки.'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    if (!user || !isAdmin) return;

    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'site'));
        if (docSnap.exists()) {
          setSettings(prev => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, [user, isAdmin]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      await setDoc(doc(db, 'settings', 'site'), settings);
      setMessage({ type: 'success', text: 'Настройки успешно сохранены!' });
    } catch (error: any) {
      console.error('Error saving settings:', error);
      setMessage({ type: 'error', text: 'Ошибка при сохранении: ' + error.message });
    } finally {
      setSaving(false);
    }
  };

  if (!user || !isAdmin) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-2xl font-bold">Доступ запрещен</h2>
        <Link to="/" className="text-accent underline">Вернуться на главную</Link>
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
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Link to="/admin" className="flex items-center text-sm font-bold uppercase tracking-widest text-black/40 hover:text-black transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Назад в панель
          </Link>
          <h1 className="text-3xl font-bold tracking-tighter uppercase">Управление сайтом</h1>
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-3xl text-sm font-bold uppercase tracking-widest ${
              message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {message.text}
          </motion.div>
        )}

        <form onSubmit={handleSave} className="space-y-8">
          {/* Hero Section */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm space-y-8">
            <div className="flex items-center space-x-3 text-accent">
              <Layout size={24} />
              <h2 className="text-xl font-bold tracking-tight uppercase">Главный экран (Hero)</h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1">Заголовок</label>
                <input 
                  type="text" 
                  value={settings.heroTitle}
                  onChange={e => setSettings({ ...settings, heroTitle: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1">Подзаголовок</label>
                <textarea 
                  rows={3}
                  value={settings.heroSubtitle}
                  onChange={e => setSettings({ ...settings, heroSubtitle: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm space-y-8">
            <div className="flex items-center space-x-3 text-accent">
              <Phone size={24} />
              <h2 className="text-xl font-bold tracking-tight uppercase">Контактная информация</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1 flex items-center">
                  <MessageCircle size={12} className="mr-1" /> WhatsApp
                </label>
                <input 
                  type="text" 
                  value={settings.whatsapp}
                  onChange={e => setSettings({ ...settings, whatsapp: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1 flex items-center">
                  <Globe size={12} className="mr-1" /> Telegram
                </label>
                <input 
                  type="text" 
                  value={settings.telegram}
                  onChange={e => setSettings({ ...settings, telegram: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1 flex items-center">
                  <Mail size={12} className="mr-1" /> Email
                </label>
                <input 
                  type="email" 
                  value={settings.email}
                  onChange={e => setSettings({ ...settings, email: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1 flex items-center">
                  <Phone size={12} className="mr-1" /> Телефон для связи
                </label>
                <input 
                  type="text" 
                  value={settings.phone}
                  onChange={e => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
            </div>
          </div>

          {/* Content Sections */}
          <div className="bg-white p-10 rounded-[40px] shadow-sm space-y-8">
            <div className="flex items-center space-x-3 text-accent">
              <Info size={24} />
              <h2 className="text-xl font-bold tracking-tight uppercase">Текстовые блоки</h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1">О компании (кратко)</label>
                <textarea 
                  rows={4}
                  value={settings.aboutText}
                  onChange={e => setSettings({ ...settings, aboutText: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40 px-1">Описание в футере</label>
                <textarea 
                  rows={3}
                  value={settings.footerDesc}
                  onChange={e => setSettings({ ...settings, footerDesc: e.target.value })}
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={saving}
            className="w-full bg-black text-white py-6 rounded-[30px] font-bold text-lg flex items-center justify-center hover:bg-accent transition-all disabled:opacity-50"
          >
            {saving ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
            ) : (
              <Save className="mr-3" size={24} />
            )}
            {saving ? 'СОХРАНЕНИЕ...' : 'СОХРАНИТЬ ВСЕ ИЗМЕНЕНИЯ'}
          </button>
        </form>
      </div>
    </div>
  );
}
