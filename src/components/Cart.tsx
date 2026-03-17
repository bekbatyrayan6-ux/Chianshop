import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function Cart({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cart, removeFromCart, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = async (e: any) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, 'leads'), {
        ...formData,
        items: cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity })),
        total,
        type: 'calculation',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setTimeout(() => {
        clearCart();
        onClose();
        setStatus('idle');
        setIsCheckingOut(false);
      }, 3000);
    } catch (error) {
      console.error('Error during checkout:', error);
      setStatus('idle');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-black/5 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <ShoppingBag size={24} />
                <h2 className="text-2xl font-bold tracking-tight uppercase">Корзина</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-neutral rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8">
              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">Заказ принят!</h3>
                  <p className="text-black/40">Наш менеджер свяжется с вами в WhatsApp для уточнения деталей доставки.</p>
                </div>
              ) : isCheckingOut ? (
                <form onSubmit={handleCheckout} className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">Оформление заказа</h3>
                    <p className="text-sm text-black/40">Мы свяжемся с вами для подтверждения заказа и стоимости доставки.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Полное имя</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Номер WhatsApp</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                  </div>
                  <div className="pt-8 border-t border-black/5">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-black/40 uppercase tracking-widest text-xs font-bold">Итого</span>
                      <span className="text-2xl font-bold">${total}</span>
                    </div>
                    <button 
                      disabled={status === 'loading'}
                      className="w-full bg-black text-white py-5 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
                    >
                      {status === 'loading' ? 'ОБРАБОТКА...' : 'ПОДТВЕРДИТЬ ЗАКАЗ'}
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                    <button 
                      type="button"
                      onClick={() => setIsCheckingOut(false)}
                      className="w-full text-black/40 text-xs font-bold uppercase tracking-widest mt-4 hover:text-black transition-colors"
                    >
                      Вернуться в корзину
                    </button>
                  </div>
                </form>
              ) : cart.length > 0 ? (
                <>
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex space-x-4 group">
                        <div className="w-20 h-20 bg-neutral rounded-2xl overflow-hidden shrink-0">
                          <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-grow space-y-1">
                          <h4 className="font-bold text-sm leading-tight">{item.name}</h4>
                          <div className="text-xs text-black/40">{item.quantity} × ${item.price}</div>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-black/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="pt-8 border-t border-black/5">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-black/40 uppercase tracking-widest text-xs font-bold">Подытог</span>
                      <span className="text-2xl font-bold">${total}</span>
                    </div>
                    <button 
                      onClick={() => setIsCheckingOut(true)}
                      className="w-full bg-black text-white py-5 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
                    >
                      ОФОРМИТЬ ЗАКАЗ
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-20">
                  <ShoppingBag size={80} />
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold uppercase tracking-widest">Корзина пуста</h3>
                    <p className="text-sm">Начните просматривать каталог, чтобы добавить товары.</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
