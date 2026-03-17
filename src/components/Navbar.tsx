import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, User as UserIcon, LogOut, LogIn, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../firebase';
import { signOut, User, GoogleAuthProvider, signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { useCart } from '../contexts/CartContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Cart from './Cart';
import ShareButton from './ShareButton';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ADMIN_EMAIL = 'bekbatyrayan6@gmail.com';

export default function Navbar({ user }: { user: User | null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      // Using redirect for better mobile compatibility as requested
      await signInWithPopup(auth, provider);
      setIsOpen(false);
    } catch (error) {
      console.error('Error signing in:', error);
      // Fallback to redirect if popup fails
      signInWithRedirect(auth, provider);
    }
  };

  const handleLogout = () => {
    signOut(auth);
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Каталог', path: '/catalog' },
    { name: 'Услуги', path: '/services' },
    { name: 'О нас', path: '/about' },
    { name: 'Контакты', path: '/contact' },
  ];

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/80 backdrop-blur-md border-bottom border-black/5 py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold tracking-tighter">
            CHINASHOP<span className="text-accent">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium hover:text-accent transition-colors",
                  location.pathname === link.path ? "text-accent" : "text-black"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <ShareButton variant="icon" />
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full hover:bg-accent hover:text-white transition-all"
                  >
                    <UserIcon size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest hidden lg:block">Админ</span>
                  </Link>
                )}
                <div className="hidden md:block text-xs font-bold uppercase tracking-widest text-black/40">
                  {user.displayName?.split(' ')[0]}
                </div>
                <button onClick={handleLogout} className="p-2 hover:bg-black/5 rounded-full transition-colors" title="Выйти">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors px-4 py-2 bg-black text-white rounded-full md:bg-transparent md:text-black md:p-0"
              >
                Войти
              </button>
            )}

            <button 
              className="md:hidden p-2 hover:bg-black/5 rounded-full transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white border-t border-black/5 p-6 md:hidden shadow-xl"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <ShareButton variant="outline" className="w-full" />
                </div>
                
                <div className="pt-4 border-t border-black/5">
                  {user ? (
                    <div className="space-y-4">
                      {isAdmin && (
                        <div className="space-y-4">
                          <Link 
                            to="/admin" 
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 text-lg font-medium hover:text-accent transition-colors"
                          >
                            <UserIcon size={20} />
                            <span>Админ-панель</span>
                          </Link>
                          <Link 
                            to="/admin/settings" 
                            onClick={() => setIsOpen(false)}
                            className="flex items-center space-x-3 text-lg font-medium text-accent hover:opacity-80 transition-colors"
                          >
                            <Globe size={20} />
                            <span>Управление сайтом</span>
                          </Link>
                        </div>
                      )}
                      <div className="text-sm font-bold text-black/40 px-1">
                        Вы вошли как: {user.displayName}
                      </div>
                      <button 
                        onClick={handleLogout}
                        className="flex items-center space-x-3 text-lg font-medium text-red-500 hover:text-red-600 transition-colors w-full"
                      >
                        <LogOut size={20} />
                        <span>Выйти</span>
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={handleLogin}
                      className="flex items-center space-x-3 text-lg font-medium text-accent hover:opacity-80 transition-colors w-full"
                    >
                      <LogIn size={20} />
                      <span>Войти в аккаунт</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
