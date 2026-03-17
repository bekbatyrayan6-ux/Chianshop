import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ShoppingCart, ArrowLeft, ChevronRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import ShareButton from '../components/ShareButton';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 animate-pulse">
        <div className="aspect-square bg-neutral rounded-[40px]"></div>
        <div className="space-y-8">
          <div className="h-4 w-24 bg-neutral rounded"></div>
          <div className="h-12 w-3/4 bg-neutral rounded"></div>
          <div className="h-32 w-full bg-neutral rounded"></div>
          <div className="h-16 w-full bg-neutral rounded-full"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-40 pb-20 px-6 text-center space-y-6">
        <h2 className="text-4xl font-bold tracking-tighter">Товар не найден</h2>
        <Link to="/catalog" className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Link to="/catalog" className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-black/40 hover:text-black transition-colors mb-12">
          <ArrowLeft size={16} className="mr-2" />
          Вернуться в каталог
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="aspect-square rounded-[40px] overflow-hidden bg-neutral"
            >
              <img 
                src={product.images[activeImage] || 'https://picsum.photos/seed/product/1000/1000'} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === i ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="text-accent font-bold text-xs uppercase tracking-[0.3em]">{product.category}</div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight">{product.name}</h1>
              <div className="text-3xl font-light text-black/60">${product.price}</div>
            </div>

            <p className="text-black/60 leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-grow bg-black text-white py-6 rounded-full font-bold hover:bg-accent transition-all flex items-center justify-center group"
                >
                  <ShoppingCart className="mr-3" size={20} />
                  ДОБАВИТЬ В КОРЗИНУ
                </button>
                <ShareButton 
                  variant="outline" 
                  className="px-8" 
                  title={product.name} 
                  text={`Посмотри этот товар: ${product.name}`} 
                />
              </div>
              <button className="w-full bg-neutral text-black py-6 rounded-full font-bold hover:bg-black hover:text-white transition-all">
                КУПИТЬ СЕЙЧАС
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-black/5">
              {[
                { icon: <Truck size={20} />, title: 'Быстрая доставка', desc: '7-12 дней' },
                { icon: <ShieldCheck size={20} />, title: 'Проверка качества', desc: '100% Инспекция' },
                { icon: <RotateCcw size={20} />, title: 'Легкий возврат', desc: '30 дней' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-accent">{item.icon}</div>
                  <div className="font-bold text-sm">{item.title}</div>
                  <div className="text-xs text-black/40">{item.desc}</div>
                </div>
              ))}
            </div>

            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="space-y-6 pt-10 border-t border-black/5">
                <h3 className="font-bold uppercase tracking-widest text-sm">Характеристики</h3>
                <div className="grid grid-cols-1 gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2 border-b border-black/5">
                      <span className="text-black/40 text-sm">{key}</span>
                      <span className="font-medium text-sm">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
