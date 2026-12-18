import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, searchQuery, searchResults, closeSearch, setQuery } = useSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeSearch]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-white/98 backdrop-blur-md"
        >
          <div className="max-w-3xl mx-auto px-6 pt-24 pb-12">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.35 }}
            >
              {/* Search Input */}
              <div className="relative border-b-2 border-stone-900 flex items-center gap-4">
                <svg className="w-5 h-5 text-stone-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search brands, categories, styles..."
                  className="flex-1 py-4 text-2xl font-serif bg-transparent outline-none placeholder-stone-300 text-stone-900"
                />
                {searchQuery && (
                  <button
                    onClick={() => setQuery('')}
                    className="text-stone-400 hover:text-stone-900 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="mt-8">
                {searchQuery.length === 0 ? (
                  <div>
                    <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Popular Searches</p>
                    <div className="flex flex-wrap gap-2">
                      {['Cashmere', 'Silk Dress', 'Denim', 'Blazer', 'Vintage', 'Leather', 'Linen'].map(term => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="px-4 py-2 border border-stone-200 text-sm text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs text-stone-400 tracking-wider mb-4">
                      {searchResults.length} result{searchResults.length !== 1 && 's'} for "{searchQuery}"
                    </p>
                    {searchResults.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="font-serif text-xl text-stone-400 mb-2">No results found</p>
                        <p className="text-sm text-stone-400">Try a different search term or browse our categories.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[50vh] overflow-y-auto pr-1">
                        {searchResults.slice(0, 9).map(product => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            onClick={closeSearch}
                            className="group flex gap-3 items-start hover:bg-stone-50 rounded p-2 transition-colors"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-14 h-16 object-cover bg-stone-100 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs text-stone-400 tracking-wider">{product.brand}</p>
                              <p className="text-sm font-medium text-stone-900 line-clamp-2 group-hover:text-stone-600 transition-colors leading-tight mt-0.5">
                                {product.name}
                              </p>
                              <p className="text-sm font-medium mt-1">${product.price}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                    {searchResults.length > 0 && (
                      <Link
                        to={`/search?q=${encodeURIComponent(searchQuery)}`}
                        onClick={closeSearch}
                        className="mt-6 block text-center text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-500 transition-colors"
                      >
                        View All {searchResults.length} Results
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Close button */}
          <button
            onClick={closeSearch}
            className="absolute top-6 right-6 p-2 text-stone-400 hover:text-stone-900 transition-colors"
            aria-label="Close search"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
