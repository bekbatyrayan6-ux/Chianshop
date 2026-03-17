import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { Product } from '../../types';
import { Plus, Trash2, Edit2, X, Image as ImageIcon, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigate } from 'react-router-dom';

const ADMIN_EMAIL = 'bekbatyrayan6@gmail.com';

export default function AdminProducts({ user }: { user: User | null }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  if (!user || user.email !== ADMIN_EMAIL) {
    return <Navigate to="/admin" replace />;
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    category: '',
    images: [''],
    specs: {} as Record<string, string>,
    videoUrl: '',
  });

  useEffect(() => {
    if (!user) return;
    fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, 'products'));
    setProducts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));
    setLoading(false);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), {
          ...formData,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, 'products'), {
          ...formData,
          createdAt: serverTimestamp(),
        });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ name: '', description: '', price: 0, category: '', images: [''], specs: {}, videoUrl: '' });
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Вы уверены, что хотите удалить этот товар?')) {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    }
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      images: product.images,
      specs: product.specs || {},
      videoUrl: product.videoUrl || '',
    });
    setIsModalOpen(true);
  };

  if (!user) return null;

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-neutral">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter uppercase">Товары</h1>
            <p className="text-black/40">Управляйте вашим инвентарем и каталогом.</p>
          </div>
          <button 
            onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
            className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center hover:bg-accent transition-all"
          >
            <Plus className="mr-2" size={20} />
            Добавить товар
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-6 rounded-[30px] shadow-sm flex flex-col">
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-neutral">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow space-y-2">
                <div className="text-[10px] uppercase tracking-widest font-bold text-accent">{product.category}</div>
                <h3 className="text-xl font-bold tracking-tight">{product.name}</h3>
                <div className="text-lg font-light text-black/60">${product.price}</div>
              </div>
              <div className="flex space-x-2 mt-8">
                <button 
                  onClick={() => openEdit(product)}
                  className="flex-grow bg-neutral text-black py-3 rounded-xl font-bold text-sm flex items-center justify-center hover:bg-black hover:text-white transition-all"
                >
                  <Edit2 size={16} className="mr-2" />
                  Изменить
                </button>
                <button 
                  onClick={() => handleDelete(product.id)}
                  className="bg-red-50 text-red-600 p-3 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsModalOpen(false)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
              >
                <div className="p-8 border-b border-black/5 flex justify-between items-center bg-white sticky top-0 z-10">
                  <h2 className="text-2xl font-bold tracking-tight">
                    {editingProduct ? 'Изменить товар' : 'Добавить новый товар'}
                  </h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-neutral rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Название товара</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Категория</label>
                      <input 
                        required
                        type="text" 
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Описание</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">Цена ($)</label>
                      <input 
                        required
                        type="number" 
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">URL видео (опционально)</label>
                      <input 
                        type="text" 
                        value={formData.videoUrl}
                        onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                        className="w-full bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-black/40">URL изображений</label>
                    {formData.images.map((img, i) => (
                      <div key={i} className="flex space-x-2">
                        <input 
                          type="text" 
                          value={img}
                          onChange={(e) => {
                            const newImages = [...formData.images];
                            newImages[i] = e.target.value;
                            setFormData({ ...formData, images: newImages });
                          }}
                          className="flex-grow bg-neutral border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const newImages = formData.images.filter((_, idx) => idx !== i);
                            setFormData({ ...formData, images: newImages });
                          }}
                          className="p-4 bg-red-50 text-red-600 rounded-2xl"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={() => setFormData({ ...formData, images: [...formData.images, ''] })}
                      className="text-accent text-xs font-bold uppercase tracking-widest flex items-center"
                    >
                      <Plus size={14} className="mr-1" /> Добавить изображение
                    </button>
                  </div>

                  <button className="w-full bg-black text-white py-5 rounded-full font-bold hover:bg-accent transition-all">
                    {editingProduct ? 'ОБНОВИТЬ ТОВАР' : 'СОЗДАТЬ ТОВАР'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
