import { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Send, Camera, CheckCircle2, User } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ userName: '', rating: 5, comment: '', photoUrl: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      setReviews(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await addDoc(collection(db, 'reviews'), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setTimeout(() => {
        setIsFormOpen(false);
        setStatus('idle');
        setFormData({ userName: '', rating: 5, comment: '', photoUrl: '' });
        fetchReviews();
      }, 2000);
    } catch (error) {
      console.error('Error adding review:', error);
      setStatus('idle');
    }
  };

  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Отзывы клиентов</h2>
            <p className="text-black/40 max-w-md">Что говорят наши клиенты о качестве товаров и сервисе доставки.</p>
          </div>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-accent transition-all flex items-center"
          >
            Оставить отзыв
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-neutral animate-pulse rounded-[30px]"></div>
            ))
          ) : reviews.map((review) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-neutral p-8 rounded-[30px] space-y-6 flex flex-col"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black/20">
                    <User size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm">{review.userName}</div>
                    <div className="flex text-accent">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? 'currentColor' : 'none'} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-[10px] text-black/20 font-bold uppercase tracking-widest">
                  {review.createdAt?.toDate ? review.createdAt.toDate().toLocaleDateString() : 'Недавно'}
                </div>
              </div>

              <p className="text-black/60 text-sm leading-relaxed flex-grow italic">
                "{review.comment}"
              </p>

              {review.photoUrl && (
                <div className="aspect-video rounded-2xl overflow-hidden mt-4">
                  <img src={review.photoUrl} alt="Review" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Modal Form */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsFormOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl p-10 space-y-8"
              >
                {status === 'success' ? (
                  <div className="text-center py-10 space-y-6">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight">Спасибо за отзыв!</h3>
                    <p className="text-black/40 text-sm">Ваше мнение очень важно для нас.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight">Ваш отзыв</h3>
                      <p className="text-sm text-black/40">Расскажите о вашем опыте работы с нами.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Ваше имя</label>
                        <input 
                          required
                          type="text" 
                          value={formData.userName}
                          onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                          className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Оценка</label>
                        <div className="flex space-x-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setFormData({ ...formData, rating: star })}
                              className={`p-1 transition-colors ${formData.rating >= star ? 'text-accent' : 'text-black/10'}`}
                            >
                              <Star size={24} fill={formData.rating >= star ? 'currentColor' : 'none'} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Комментарий</label>
                        <textarea 
                          required
                          rows={4}
                          value={formData.comment}
                          onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                          className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all resize-none"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Ссылка на фото (необязательно)</label>
                        <div className="relative">
                          <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" size={18} />
                          <input 
                            type="text" 
                            value={formData.photoUrl}
                            onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                            placeholder="https://..."
                            className="w-full bg-neutral border-none rounded-2xl pl-12 pr-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                          />
                        </div>
                      </div>

                      <button 
                        disabled={status === 'loading'}
                        className="w-full bg-black text-white py-5 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
                      >
                        {status === 'loading' ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ ОТЗЫВ'}
                        <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
