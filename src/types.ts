export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  specs: Record<string, string>;
  videoUrl?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  type: 'catalog' | 'calculation' | 'contact';
  status: 'new' | 'contacted' | 'closed';
  createdAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}
