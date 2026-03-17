import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useSettings } from '../hooks/useSettings';

export default function Contact() {
  const { settings } = useSettings();
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        type: 'contact',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error adding lead:', error);
      setStatus('error');
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9]">
                Свяжитесь <br />
                <span className="text-accent">с нами.</span>
              </h1>
              <p className="text-xl text-black/60 font-light max-w-md">
                Есть вопросы по поиску или доставке товаров? Наша команда готова помочь вам масштабировать ваш бизнес.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Phone />, label: 'Телефон', value: settings.phone },
                { icon: <Mail />, label: 'Email', value: settings.email },
                { icon: <MapPin />, label: 'Офис', value: 'Алматы, Казахстан' },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-6 group cursor-pointer">
                  <div className="w-14 h-14 bg-neutral rounded-2xl flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest font-bold text-black/40">{item.label}</div>
                    <div className="text-lg font-bold">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex space-x-4 pt-8">
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} 
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-full font-bold flex items-center hover:shadow-xl transition-all"
              >
                <MessageSquare className="mr-2" size={20} />
                WhatsApp
              </a>
              <a 
                href={`https://t.me/${settings.telegram.replace('@', '')}`} 
                target="_blank"
                rel="noreferrer"
                className="bg-blue-500 text-white px-8 py-4 rounded-full font-bold flex items-center hover:shadow-xl transition-all"
              >
                <Send className="mr-2" size={20} />
                Telegram
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-neutral p-10 md:p-16 rounded-[60px]">
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-20"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-bold tracking-tight">Сообщение отправлено</h3>
                <p className="text-black/60">Мы свяжемся с вами в течение 24 часов. Спасибо за обращение!</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-accent font-bold uppercase tracking-widest text-xs hover:underline"
                >
                  Отправить еще одно сообщение
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Имя</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Телефон</label>
                    <input 
                      required
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Сообщение</label>
                  <textarea 
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all resize-none"
                  />
                </div>
                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-black text-white py-6 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
                >
                  {status === 'loading' ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ СООБЩЕНИЕ'}
                  <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="h-[500px] bg-neutral rounded-[60px] overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-50 grayscale"
            alt="Map"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-8 rounded-3xl shadow-2xl space-y-2 text-center">
              <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} />
              </div>
              <div className="font-bold">Наша штаб-квартира</div>
              <div className="text-sm text-black/40">пр. Достык 123, Алматы</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
