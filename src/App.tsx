import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect, createContext, useContext, useRef } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import { CartItem, Product } from './types';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetails from './pages/ProductDetails';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminLeads from './pages/admin/Leads';
import AdminSettings from './pages/admin/Settings';

// Contexts
import { CartContext } from './contexts/CartContext';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const isInitialMount = useRef(true);
  const isSyncing = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        // Fetch cart from Firestore on login
        try {
          isSyncing.current = true;
          const cartDoc = await getDoc(doc(db, 'carts', user.uid));
          if (cartDoc.exists()) {
            const remoteCart = cartDoc.data().items || [];
            // Merge or replace? Let's merge for better UX
            setCart(prev => {
              const merged = [...prev];
              remoteCart.forEach((remoteItem: CartItem) => {
                const existing = merged.find(item => item.id === remoteItem.id);
                if (existing) {
                  existing.quantity = Math.max(existing.quantity, remoteItem.quantity);
                } else {
                  merged.push(remoteItem);
                }
              });
              return merged;
            });
          }
        } catch (error) {
          console.error('Error fetching cart:', error);
        } finally {
          isSyncing.current = false;
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Sync cart to Firestore
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (user && !isSyncing.current) {
      const saveCart = async () => {
        try {
          await setDoc(doc(db, 'carts', user.uid), {
            items: cart,
            updatedAt: serverTimestamp()
          });
        } catch (error) {
          console.error('Error saving cart:', error);
        }
      };
      saveCart();
    }
  }, [cart, user]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems }}>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-black font-sans selection:bg-black selection:text-white">
          <Navbar user={user} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/services" element={<Services />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminDashboard user={user} />} />
              <Route path="/admin/products" element={<AdminProducts user={user} />} />
              <Route path="/admin/leads" element={<AdminLeads user={user} />} />
              <Route path="/admin/settings" element={<AdminSettings user={user} />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartContext.Provider>
  );
}
