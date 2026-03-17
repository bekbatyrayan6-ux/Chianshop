import React, { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
  variant?: 'icon' | 'full' | 'outline';
  className?: string;
}

export default function ShareButton({ 
  title = 'CHINASHOP - Доставка из Китая', 
  text = 'Посмотри этот отличный сервис доставки из Китая в Казахстан!', 
  url = window.location.href,
  variant = 'outline',
  className = ''
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setShowTooltip(true);
        setTimeout(() => {
          setCopied(false);
          setShowTooltip(false);
        }, 2000);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    }
  };

  const baseStyles = "relative flex items-center justify-center transition-all duration-300 rounded-full font-bold uppercase tracking-widest text-[10px]";
  
  const variants = {
    icon: "p-2 hover:bg-black/5",
    full: "bg-black text-white px-6 py-3 hover:bg-accent",
    outline: "border border-black/10 px-4 py-2 hover:bg-neutral"
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={handleShare}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        title="Поделиться"
      >
        {copied ? (
          <Check size={variant === 'icon' ? 20 : 14} className={variant !== 'icon' ? "mr-2" : ""} />
        ) : (
          <Share2 size={variant === 'icon' ? 20 : 14} className={variant !== 'icon' ? "mr-2" : ""} />
        )}
        {variant !== 'icon' && (copied ? 'Скопировано' : 'Поделиться')}
      </button>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-black text-white text-[10px] rounded-lg whitespace-nowrap z-50"
          >
            Ссылка скопирована!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
