import { useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { ProductCard } from '../components/product/ProductCard';
import { products } from '../data/products';
import { useSearch } from '../context/SearchContext';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { openSearch } = useSearch();
  const q = searchParams.get('q') || '';

  const results = useMemo(() => {
    if (!q.trim()) return [];
    return products.filter(p => {
      const query = q.toLowerCase();
      return (
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query)) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(query))
      );
    });
  }, [q]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeUp>
          <div className="mb-10">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Search Results</p>
            <h1 className="font-serif text-4xl text-stone-900 mb-2">
              {q ? `"${q}"` : 'Search'}
            </h1>
            <p className="text-stone-400 text-sm">
              {q ? `${results.length} result${results.length !== 1 ? 's' : ''} found` : 'Enter a search term to find products'}
            </p>
          </div>
        </FadeUp>

        <div className="mb-8">
          <button
            onClick={openSearch}
            className="flex items-center gap-3 w-full max-w-lg border-b-2 border-stone-900 py-3 text-left"
          >
            <svg className="w-4 h-4 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-stone-400 text-sm">{q || 'Search products...'}</span>
          </button>
        </div>

        {!q ? (
          <div className="text-center py-20">
            <p className="font-serif text-3xl text-stone-300 mb-4">What are you looking for?</p>
            <button
              onClick={openSearch}
              className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-500 transition-colors"
            >
              Open Search
            </button>
          </div>
        ) : results.length === 0 ? (
          <FadeUp className="text-center py-20">
            <p className="font-serif text-3xl text-stone-300 mb-3">No results for "{q}"</p>
            <p className="text-stone-400 text-sm mb-6">Try different keywords or browse by category.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Women', 'Men', 'Dresses', 'Outerwear', 'Accessories'].map(term => (
                <a
                  key={term}
                  href={`/search?q=${encodeURIComponent(term.toLowerCase())}`}
                  className="px-4 py-2 border border-stone-200 text-sm text-stone-600 hover:border-stone-900 hover:text-stone-900 transition-colors"
                >
                  {term}
                </a>
              ))}
            </div>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {results.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
};
