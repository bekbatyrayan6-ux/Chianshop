import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../types';
import { Plus, ArrowUpRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`} className="block space-y-4">
        <div className="aspect-[4/5] overflow-hidden rounded-[30px] bg-neutral relative">
          <img 
            src={product.images[0] || 'https://picsum.photos/seed/product/800/1000'} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg">
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="absolute bottom-4 left-4">
            <div className="bg-black/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
              {product.category}
            </div>
          </div>
        </div>
        
        <div className="space-y-1 px-2">
          <h3 className="font-bold text-lg tracking-tight group-hover:text-accent transition-colors">{product.name}</h3>
          <div className="flex justify-between items-center">
            <span className="text-black/40 text-sm font-medium">${product.price}</span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-accent">In Stock</span>
          </div>
        </div>
      </Link>

      <button 
        onClick={(e) => {
          e.preventDefault();
          addToCart(product);
        }}
        className="absolute bottom-20 right-4 bg-black text-white p-4 rounded-full shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all hover:bg-accent"
      >
        <Plus size={20} />
      </button>
    </motion.div>
  );
}
