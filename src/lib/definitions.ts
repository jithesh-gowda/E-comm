export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageIds: string[];
  category: string;
  featured?: boolean;
  trending?: boolean;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageId: string;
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
