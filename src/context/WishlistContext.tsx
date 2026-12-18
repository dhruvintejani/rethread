import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { Product } from '../types';

type WishlistState = {
  items: Product[];
};

type WishlistAction =
  | { type: 'ADD'; payload: Product }
  | { type: 'REMOVE'; payload: string }
  | { type: 'LOAD'; payload: Product[] };

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD':
      if (state.items.find(p => p.id === action.payload.id)) return state;
      return { items: [...state.items, action.payload] };
    case 'REMOVE':
      return { items: state.items.filter(p => p.id !== action.payload) };
    case 'LOAD':
      return { items: action.payload };
    default:
      return state;
  }
};

type WishlistContextType = {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (product: Product) => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rethread_wishlist');
      if (saved) dispatch({ type: 'LOAD', payload: JSON.parse(saved) });
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem('rethread_wishlist', JSON.stringify(state.items));
  }, [state.items]);

  const addToWishlist = (product: Product) => dispatch({ type: 'ADD', payload: product });
  const removeFromWishlist = (id: string) => dispatch({ type: 'REMOVE', payload: id });
  const isWishlisted = (id: string) => state.items.some(p => p.id === id);
  const toggleWishlist = (product: Product) => {
    if (isWishlisted(product.id)) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <WishlistContext.Provider value={{ items: state.items, addToWishlist, removeFromWishlist, isWishlisted, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
