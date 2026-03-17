import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase">Каталог <br />товаров</h1>
            <p className="text-black/40 max-w-md">Ознакомьтесь с нашей подборкой востребованных товаров из Китая.</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black/20" size={18} />
              <input 
                type="text" 
                placeholder="Поиск товаров..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral border-none rounded-full pl-12 pr-6 py-3 text-sm focus:ring-2 focus:ring-accent transition-all"
              />
            </div>
            <div className="flex items-center space-x-2 w-full md:w-auto">
              <Filter size={18} className="text-black/40" />
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-neutral border-none rounded-full px-6 py-3 text-sm focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer flex-grow md:flex-grow-0"
              >
                {categories.map(cat => (
                  <option key={cat as string} value={cat as string}>
                    {cat === 'all' ? 'Все категории' : (cat as string).charAt(0).toUpperCase() + (cat as string).slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="aspect-[4/5] bg-neutral animate-pulse rounded-[30px]"></div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id}>
                <ProductCard product={product as any} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center space-y-6 bg-neutral rounded-[40px]">
            <div className="text-black/20 flex justify-center">
              <SlidersHorizontal size={64} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">Товары не найдены</h3>
            <p className="text-black/40">Попробуйте изменить фильтры или зайдите позже.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
              className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-accent transition-all"
            >
              Сбросить все фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
