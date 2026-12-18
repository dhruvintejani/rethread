import React, { createContext, useContext, useState } from 'react';
import { Product } from '../types';
import { products } from '../data/products';

type SearchContextType = {
  isSearchOpen: boolean;
  searchQuery: string;
  searchResults: Product[];
  openSearch: () => void;
  closeSearch: () => void;
  setQuery: (q: string) => void;
};

const SearchContext = createContext<SearchContextType | null>(null);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = searchQuery.trim().length > 0
    ? products.filter(p => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q)) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q))
        );
      })
    : [];

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };
  const setQuery = (q: string) => setSearchQuery(q);

  return (
    <SearchContext.Provider value={{ isSearchOpen, searchQuery, searchResults, openSearch, closeSearch, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
};
