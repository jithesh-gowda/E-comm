export type Product = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  currency: string;
  description: string;
  specifications: Record<string, string>;
  images: string[];
  rating: number;
  stock: number;
  isTrending?: boolean;
  featured?: boolean;
  views?: number;
  createdAt?: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered';
  total: number;
  items: CartItem[];
};

export type User = {
  id: string;
  name: string;
  email: string;
};
