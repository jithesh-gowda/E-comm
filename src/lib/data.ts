import type { Product, Order } from './definitions';

const products: Product[] = [
  // Electronics
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery and comfortable fit for all-day listening.',
    price: 199.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Electronic Accessories',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MHx8fHwxNzYyNzQzMTM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzfGVufDB8fHx8MTc2MjY2MzM5NXww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    specifications: { 'Battery Life': '40 hours', 'Bluetooth': '5.0', 'Noise Cancelling': 'Active' },
    rating: 4.8,
    stock: 50,
    featured: true,
    isTrending: true,
  },
  {
    id: '3',
    name: 'Smart Watch',
    description: 'Track your fitness, receive notifications, and stay connected with this sleek smart watch. Compatible with iOS and Android.',
    price: 249.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Electronic Accessories',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzbWFydCUyMHdhdGNofGVufDB8fHx8MTc2MjcwOTQxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1633292198319-bc22bc0cb5ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YXRjaCUyMHdyaXN0fGVufDB8fHx8MTc2MjczMzE5Mnww&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    specifications: { 'Display': '1.4-inch AMOLED', 'Compatibility': 'iOS, Android', 'Water Resistance': '5 ATM' },
    rating: 4.7,
    stock: 75,
    featured: true,
    isTrending: true,
  },
  {
    id: '5',
    name: 'Bluetooth Speaker',
    description: 'Portable and powerful, this bluetooth speaker delivers crisp, clear audio wherever you go. Up to 12 hours of playtime.',
    price: 79.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Other Gadgets',
    images: ['https://images.unsplash.com/photo-1594501432907-91214bfdd928?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxibHVldG9vdGglMjBzcGVha2VyfGVufDB8fHx8MTc2Mjc0NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Playtime': '12 hours', 'Connectivity': 'Bluetooth 5.0', 'Weight': '500g' },
    rating: 4.6,
    stock: 120,
    featured: true,
    isTrending: true,
  },
  {
    id: '7',
    name: 'Digital Camera',
    description: 'Capture stunning photos and 4K video with this professional-grade digital camera. Includes a versatile 18-55mm lens.',
    price: 899.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Other Gadgets',
    images: ['https://images.unsplash.com/photo-1602209397980-9aeb268ecedb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxkaWdpdGFsJTIwY2FtZXJhfGVufDB8fHx8MTc2MjcxODEzNHww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Sensor': '24.2MP APS-C', 'Video': '4K UHD', 'Lens': '18-55mm Kit Lens' },
    rating: 4.9,
    stock: 30,
  },
  {
    id: '11',
    name: 'Quadcopter Drone',
    description: 'Explore the world from a new perspective with this easy-to-fly drone, featuring a 4K camera and intelligent flight modes.',
    price: 499.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Other Gadgets',
    images: ['https://images.unsplash.com/photo-1641661539903-3f47096b462a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxkcm9uZSUyMGZseWluZ3xlbnwwfHx8fDE3NjI3NDAxMDF8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Camera': '4K', 'Flight Time': '30 mins', 'Range': '5 km' },
    rating: 4.7,
    stock: 45,
  },
  {
    id: '13',
    name: 'Smartphone Pro',
    description: 'The latest 5G smartphone with a stunning 6.5-inch AMOLED display and a powerful 5000mAh battery.',
    price: 999.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Phones',
    images: [
        'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ],
    specifications: { 'Display': '6.5-inch AMOLED', 'Battery': '5000mAh', 'Processor': 'Snapdragon 8 Gen 2', 'RAM': '8GB', 'Storage': '128GB' },
    rating: 4.9,
    stock: 150,
    featured: true,
    isTrending: true,
  },
  {
    id: '14',
    name: 'Laptop Ultra',
    description: 'A thin and light 14-inch laptop with an Intel i7 processor, 16GB RAM, and a 512GB SSD, perfect for work and entertainment.',
    price: 1299.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Laptops',
    images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ],
    specifications: { 'Processor': 'Intel i7 12th Gen', 'Display': '14-inch FHD IPS', 'RAM': '16GB', 'Storage': '512GB SSD', 'Battery': '10-hour backup', 'OS': 'Windows 11' },
    rating: 4.8,
    stock: 80,
    isTrending: true,
  },
  {
    id: '15',
    name: 'Tablet Lite',
    description: 'A versatile 10-inch tablet for reading, browsing, and watching videos. Crisp display and long battery life.',
    price: 329.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Other Gadgets',
    images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        'https://images.unsplash.com/photo-1561154464-82e996414424?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ],
    specifications: { 'Display': '10.1-inch IPS', 'Battery': '8 hours', 'Storage': '64GB', 'OS': 'Android 12' },
    rating: 4.5,
    stock: 200,
  },
  {
    id: '16',
    name: 'Mobile Phone X',
    description: 'A powerful and sleek mobile phone with a stunning display and advanced camera features.',
    price: 799.99,
    currency: 'USD',
    category: 'Electronics',
    subcategory: 'Phones',
    images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtb2JpbGUlMjBwaG9uZXxlbnwwfHx8fDE3NjI3MDY3ODJ8MA&ixlibrb-4.1.0&q=80&w=1080'],
    specifications: { 'Display': '6.2-inch OLED', 'Camera': '48MP Triple Camera', 'Battery': '4500mAh', 'RAM': '6GB' },
    rating: 4.7,
    stock: 130,
    featured: true,
  },

  // Grocery
  {
    id: '17',
    name: 'Organic Brown Rice',
    description: 'High-quality, nutritious organic brown rice. A healthy staple for any meal.',
    price: 5.99,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Staples',
    images: ['https://images.unsplash.com/photo-1673158190671-cd4e3baffbec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxicm93biUyMHJpY2V8ZW58MHx8fHwxNzYyNzE0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '2kg', 'Type': 'Long grain', 'Brand': 'Nature\'s Best' },
    rating: 4.9,
    stock: 300,
  },
  {
    id: '18',
    name: 'All-Purpose Flour',
    description: 'Perfect for baking, cooking, and all your kitchen needs. A household essential.',
    price: 3.49,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Staples',
    images: ['https://images.unsplash.com/photo-1738717201678-412395e65b36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxmbG91ciUyMGJhZ3xlbnwwfHx8fDE3NjI2OTg1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '1kg', 'Brand': 'Baker\'s Choice', 'Shelf Life': '12 months' },
    rating: 4.7,
    stock: 500,
  },
  {
    id: '19',
    name: 'Fresh Apples (1kg)',
    description: 'Crisp and juicy apples, sourced from the best orchards. Perfect for a healthy snack.',
    price: 4.99,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Vegetables & Fruits',
    images: ['https://images.unsplash.com/photo-1601275868165-52f3460a191c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxmcmVzaCUyMGFwcGxlc3xlbnwwfHx8fDE3NjI2NTUwMjF8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '1kg', 'Variety': 'Gala', 'Origin': 'Local' },
    rating: 4.8,
    stock: 150,
  },
  {
    id: '20',
    name: 'Organic Spinach',
    description: 'Fresh organic spinach, packed with vitamins and minerals. Great for salads and cooking.',
    price: 2.99,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Vegetables & Fruits',
    images: ['https://images.unsplash.com/photo-1741515042603-70545daeb0c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxvcmdhbmljJTIwc3BpbmFjaHxlbnwwfHx8fDE3NjI3NjIwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '250g', 'Certification': 'USDA Organic', 'Brand': 'Green Fields' },
    rating: 4.9,
    stock: 200,
  },
  {
    id: '21',
    name: 'Laundry Detergent',
    description: 'Powerful and effective laundry detergent that leaves your clothes fresh and clean.',
    price: 12.99,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Household Essentials',
    images: ['https://images.unsplash.com/photo-1624372635277-283042097f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxsYXVuZHJ5JTIwZGV0ZXJnZW50fGVufDB8fHx8MTc2MjY3MzIxMXww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Volume': '2L', 'Scent': 'Fresh Linen', 'Loads': '100' },
    rating: 4.6,
    stock: 100,
  },
  {
    id: '22',
    name: 'Classic Potato Chips',
    description: 'The perfect crunchy snack for any occasion. Lightly salted and delicious.',
    price: 2.49,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Packaged Foods',
    images: ['https://images.unsplash.com/photo-1528751014936-863e6e7a319c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwb3RhdG8lMjBjaGlwc3xlbnwwfHx8fDE3NjI3NDYwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '150g', 'Brand': 'SnackCo', 'Flavor': 'Salted' },
    rating: 4.4,
    stock: 400,
  },
  {
    id: '23',
    name: 'Instant Noodles',
    description: 'A quick and easy meal for when you are short on time. Ready in minutes.',
    price: 1.29,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Packaged Foods',
    images: ['https://images.unsplash.com/photo-1681136851377-420455dd3f98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxpbnN0YW50JTIwbm9vZGxlc3xlbnwwfHx8fDE3NjI2Nzg3ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Flavor': 'Chicken', 'Weight': '85g', 'Brand': 'QuickNoods' },
    rating: 4.2,
    stock: 800,
  },
  {
    id: '24',
    name: 'Whole Milk (1L)',
    description: 'Fresh and creamy whole milk, a great source of calcium and protein.',
    price: 1.99,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Dairy & Bakery',
    images: ['https://images.unsplash.com/photo-1607292819104-c54624be6bc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxtaWxrJTIwY2FydG9ufGVufDB8fHx8MTc2MjY3MDU2N3ww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Volume': '1L', 'Type': 'Whole Milk', 'Brand': 'FarmFresh' },
    rating: 4.8,
    stock: 250,
  },
  {
    id: '25',
    name: 'Artisan Sourdough Bread',
    description: 'A delicious loaf of freshly baked artisan sourdough bread. Perfect for sandwiches or toast.',
    price: 5.49,
    currency: 'USD',
    category: 'Grocery',
    subcategory: 'Dairy & Bakery',
    images: ['https://images.unsplash.com/photo-1597604391235-a7429b4b350c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzb3VyZG91Z2glMjBicmVhZHxlbnwwfHx8fDE3NjI2NTMyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '750g', 'Type': 'Sourdough', 'Bakery': 'The Artisan Bakehouse' },
    rating: 4.9,
    stock: 50,
  },

  // Medicines
  {
    id: '26',
    name: 'Pain Reliever Tablets',
    description: 'Fast-acting relief from headaches, muscle pain, and fever. 50 count.',
    price: 7.99,
    currency: 'USD',
    category: 'Medicines',
    subcategory: 'Over-the-Counter',
    images: ['https://images.unsplash.com/photo-1629851616738-301716b5c396?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwYWluJTIwcmVsaWV2ZXJ8ZW58MHx8fHwxNzY4NTAyMjM3fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Count': '50 Tablets', 'Active Ingredient': 'Ibuprofen', 'Dosage': '200mg' },
    rating: 4.7,
    stock: 200,
  },
  {
    id: '27',
    name: 'Multivitamin Gummies',
    description: 'A daily multivitamin supplement to support overall health and wellness. 90 gummies.',
    price: 15.99,
    currency: 'USD',
    category: 'Medicines',
    subcategory: 'Health & Wellness',
    images: ['https://images.unsplash.com/photo-1600880292212-f3b145b8e9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtdWx0aXZpdGFtaW4lMjBndW1taWVzfGVufDB8fHx8MTc2ODUwMjI5M3ww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Count': '90 Gummies', 'Key Ingredients': 'Vitamins A, C, D, E, B6, B12', 'Flavor': 'Mixed Berry' },
    rating: 4.8,
    stock: 150,
  },
  {
    id: '28',
    name: 'Digital BP Monitor',
    description: 'Easy-to-use digital blood pressure monitor for accurate readings at home.',
    price: 45.99,
    currency: 'USD',
    category: 'Medicines',
    subcategory: 'Medical Devices',
    images: ['https://images.unsplash.com/photo-1620955623393-0be96a843a2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxibG9vZCUyMHByZXNzdXJlJTIwbW9uaXRvcnxlbnwwfHx8fDE3Njg1MDIzNTF8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Display': 'LCD Digital', 'Memory': '90 readings', 'Power': 'Battery/Adapter', 'Warranty': '2 years' },
    rating: 4.6,
    stock: 80,
  },
  {
    id: '29',
    name: 'Hand Sanitizer Gel',
    description: 'Kills 99.9% of germs. With aloe and vitamin E. 8 fl oz bottle.',
    price: 3.99,
    currency: 'USD',
    category: 'Medicines',
    subcategory: 'Personal Care & Hygiene',
    images: ['https://images.unsplash.com/photo-1584821499596-3d23912f8544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxoYW5kJTIwc2FuaXRpemVyfGVufDB8fHx8MTc2ODUwMjM5Nnww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Volume': '8 fl oz (236ml)', 'Active Ingredient': 'Ethyl Alcohol 70%', 'Features': 'With Aloe & Vitamin E' },
    rating: 4.7,
    stock: 500,
  },
  {
    id: '30',
    name: 'Premium Baby Diapers',
    description: 'Soft, absorbent, and hypoallergenic diapers for your baby\'s comfort. Size 4, 120 count.',
    price: 39.99,
    currency: 'USD',
    category: 'Medicines',
    subcategory: 'Baby Care & Essentials',
    images: ['https://images.unsplash.com/photo-1604334544321-b51684c483ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZGlhcGVyc3xlbnwwfHx8fDE3Njg1MDI0NDB8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Size': '4', 'Count': '120', 'Features': 'Hypoallergenic, Fragrance-Free' },
    rating: 4.9,
    stock: 100,
  },

  // Sports
  {
    id: '31',
    name: 'Professional Cricket Bat',
    description: 'High-quality English willow cricket bat for powerful shots and excellent performance.',
    price: 180.00,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Sports Equipment',
    images: ['https://images.unsplash.com/photo-1758791184255-411236a49346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwcm9mZmVzaW9uYWwlMjBjcmlja2V0JTIwYmF0fGVufDB8fHx8MTc2Mjc2MzEzN3ww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Material': 'Grade 1 English Willow', 'Weight': '1.2kg', 'Handle': 'Cane Handle', 'Grip': 'Textured Rubber' },
    rating: 4.9,
    stock: 40,
  },
  {
    id: '32',
    name: 'Non-Slip Yoga Mat',
    description: 'Thick, durable, and eco-friendly yoga mat for a comfortable and stable practice.',
    price: 25.50,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Fitness & Gym Gear',
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHwlMjB5b2dhJTIwbWF0fGVufDB8fHx8MTc2Mjc2MzMzN3ww&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Material': 'TPE (Eco-Friendly)', 'Thickness': '6mm', 'Dimensions': '72" x 24"' },
    rating: 4.8,
    stock: 150,
  },
  {
    id: '33',
    name: '2-Person Camping Tent',
    description: 'Lightweight, waterproof, and easy-to-set-up tent for your outdoor adventures.',
    price: 120.00,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Outdoor & Camping',
    images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudHxlbnwwfHx8fDE3Njg1MDI1OTN8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Capacity': '2 Person', 'Weather Resistance': 'Waterproof', 'Weight': '2.5kg' },
    rating: 4.7,
    stock: 60,
  },
  {
    id: '34',
    name: 'Pro Cycling Helmet',
    description: 'Aerodynamic and ventilated cycling helmet for safety and comfort on the road.',
    price: 75.00,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Cycling Accessories',
    images: ['https://images.unsplash.com/photo-1590093105704-fddd246ab64f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8cHJvJTIwY3ljbGluZyUyMGhlbG1ldHxlbnwwfHx8fDE3NjI3NjMwMzd8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Size': 'Medium', 'Ventilation': '22 Vents', 'Weight': '250g' },
    rating: 4.8,
    stock: 90,
  },
  {
    id: '35',
    name: 'Dumbbell Set (10kg)',
    description: 'Adjustable dumbbell set for strength training at home. Includes a pair of 10kg dumbbells.',
    price: 55.00,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Fitness & Gym Gear',
    images: ['https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxkdW1iYmVsbHMfZW58MHx8fHwxNzY4NTAyNjg3fDA&ixlib-rb-4.1.0&q=80&w=1080'],
    specifications: { 'Weight': '2 x 10kg', 'Material': 'Rubber Coated Iron', 'Color': 'Black' },
    rating: 4.9,
    stock: 70,
  },
  {
    id: '10',
    name: 'Vibrant Running Shoes',
    description: 'Achieve your personal best with these lightweight and responsive running shoes, designed for maximum comfort and performance.',
    price: 149.99,
    currency: 'USD',
    category: 'Sports',
    subcategory: 'Sportswear & Shoes',
    images: ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxydW5uaW5nJTIwc2hvZXxlbnwwfHx8fDE3NjI3MjM3MDl8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Type': 'Neutral', 'Cushioning': 'Medium', 'Weight': '280g' },
    rating: 4.7,
    stock: 110,
  },

  // Others
  {
    id: '2',
    name: 'Modern Backpack',
    description: 'A stylish and durable backpack with multiple compartments, perfect for work, travel, or daily use. Water-resistant material.',
    price: 89.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Accessories',
    images: ['https://images.unsplash.com/photo-1762343950046-b1167a2d39a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtb2Rlcm4lMjBiYWNrcGFja3xlbnwwfHx8fDE3NjI3MTAyNTV8MA&ixlibrb-4.1.0&q=80&w=1080'],
    specifications: { 'Material': 'Nylon', 'Capacity': '25L', 'Laptop Sleeve': 'Fits 15-inch' },
    rating: 4.6,
    stock: 95,
  },
  {
    id: '4',
    name: 'Electric Kettle',
    description: 'Quickly boil water with this modern stainless steel electric kettle. Features automatic shut-off and a cool-touch handle.',
    price: 49.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Home Goods',
    images: ['https://images.unsplash.com/photo-1738520420636-a1591b84723e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxlbGVjdHJpYyUyMGtldHRsZXxlbnwwfHx8fDE3NjI3NjEwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Capacity': '1.7L', 'Material': 'Stainless Steel', 'Power': '1500W' },
    rating: 4.5,
    stock: 150,
  },
  {
    id: '6',
    name: 'Ergonomic Office Chair',
    description: 'Improve your posture and comfort with this ergonomic office chair, featuring adjustable lumbar support and breathable mesh.',
    price: 349.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Furniture',
    images: ['https://images.unsplash.com/photo-1505797149-43b0069ec26b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxvZmZpY2UlMjBjaGFpcnxlbnwwfHx8fDE3NjI3MzU3Njh8MA&ixlibrb-4.1.0&q=80&w=1080'],
    specifications: { 'Material': 'Mesh', 'Support': 'Adjustable Lumbar', 'Max Weight': '120kg' },
    rating: 4.7,
    stock: 40,
  },
  {
    id: '8',
    name: 'Succulent Plant Set',
    description: 'Brighten up your space with this set of three low-maintenance succulent plants in stylish ceramic pots.',
    price: 29.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Home Decor',
    images: ['https://images.unsplash.com/photo-1686560357781-a4c9229a22e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzdWNjdWxlbnQlMjBwbGFudHN8ZW58MHx8fHwxNzYyNzYxMDAyfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Quantity': '3 Plants', 'Pot Material': 'Ceramic', 'Maintenance': 'Low' },
    rating: 4.8,
    stock: 80,
    featured: true,
  },
  {
    id: '9',
    name: 'Modern Coffee Maker',
    description: 'Brew delicious coffee at home with this programmable coffee maker. Features a thermal carafe to keep your coffee hot for hours.',
    price: 129.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Home Goods',
    images: ['https://images.unsplash.com/photo-1593369196682-6d8ec9ff3ae0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxjb2ZmZWUlMjBtYWtlcnxlbnwwfHx8fDE3NjI3MzQxNDF8MA&ixlibrb-4.1.0&q=80&w=1080'],
    specifications: { 'Capacity': '12 Cups', 'Carafe': 'Thermal', 'Programmable': 'Yes' },
    rating: 4.6,
    stock: 65,
  },
  {
    id: '12',
    name: 'Insulated Water Bottle',
    description: 'Keep your drinks cold for 24 hours or hot for 12 with this durable stainless steel insulated water bottle. BPA-free.',
    price: 34.99,
    currency: 'USD',
    category: 'More',
    subcategory: 'Accessories',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3YXRlciUyMGJvdHRsZXxlbnwwfHx8fDE3NjI2NTYxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    specifications: { 'Capacity': '32 oz', 'Material': 'Stainless Steel', 'Insulation': 'Double Wall' },
    rating: 4.9,
    stock: 200,
  }
];


const electronicsCategories = ['Phones', 'Electronic Accessories', 'Laptops', 'Other Gadgets'];
const groceryCategories = ['Staples', 'Vegetables & Fruits', 'Household Essentials', 'Packaged Foods', 'Dairy & Bakery'];
const medicinesCategories = ['Over-the-Counter', 'Health & Wellness', 'Medical Devices', 'Personal Care & Hygiene', 'Baby Care & Essentials'];
const sportsCategories = ['Sports Equipment', 'Sportswear & Shoes', 'Fitness & Gym Gear', 'Outdoor & Camping', 'Cycling Accessories'];
const moreCategories = ['Accessories', 'Home Goods', 'Furniture', 'Home Decor'];


const orders: Order[] = [
    {
        id: 'ORD-001',
        date: '2023-10-26',
        status: 'Delivered',
        total: 289.98,
        items: [
            { id: '1', name: 'Wireless Headphones', price: 199.99, quantity: 1, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3aXJlbGVzcyUyMGhlYWRwaG9uZXN8ZW58MHx8fHwxNzYyNzQzMTM3fDA&ixlib=rb-4.1.0&q=80&w=1080' },
            { id: '2', name: 'Modern Backpack', price: 89.99, quantity: 1, image: 'https://images.unsplash.com/photo-1762343950046-b1167a2d39a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtb2Rlcm4lMjBiYWNrcGFja3xlbnwwfHx8fDE3NjI3MTAyNTV8MA&ixlibrb-4.1.0&q=80&w=1080' },
        ],
    },
    {
        id: 'ORD-002',
        date: '2023-11-15',
        status: 'Shipped',
        total: 249.99,
        items: [
            { id: '3', name: 'Smart Watch', price: 249.99, quantity: 1, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzbWFydCUyMHdhdGNofGVufDB8fHx8MTc2MjcwOTQxN3ww&ixlib=rb-4.1.0&q=80&w=1080' },
        ],
    },
    {
        id: 'ORD-003',
        date: '2024-01-02',
        status: 'Pending',
        total: 109.98,
        items: [
            { id: '4', name: 'Electric Kettle', price: 49.99, quantity: 1, image: 'https://images.unsplash.com/photo-1738520420636-a1591b84723e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxlbGVjdHJpYyUyMGtldHRsZXxlbnwwfHx8fDE3NjI3NjEwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080' },
            { id: '5', name: 'Bluetooth Speaker', price: 79.99, quantity: 1, image: 'https://images.unsplash.com/photo-1594501432907-91214bfdd928?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxibHVldG9vdGglMjBzcGVha2VyfGVufDB8fHx8MTc2Mjc0NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080' },
        ],
    },
];

// Simulate API calls
export const getProducts = async (page = 1, limit = 8, category?: string, query?: string): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    let filteredProducts = products;

    if (category) {
        const lowerCategory = category.toLowerCase();
        let categoriesToFilter: string[] = [];
        switch (lowerCategory) {
            case 'electronics':
                categoriesToFilter = electronicsCategories;
                break;
            case 'grocery':
                categoriesToFilter = groceryCategories;
                break;
            case 'medicines':
                categoriesToFilter = medicinesCategories;
                break;
            case 'sports':
                categoriesToFilter = sportsCategories;
                break;
            case 'more':
                categoriesToFilter = moreCategories;
                break;
            default:
                // This will handle specific subcategory pages
                categoriesToFilter = [category];
                break;
        }

        if (categoriesToFilter.length > 1) { // It's a main category
            filteredProducts = products.filter(p => categoriesToFilter.map(c => c.toLowerCase()).includes(p.category.toLowerCase()));
        } else { // It's a sub-category or a direct match
            filteredProducts = products.filter(p => p.category.toLowerCase() === lowerCategory);
        }
    }
    
    if (query) {
        const lowerQuery = query.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(lowerQuery) || 
            p.category.toLowerCase().includes(lowerQuery) ||
            p.subcategory.toLowerCase().includes(lowerQuery)
        );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    return filteredProducts.slice(start, end);
};

export const getProductsByCategory = async (category: string): Promise<Product[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const lowerCategory = category.toLowerCase();

    let categoriesToFilter: string[] = [];
    switch (lowerCategory) {
        case 'electronics':
            categoriesToFilter = electronicsCategories;
            break;
        case 'grocery':
            categoriesToFilter = groceryCategories;
            break;
        case 'medicines':
            categoriesToFilter = medicinesCategories;
            break;
        case 'sports':
            categoriesToFilter = sportsCategories;
            break;
        case 'more':
            categoriesToFilter = moreCategories;
            break;
        default:
             // This will handle specific subcategory pages
            return products.filter(p => p.category.toLowerCase() === lowerCategory);
    }
    return products.filter(p => categoriesToFilter.map(c => c.toLowerCase()).includes(p.category.toLowerCase()));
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
         let categoriesToFilter: string[] = [];
        switch (lowerCategory) {
            case 'electronics':
                categoriesToFilter = electronicsCategories;
                break;
            case 'grocery':
                categoriesToFilter = groceryCategories;
                break;
            case 'medicines':
                categoriesToFilter = medicinesCategories;
                break;
            case 'sports':
                categoriesToFilter = sportsCategories;
                break;
            case 'more':
                categoriesToFilter = moreCategories;
                break;
            default:
                categoriesToFilter = [category];
                break;
        }
         if (categoriesToFilter.length > 1) { // It's a main category
            filteredProducts = products.filter(p => categoriesToFilter.map(c => c.toLowerCase()).includes(p.category.toLowerCase()));
        } else { // It's a sub-category or a direct match
            filteredProducts = products.filter(p => p.category.toLowerCase() === lowerCategory);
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
    return products.filter(p => p.isTrending).slice(0, limit);
}
