import { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProductById } from '../data/products';

const KEY = 'rethread_recently_viewed';

export const useRecentlyViewed = (excludeId?: string) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]') as string[];
      const filtered = excludeId ? saved.filter(id => id !== excludeId) : saved;
      const resolved = filtered
        .map(id => getProductById(id))
        .filter(Boolean) as Product[];
      setProducts(resolved.slice(0, 6));
    } catch {
      setProducts([]);
    }
  }, [excludeId]);

  return products;
};
