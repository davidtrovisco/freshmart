import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  stock: number;
  brand: string;
  discount?: number;
  unit: string;
  tags: string[];
  images: string[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: CartItem[];
  customer: {
    name: string;
    email: string;
    address: string;
  };
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: Product[];
  orders: Order[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  cartTotal: number;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const products: Product[] = [
    {
      id: '1',
      name: 'Organic Strawberries',
      price: 4.99,
      originalPrice: 6.99,
      image: 'https://images.unsplash.com/photo-1589533610925-1cffc309ebaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yZ2FuaWMlMjBzdHJhd2JlcnJpZXN8ZW58MXx8fHwxNzcwNDgzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Fresh, organic strawberries handpicked from local farms. Sweet, juicy, and packed with vitamins and antioxidants. Perfect for snacking, smoothies, or desserts.',
      rating: 4.8,
      reviews: 156,
      stock: 45,
      brand: 'FreshFarms',
      discount: 29,
      unit: 'per lb',
      tags: ['organic', 'fresh', 'local'],
      images: ['https://images.unsplash.com/photo-1589533610925-1cffc309ebaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yZ2FuaWMlMjBzdHJhd2JlcnJpZXN8ZW58MXx8fHwxNzcwNDgzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '2',
      name: 'Fresh Bananas',
      price: 2.49,
      image: 'https://images.unsplash.com/photo-1769530475786-6f5c9908ddac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwYmFuYW5hcyUyMGJ1bmNofGVufDF8fHx8MTc3MDQ4MzY3MXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Ripe, yellow bananas rich in potassium and natural energy. Perfect for breakfast, smoothies, or a quick snack on the go.',
      rating: 4.7,
      reviews: 203,
      stock: 120,
      brand: 'Tropical Fresh',
      unit: 'per bunch',
      tags: ['fresh', 'tropical', 'energy'],
      images: ['https://images.unsplash.com/photo-1769530475786-6f5c9908ddac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwYmFuYW5hcyUyMGJ1bmNofGVufDF8fHx8MTc3MDQ4MzY3MXww&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '3',
      name: 'Green Organic Apples',
      price: 3.99,
      originalPrice: 4.99,
      image: 'https://images.unsplash.com/photo-1760368103896-f4a6d2a5c5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG9yZ2FuaWMlMjBhcHBsZXN8ZW58MXx8fHwxNzcwNDgzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Crisp, organic green apples with a perfect balance of sweet and tart. Great for snacking, baking, or adding to salads.',
      rating: 4.9,
      reviews: 178,
      stock: 68,
      brand: 'OrganicHarvest',
      discount: 20,
      unit: 'per lb',
      tags: ['organic', 'crisp', 'local'],
      images: ['https://images.unsplash.com/photo-1760368103896-f4a6d2a5c5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG9yZ2FuaWMlMjBhcHBsZXN8ZW58MXx8fHwxNzcwNDgzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '4',
      name: 'Fresh Oranges',
      price: 5.49,
      image: 'https://images.unsplash.com/photo-1768909290022-81f4c82d8c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yYW5nZXMlMjBjaXRydXN8ZW58MXx8fHwxNzcwNDM3ODEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Juicy, sweet oranges bursting with vitamin C. Perfect for fresh juice or eating as a healthy snack.',
      rating: 4.6,
      reviews: 142,
      stock: 89,
      brand: 'CitrusFresh',
      unit: 'per 5 lbs',
      tags: ['citrus', 'vitamin-c', 'fresh'],
      images: ['https://images.unsplash.com/photo-1768909290022-81f4c82d8c40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yYW5nZXMlMjBjaXRydXN8ZW58MXx8fHwxNzcwNDM3ODEyfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '5',
      name: 'Fresh Blueberries',
      price: 6.99,
      originalPrice: 8.99,
      image: 'https://images.unsplash.com/photo-1584459853781-6e4ed51deebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlYmVycmllcyUyMGZyZXNoJTIwYmVycmllc3xlbnwxfHx8fDE3NzA0MzQxNTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Premium blueberries packed with antioxidants. Sweet, plump, and perfect for breakfast bowls, smoothies, or baking.',
      rating: 4.9,
      reviews: 234,
      stock: 52,
      brand: 'BerryBest',
      discount: 22,
      unit: 'per pint',
      tags: ['antioxidants', 'premium', 'fresh'],
      images: ['https://images.unsplash.com/photo-1584459853781-6e4ed51deebf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlYmVycmllcyUyMGZyZXNoJTIwYmVycmllc3xlbnwxfHx8fDE3NzA0MzQxNTl8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '6',
      name: 'Ripe Mango',
      price: 4.49,
      image: 'https://images.unsplash.com/photo-1734163075572-8948e799e42c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwbWFuZ28lMjB0cm9waWNhbHxlbnwxfHx8fDE3NzA0NjA5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Sweet, tropical mangoes at peak ripeness. Rich in vitamins A and C. Perfect for smoothies, salads, or enjoying fresh.',
      rating: 4.8,
      reviews: 167,
      stock: 34,
      brand: 'Tropical Fresh',
      unit: 'each',
      tags: ['tropical', 'sweet', 'vitamin-a'],
      images: ['https://images.unsplash.com/photo-1734163075572-8948e799e42c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwbWFuZ28lMjB0cm9waWNhbHxlbnwxfHx8fDE3NzA0NjA5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '7',
      name: 'Fresh Grapes',
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1707141732367-90d01fc27c9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdyYXBlcyUyMHZpbmV8ZW58MXx8fHwxNzcwNDgzNjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Crisp, seedless grapes perfect for snacking. Sweet and refreshing with a satisfying crunch.',
      rating: 4.7,
      reviews: 189,
      stock: 76,
      brand: 'VineDelights',
      unit: 'per lb',
      tags: ['seedless', 'fresh', 'sweet'],
      images: ['https://images.unsplash.com/photo-1707141732367-90d01fc27c9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGdyYXBlcyUyMHZpbmV8ZW58MXx8fHwxNzcwNDgzNjczfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '8',
      name: 'Golden Pineapple',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1756363665160-0ecfa7c3e3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwcGluZWFwcGxlJTIwdHJvcGljYWx8ZW58MXx8fHwxNzcwNDgzNjczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Sweet, juicy pineapple with tropical flavor. Rich in bromelain and vitamin C. Perfect for grilling or fresh consumption.',
      rating: 4.8,
      reviews: 145,
      stock: 41,
      brand: 'Tropical Fresh',
      unit: 'each',
      tags: ['tropical', 'sweet', 'fresh'],
      images: ['https://images.unsplash.com/photo-1756363665160-0ecfa7c3e3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXBlJTIwcGluZWFwcGxlJTIwdHJvcGljYWx8ZW58MXx8fHwxNzcwNDgzNjczfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '9',
      name: 'Fresh Tomatoes',
      price: 3.49,
      image: 'https://images.unsplash.com/photo-1700064165267-8fa68ef07167?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB0b21hdG9lcyUyMGZyZXNofGVufDF8fHx8MTc3MDQ4MzY3NHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Vegetables',
      description: 'Vine-ripened tomatoes bursting with flavor. Perfect for salads, sauces, or sandwiches. Locally grown and fresh.',
      rating: 4.7,
      reviews: 198,
      stock: 95,
      brand: 'LocalHarvest',
      unit: 'per lb',
      tags: ['vine-ripened', 'local', 'fresh'],
      images: ['https://images.unsplash.com/photo-1700064165267-8fa68ef07167?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB0b21hdG9lcyUyMGZyZXNofGVufDF8fHx8MTc3MDQ4MzY3NHww&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '10',
      name: 'Organic Carrots',
      price: 2.99,
      image: 'https://images.unsplash.com/photo-1757332914679-0906a57881e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHMlMjBvcmdhbmljfGVufDF8fHx8MTc3MDM4NDQyNnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Vegetables',
      description: 'Crunchy, sweet organic carrots rich in beta-carotene. Perfect for snacking, cooking, or juicing.',
      rating: 4.6,
      reviews: 164,
      stock: 112,
      brand: 'OrganicHarvest',
      unit: 'per bunch',
      tags: ['organic', 'crunchy', 'beta-carotene'],
      images: ['https://images.unsplash.com/photo-1757332914679-0906a57881e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHMlMjBvcmdhbmljfGVufDF8fHx8MTc3MDM4NDQyNnww&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '11',
      name: 'Fresh Broccoli',
      price: 3.29,
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGJyb2Njb2xpJTIwdmVnZXRhYmxlfGVufDF8fHx8MTc3MDQ4MzY3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Vegetables',
      description: 'Fresh, green broccoli crowns packed with vitamins and fiber. Perfect for steaming, roasting, or stir-frying.',
      rating: 4.5,
      reviews: 132,
      stock: 58,
      brand: 'GreenFields',
      unit: 'per head',
      tags: ['nutritious', 'fresh', 'green'],
      images: ['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGJyb2Njb2xpJTIwdmVnZXRhYmxlfGVufDF8fHx8MTc3MDQ4MzY3NXww&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '12',
      name: 'Fresh Cucumber',
      price: 1.99,
      image: 'https://images.unsplash.com/photo-1761755207671-d07ea4bb555c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGN1Y3VtYmVyJTIwZ3JlZW58ZW58MXx8fHwxNzcwNDgzNjc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Vegetables',
      description: 'Crisp, refreshing cucumbers perfect for salads and snacking. Hydrating and low in calories.',
      rating: 4.4,
      reviews: 147,
      stock: 87,
      brand: 'FreshFields',
      unit: 'each',
      tags: ['hydrating', 'crisp', 'fresh'],
      images: ['https://images.unsplash.com/photo-1761755207671-d07ea4bb555c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGN1Y3VtYmVyJTIwZ3JlZW58ZW58MXx8fHwxNzcwNDgzNjc1fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '13',
      name: 'Fresh Avocado',
      price: 2.79,
      originalPrice: 3.49,
      image: 'https://images.unsplash.com/photo-1741515042473-7664f850f7dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZnJlc2glMjBncmVlbnxlbnwxfHx8fDE3NzA0ODM2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Vegetables',
      description: 'Creamy, ripe avocados rich in healthy fats. Perfect for toast, guacamole, or salads.',
      rating: 4.9,
      reviews: 276,
      stock: 63,
      brand: 'TropicalPicks',
      discount: 20,
      unit: 'each',
      tags: ['healthy-fats', 'creamy', 'fresh'],
      images: ['https://images.unsplash.com/photo-1741515042473-7664f850f7dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwZnJlc2glMjBncmVlbnxlbnwxfHx8fDE3NzA0ODM2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '14',
      name: 'Fresh Watermelon',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcm1lbG9uJTIwcmVkJTIwZnJlc2h8ZW58MXx8fHwxNzcwNDgzNjc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Sweet, juicy watermelon perfect for hot summer days. Hydrating and refreshing with natural sweetness.',
      rating: 4.8,
      reviews: 221,
      stock: 28,
      brand: 'SummerFresh',
      unit: 'each',
      tags: ['summer', 'hydrating', 'sweet'],
      images: ['https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcm1lbG9uJTIwcmVkJTIwZnJlc2h8ZW58MXx8fHwxNzcwNDgzNjc2fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
    {
      id: '15',
      name: 'Fresh Kiwi',
      price: 5.49,
      image: 'https://images.unsplash.com/photo-1692066305151-95f8e9e78bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXQlMjBncmVlbnxlbnwxfHx8fDE3NzAzOTYwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'Fruits',
      description: 'Tangy, sweet kiwi fruit packed with vitamin C. Perfect for fruit salads, smoothies, or eating fresh.',
      rating: 4.6,
      reviews: 138,
      stock: 72,
      brand: 'ExoticFruits',
      unit: 'per lb',
      tags: ['vitamin-c', 'tangy', 'exotic'],
      images: ['https://images.unsplash.com/photo-1692066305151-95f8e9e78bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXQlMjBncmVlbnxlbnwxfHx8fDE3NzAzOTYwMTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    },
  ];

  const orders: Order[] = [
    {
      id: 'ORD-001',
      date: '2026-02-05',
      status: 'delivered',
      total: 45.87,
      items: [
        { product: products[0], quantity: 2 },
        { product: products[4], quantity: 1 },
      ],
      customer: {
        name: 'John Smith',
        email: 'john@example.com',
        address: '123 Main St, City, ST 12345',
      },
    },
    {
      id: 'ORD-002',
      date: '2026-02-06',
      status: 'processing',
      total: 32.45,
      items: [
        { product: products[2], quantity: 3 },
        { product: products[9], quantity: 2 },
      ],
      customer: {
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        address: '456 Oak Ave, City, ST 12346',
      },
    },
    {
      id: 'ORD-003',
      date: '2026-02-07',
      status: 'pending',
      total: 67.92,
      items: [
        { product: products[5], quantity: 4 },
        { product: products[12], quantity: 6 },
      ],
      customer: {
        name: 'Michael Brown',
        email: 'michael@example.com',
        address: '789 Pine Rd, City, ST 12347',
      },
    },
  ];

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addToWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.find((p) => p.id === product.id)) return prev;
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== productId));
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        cartTotal,
        cartCount,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
