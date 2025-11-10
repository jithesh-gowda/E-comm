import type { Product, Order } from './definitions';

const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery and comfortable fit for all-day listening.',
    price: 199.99,
    imageIds: ['prod1-img1', 'prod1-img2'],
    category: 'Electronic Accessories',
    featured: true,
    trending: true,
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
    category: 'Electronic Accessories',
    featured: true,
    trending: true,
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
    category: 'Other Gadgets',
    featured: true,
    trending: true,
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
    category: 'Other Gadgets',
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
    category: 'Sportswear & Shoes',
  },
  {
    id: '11',
    name: 'Quadcopter Drone',
    description: 'Explore the world from a new perspective with this easy-to-fly drone, featuring a 4K camera and intelligent flight modes.',
    price: 499.99,
    imageIds: ['prod11-img1'],
    category: 'Other Gadgets',
  },
  {
    id: '12',
    name: 'Insulated Water Bottle',
    description: 'Keep your drinks cold for 24 hours or hot for 12 with this durable stainless steel insulated water bottle. BPA-free.',
    price: 34.99,
    imageIds: ['prod12-img1'],
    category: 'Cycling Accessories',
  },
  {
    id: '13',
    name: 'Smartphone Pro',
    description: 'The latest smartphone with a stunning display and a powerful camera system to capture your moments.',
    price: 999.99,
    imageIds: ['prod13-img1'],
    category: 'Phones',
    featured: true,
    trending: true,
  },
  {
    id: '14',
    name: 'Laptop Ultra',
    description: 'A thin and light laptop with all-day battery life, perfect for work and entertainment on the go.',
    price: 1299.99,
    imageIds: ['prod14-img1'],
    category: 'Laptops',
    trending: true,
  },
  {
    id: '15',
    name: 'Tablet Lite',
    description: 'A versatile tablet for reading, browsing, and watching videos. Crisp display and long battery life.',
    price: 329.99,
    imageIds: ['prod15-img1'],
    category: 'Other Gadgets',
  },
  {
    id: '16',
    name: 'Mobile Phone X',
    description: 'A powerful and sleek mobile phone with a stunning display and advanced camera features.',
    price: 799.99,
    imageIds: ['prod16-img1'],
    category: 'Phones',
    featured: true,
  },
  {
    id: '17',
    name: 'Organic Brown Rice',
    description: 'High-quality, nutritious organic brown rice. A healthy staple for any meal.',
    price: 5.99,
    imageIds: ['prod17-img1'],
    category: 'Staples',
  },
  {
    id: '18',
    name: 'All-Purpose Flour',
    description: 'Perfect for baking, cooking, and all your kitchen needs. A household essential.',
    price: 3.49,
    imageIds: ['prod18-img1'],
    category: 'Staples',
  },
  {
    id: '19',
    name: 'Fresh Apples (1kg)',
    description: 'Crisp and juicy apples, sourced from the best orchards. Perfect for a healthy snack.',
    price: 4.99,
    imageIds: ['prod19-img1'],
    category: 'Vegetables & Fruits',
  },
  {
    id: '20',
    name: 'Organic Spinach',
    description: 'Fresh organic spinach, packed with vitamins and minerals. Great for salads and cooking.',
    price: 2.99,
    imageIds: ['prod20-img1'],
    category: 'Vegetables & Fruits',
  },
  {
    id: '21',
    name: 'Laundry Detergent',
    description: 'Powerful and effective laundry detergent that leaves your clothes fresh and clean.',
    price: 12.99,
    imageIds: ['prod21-img1'],
    category: 'Household Essentials',
  },
  {
    id: '22',
    name: 'Classic Potato Chips',
    description: 'The perfect crunchy snack for any occasion. Lightly salted and delicious.',
    price: 2.49,
    imageIds: ['prod22-img1'],
    category: 'Packaged Foods',
  },
  {
    id: '23',
    name: 'Instant Noodles',
    description: 'A quick and easy meal for when you are short on time. Ready in minutes.',
    price: 1.29,
    imageIds: ['prod23-img1'],
    category: 'Packaged Foods',
  },
  {
    id: '24',
    name: 'Whole Milk (1L)',
    description: 'Fresh and creamy whole milk, a great source of calcium and protein.',
    price: 1.99,
    imageIds: ['prod24-img1'],
    category: 'Dairy & Bakery',
  },
  {
    id: '25',
    name: 'Artisan Sourdough Bread',
    description: 'A delicious loaf of freshly baked artisan sourdough bread. Perfect for sandwiches or toast.',
    price: 5.49,
    imageIds: ['prod25-img1'],
    category: 'Dairy & Bakery',
  },
  {
    id: '26',
    name: 'Pain Reliever Tablets',
    description: 'Fast-acting relief from headaches, muscle pain, and fever. 50 count.',
    price: 7.99,
    imageIds: ['prod26-img1'],
    category: 'Over-the-Counter',
  },
  {
    id: '27',
    name: 'Multivitamin Gummies',
    description: 'A daily multivitamin supplement to support overall health and wellness. 90 gummies.',
    price: 15.99,
    imageIds: ['prod27-img1'],
    category: 'Health & Wellness',
  },
  {
    id: '28',
    name: 'Digital BP Monitor',
    description: 'Easy-to-use digital blood pressure monitor for accurate readings at home.',
    price: 45.99,
    imageIds: ['prod28-img1'],
    category: 'Medical Devices',
  },
  {
    id: '29',
    name: 'Hand Sanitizer Gel',
    description: 'Kills 99.9% of germs. With aloe and vitamin E. 8 fl oz bottle.',
    price: 3.99,
    imageIds: ['prod29-img1'],
    category: 'Personal Care & Hygiene',
  },
  {
    id: '30',
    name: 'Premium Baby Diapers',
    description: 'Soft, absorbent, and hypoallergenic diapers for your baby\'s comfort. Size 4, 120 count.',
    price: 39.99,
    imageIds: ['prod30-img1'],
    category: 'Baby Care & Essentials',
  },
  {
    id: '31',
    name: 'Professional Cricket Bat',
    description: 'High-quality English willow cricket bat for powerful shots and excellent performance.',
    price: 180.00,
    imageIds: ['prod31-img1'],
    category: 'Sports Equipment',
  },
  {
    id: '32',
    name: 'Non-Slip Yoga Mat',
    description: 'Thick, durable, and eco-friendly yoga mat for a comfortable and stable practice.',
    price: 25.50,
    imageIds: ['prod32-img1'],
    category: 'Fitness & Gym Gear',
  },
  {
    id: '33',
    name: '2-Person Camping Tent',
    description: 'Lightweight, waterproof, and easy-to-set-up tent for your outdoor adventures.',
    price: 120.00,
    imageIds: ['prod33-img1'],
    category: 'Outdoor & Camping',
  },
  {
    id: '34',
    name: 'Pro Cycling Helmet',
    description: 'Aerodynamic and ventilated cycling helmet for safety and comfort on the road.',
    price: 75.00,
    imageIds: ['prod34-img1'],
    category: 'Cycling Accessories',
  },
  {
    id: '35',
    name: 'Dumbbell Set (10kg)',
    description: 'Adjustable dumbbell set for strength training at home. Includes a pair of 10kg dumbbells.',
    price: 55.00,
    imageIds: ['prod35-img1'],
    category: 'Fitness & Gym Gear',
  }
];

const electronicsCategories = ['Phones', 'Electronic Accessories', 'Laptops', 'Other Gadgets'];
const groceryCategories = ['Staples', 'Vegetables & Fruits', 'Household Essentials', 'Packaged Foods', 'Dairy & Bakery'];
const medicinesCategories = ['Over-the-Counter', 'Health & Wellness', 'Medical Devices', 'Personal Care & Hygiene', 'Baby Care & Essentials'];
const sportsCategories = ['Sports Equipment', 'Sportswear & Shoes', 'Fitness & Gym Gear', 'Outdoor & Camping', 'Cycling Accessories'];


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
export const getProducts = async (page = 1, limit = 8, category?: string, query?: string): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    let filteredProducts = products;

    if (category) {
        const lowerCategory = category.toLowerCase();
        switch (lowerCategory) {
            case 'electronics':
                filteredProducts = products.filter(p => electronicsCategories.includes(p.category));
                break;
            case 'grocery':
                filteredProducts = products.filter(p => groceryCategories.includes(p.category));
                break;
            case 'medicines':
                filteredProducts = products.filter(p => medicinesCategories.includes(p.category));
                break;
            case 'sports':
                filteredProducts = products.filter(p => sportsCategories.includes(p.category));
                break;
            default:
                filteredProducts = products.filter(p => p.category.toLowerCase() === lowerCategory);
                break;
        }
    }
    
    if (query) {
        const lowerQuery = query.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) || 
            p.category.toLowerCase().includes(lowerQuery)
        );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    return filteredProducts.slice(start, end);
};

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const lowerCategory = category.toLowerCase();

    switch (lowerCategory) {
        case 'electronics':
            return products.filter(p => electronicsCategories.includes(p.category));
        case 'grocery':
            return products.filter(p => groceryCategories.includes(p.category));
        case 'medicines':
            return products.filter(p => medicinesCategories.includes(p.category));
        case 'sports':
            return products.filter(p => sportsCategories.includes(p.category));
        default:
            return products.filter(p => p.category.toLowerCase() === lowerCategory);
    }
};

export const getAllProducts = async (): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return products;
}

export const getAllProductsForSearch = async (): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return products;
}

export const getProductById = async (id: string): Promise<Product | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return products.find(p => p.id === id);
};

export const getProductCount = async (category?: string, query?: string): Promise<number> => {
    let filteredProducts = products;
    if (category) {
        const lowerCategory = category.toLowerCase();
        switch (lowerCategory) {
            case 'electronics':
                filteredProducts = products.filter(p => electronicsCategories.includes(p.category));
                break;
            case 'grocery':
                filteredProducts = products.filter(p => groceryCategories.includes(p.category));
                break;
            case 'medicines':
                filteredProducts = products.filter(p => medicinesCategories.includes(p.category));
                break;
            case 'sports':
                filteredProducts = products.filter(p => sportsCategories.includes(p.category));
                break;
            default:
                filteredProducts = products.filter(p => p.category.toLowerCase() === lowerCategory);
                break;
        }
    }
    if (query) {
        const lowerQuery = query.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) || 
            p.category.toLowerCase().includes(lowerQuery)
        );
    }
    return filteredProducts.length;
}

export const getOrdersByUserId = async (userId: string): Promise<Order[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    // In a real app, you'd filter by userId
    return orders;
}

export const getTrendingProducts = async (limit = 5): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return products.filter(p => p.trending).slice(0, limit);
}
