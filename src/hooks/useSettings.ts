import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  whatsapp: string;
  telegram: string;
  email: string;
  phone: string;
  aboutText: string;
  footerDesc: string;
}

const defaultSettings: SiteSettings = {
  heroTitle: 'ИЗ КИТАЯ В КАЗАХСТАН',
  heroSubtitle: 'Премиальный сорсинг и логистика. Мы соединяем китайских производителей с вашим бизнесом.',
  whatsapp: '+77000000000',
  telegram: '@chinashop_kz',
  email: 'info@chinashop.kz',
  phone: '+7 777 000 00 00',
  aboutText: 'Премиальные услуги по импорту из Китая в Казахстан. Мы берем на себя все — от поиска до финальной доставки.',
  footerDesc: 'Премиальные услуги по импорту из Китая в Казахстан. Мы берем на себя все — от поиска до финальной доставки.'
};

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'settings', 'site'), (doc) => {
      if (doc.exists()) {
        setSettings(prev => ({ ...prev, ...doc.data() }));
      }
      setLoading(false);
    }, (error) => {
      console.error('Error fetching settings:', error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { settings, loading };
}
