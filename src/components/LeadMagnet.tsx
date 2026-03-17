import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function LeadMagnet() {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        type: 'catalog',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({ name: '', phone: '' });
    } catch (error) {
      console.error('Error adding lead:', error);
      setStatus('error');
    }
  };

  return (
    <section className="py-32 px-6 bg-accent text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
        <div className="space-y-8">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight uppercase">
            ПОЛУЧИТЕ НАШ <br />
            <span className="text-black">КАТАЛОГ 2026</span>
          </h2>
          <p className="text-xl text-white/80 max-w-md font-light">
            Кураторский список самых прибыльных товаров для импорта из Китая прямо сейчас. Включает анализ цен и оценку доставки.
          </p>
          <div className="flex items-center space-x-4 text-sm font-bold uppercase tracking-widest">
            <CheckCircle2 size={20} />
            <span>Обновляется еженедельно</span>
          </div>
        </div>

        <div className="bg-white p-10 md:p-16 rounded-[40px] text-black shadow-2xl">
          {status === 'success' ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-10"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-3xl font-bold tracking-tight">Спасибо!</h3>
              <p className="text-black/60">Мы получили ваш запрос. Наш менеджер свяжется с вами в WhatsApp в ближайшее время с ссылкой на каталог.</p>
              <button 
                onClick={() => setStatus('idle')}
                className="text-accent font-bold uppercase tracking-widest text-xs hover:underline"
              >
                Отправить еще раз
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Полное имя</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Иван Иванов" 
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">WhatsApp номер</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+7 (___) ___-__-__" 
                  className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                />
              </div>
              <button 
                disabled={status === 'loading'}
                className="w-full bg-black text-white py-5 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
              >
                {status === 'loading' ? 'ОТПРАВКА...' : 'ПОЛУЧИТЬ КАТАЛОГ БЕСПЛАТНО'}
                <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
              </button>
              <p className="text-[10px] text-center text-black/40 uppercase tracking-widest">
                Нажимая на кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
