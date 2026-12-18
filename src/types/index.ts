export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  sizes: string[];
  colors: string[];
  condition: 'Excellent' | 'Very Good' | 'Good' | 'Fair';
  images: string[];
  description: string;
  details: string[];
  tags: string[];
  isNew?: boolean;
  isSale?: boolean;
  stock: number;
  material?: string;
  fit?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export type WishlistItem = {
  product: Product;
};

export type FilterState = {
  categories: string[];
  sizes: string[];
  brands: string[];
  colors: string[];
  conditions: string[];
  priceMin: number;
  priceMax: number;
  isNew: boolean;
  isSale: boolean;
};

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc';

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinedAt: string;
};

export type Order = {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Returned';
  items: CartItem[];
  total: number;
};

export type FAQItem = {
  question: string;
  answer: string;
};
