import type { Product, Order } from './definitions';

const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery and comfortable fit for all-day listening.',
    price: 199.99,
    imageIds: ['prod1-img1', 'prod1-img2'],
    category: 'Electronics',
    featured: true,
  },
  {
    id: '2',
    name: 'Modern Backpack',
    description: 'A stylish and durable backpack with multiple compartments, perfect for work, travel, or daily use. Water-resistant material.',
    price: 89.99,
    imageIds: ['prod2-img1'],
    category: 'Accessories',
  },
  {
    id: '3',
    name: 'Smart Watch',
    description: 'Track your fitness, receive notifications, and stay connected with this sleek smart watch. Compatible with iOS and Android.',
    price: 249.99,
    imageIds: ['prod3-img1', 'prod3-img2'],
    category: 'Electronics',
    featured: true,
  },
  {
    id: '4',
    name: 'Electric Kettle',
    description: 'Quickly boil water with this modern stainless steel electric kettle. Features automatic shut-off and a cool-touch handle.',
    price: 49.99,
    imageIds: ['prod4-img1'],
    category: 'Home Goods',
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    description: 'Portable and powerful, this bluetooth speaker delivers crisp, clear audio wherever you go. Up to 12 hours of playtime.',
    price: 79.99,
    imageIds: ['prod5-img1'],
    category: 'Electronics',
    featured: true,
  },
  {
    id: '6',
    name: 'Ergonomic Office Chair',
    description: 'Improve your posture and comfort with this ergonomic office chair, featuring adjustable lumbar support and breathable mesh.',
    price: 349.99,
    imageIds: ['prod6-img1'],
    category: 'Furniture',
  },
  {
    id: '7',
    name: 'Digital Camera',
    description: 'Capture stunning photos and 4K video with this professional-grade digital camera. Includes a versatile 18-55mm lens.',
    price: 899.99,
    imageIds: ['prod7-img1'],
    category: 'Electronics',
  },
  {
    id: '8',
    name: 'Succulent Plant Set',
    description: 'Brighten up your space with this set of three low-maintenance succulent plants in stylish ceramic pots.',
    price: 29.99,
    imageIds: ['prod8-img1'],
    category: 'Home Decor',
    featured: true,
  },
  {
    id: '9',
    name: 'Modern Coffee Maker',
    description: 'Brew delicious coffee at home with this programmable coffee maker. Features a thermal carafe to keep your coffee hot for hours.',
    price: 129.99,
    imageIds: ['prod9-img1'],
    category: 'Home Goods',
  },
  {
    id: '10',
    name: 'Vibrant Running Shoes',
    description: 'Achieve your personal best with these lightweight and responsive running shoes, designed for maximum comfort and performance.',
    price: 149.99,
    imageIds: ['prod10-img1'],
    category: 'Apparel',
  },
  {
    id: '11',
    name: 'Quadcopter Drone',
    description: 'Explore the world from a new perspective with this easy-to-fly drone, featuring a 4K camera and intelligent flight modes.',
    price: 499.99,
    imageIds: ['prod11-img1'],
    category: 'Electronics',
  },
  {
    id: '12',
    name: 'Insulated Water Bottle',
    description: 'Keep your drinks cold for 24 hours or hot for 12 with this durable stainless steel insulated water bottle. BPA-free.',
    price: 34.99,
    imageIds: ['prod12-img1'],
    category: 'Accessories',
  },
  {
    id: '13',
    name: 'Smartphone Pro',
    description: 'The latest smartphone with a stunning display and a powerful camera system to capture your moments.',
    price: 999.99,
    imageIds: ['prod13-img1'],
    category: 'Electronics',
    featured: true,
  },
  {
    id: '14',
    name: 'Laptop Ultra',
    description: 'A thin and light laptop with all-day battery life, perfect for work and entertainment on the go.',
    price: 1299.99,
    imageIds: ['prod14-img1'],
    category: 'Electronics',
  },
  {
    id: '15',
    name: 'Tablet Lite',
    description: 'A versatile tablet for reading, browsing, and watching videos. Crisp display and long battery life.',
    price: 329.99,
    imageIds: ['prod15-img1'],
    category: 'Electronics',
  },
  {
    id: '16',
    name: 'Mobile Phone X',
    description: 'A powerful and sleek mobile phone with a stunning display and advanced camera features.',
    price: 799.99,
    imageIds: ['prod16-img1'],
    category: 'Electronics',
    featured: true,
  },
];


const orders: Order[] = [
    {
        id: 'ORD-001',
        date: '2023-10-26',
        status: 'Delivered',
        total: 289.98,
        items: [
            { id: '1', name: 'Wireless Headphones', price: 199.99, quantity: 1, imageId: 'prod1-img1' },
            { id: '2', name: 'Modern Backpack', price: 89.99, quantity: 1, imageId: 'prod2-img1' },
        ],
    },
    {
        id: 'ORD-002',
        date: '2023-11-15',
        status: 'Shipped',
        total: 249.99,
        items: [
            { id: '3', name: 'Smart Watch', price: 249.99, quantity: 1, imageId: 'prod3-img1' },
        ],
    },
    {
        id: 'ORD-003',
        date: '2024-01-02',
        status: 'Pending',
        total: 109.98,
        items: [
            { id: '4', name: 'Electric Kettle', price: 49.99, quantity: 1, imageId: 'prod4-img1' },
            { id: '5', name: 'Bluetooth Speaker', price: 79.99, quantity: 1, imageId: 'prod5-img1' },
        ],
    },
];

// Simulate API calls
export const getProducts = async (page = 1, limit = 8): Promise<Product[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const start = (page - 1) * limit;
  const end = start + limit;
  return products.slice(start, end);
};

export const getAllProducts = async (): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return products;
}

export const getProductById = async (id: string): Promise<Product | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return products.find(p => p.id === id);
};

export const getProductCount = async (): Promise<number> => {
    return products.length;
}

export const getOrdersByUserId = async (userId: string): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    // In a real app, you'd filter by userId
    return orders;
}
