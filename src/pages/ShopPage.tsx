import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { ProductCard } from '../components/product/ProductCard';
import { FilterSidebar } from '../components/filters/FilterSidebar';
import { products } from '../data/products';
import { FilterState, SortOption } from '../types';
import { cn } from '../utils/cn';

const defaultFilters: FilterState = {
  categories: [],
  sizes: [],
  brands: [],
  colors: [],
  conditions: [],
  priceMin: 0,
  priceMax: 1000,
  isNew: false,
  isSale: false,
};

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A–Z' },
  { value: 'name-desc', label: 'Name: Z–A' },
];

type ShopPageProps = {
  categoryFilter?: string;
  subcategoryFilter?: string;
  onlyNew?: boolean;
  onlySale?: boolean;
  title?: string;
  subtitle?: string;
};

export const ShopPage: React.FC<ShopPageProps> = ({
  categoryFilter,
  subcategoryFilter,
  onlyNew,
  onlySale,
  title,
  subtitle,
}) => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sort, setSort] = useState<SortOption>('featured');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'wide'>('grid');

  const filtered = useMemo(() => {
    let result = [...products];

    // Apply page-level filters
    if (categoryFilter) {
      if (['dresses', 'tops', 'bottoms', 'outerwear', 'bags', 'scarves', 'belts'].includes(categoryFilter)) {
        result = result.filter(p => p.subcategory === categoryFilter);
      } else {
        result = result.filter(p => p.category === categoryFilter);
      }
    }
    if (subcategoryFilter) result = result.filter(p => p.subcategory === subcategoryFilter);
    if (onlyNew) result = result.filter(p => p.isNew);
    if (onlySale) result = result.filter(p => p.isSale);

    // User filters
    if (filters.categories.length > 0) result = result.filter(p => filters.categories.includes(p.category));
    if (filters.sizes.length > 0) result = result.filter(p => p.sizes.some(s => filters.sizes.includes(s)));
    if (filters.brands.length > 0) result = result.filter(p => filters.brands.includes(p.brand));
    if (filters.conditions.length > 0) result = result.filter(p => filters.conditions.includes(p.condition));
    if (filters.isNew) result = result.filter(p => p.isNew);
    if (filters.isSale) result = result.filter(p => p.isSale);
    result = result.filter(p => p.price >= filters.priceMin && p.price <= filters.priceMax);

    // Sort
    switch (sort) {
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'name-asc': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name)); break;
      default: break;
    }

    return result;
  }, [filters, sort, categoryFilter, subcategoryFilter, onlyNew, onlySale]);

  const activeFilterCount = [
    filters.categories.length,
    filters.sizes.length,
    filters.brands.length,
    filters.conditions.length,
    filters.isNew ? 1 : 0,
    filters.isSale ? 1 : 0,
    filters.priceMin > 0 || filters.priceMax < 1000 ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const clearFilters = () => setFilters(defaultFilters);

  const pageTitle = title || (categoryFilter
    ? categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)
    : 'All Products');

  return (
    <PageTransition>
      {/* Page Header */}
      <div className="border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">
              {subtitle || 'Shop'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-stone-900">{pageTitle}</h1>
          </FadeUp>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            {/* Mobile filter button */}
            <button
              onClick={() => setFilterDrawerOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-stone-200 px-4 py-2 text-xs font-medium tracking-widest uppercase hover:border-stone-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
            <p className="text-sm text-stone-400">
              <span className="text-stone-900 font-medium">{filtered.length}</span> items
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value as SortOption)}
              className="text-xs font-medium tracking-wider border-0 border-b border-stone-300 pb-1 bg-transparent focus:outline-none focus:border-stone-900 cursor-pointer"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* View mode */}
            <div className="hidden sm:flex gap-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn('p-1.5 transition-colors', viewMode === 'grid' ? 'text-stone-900' : 'text-stone-300 hover:text-stone-600')}
                aria-label="Grid view"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('wide')}
                className={cn('p-1.5 transition-colors', viewMode === 'wide' ? 'text-stone-900' : 'text-stone-300 hover:text-stone-600')}
                aria-label="Wide view"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h8v11H3zM13 3h8v11h-8zM3 17h18v4H3z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.categories.map(c => (
              <FilterTag key={c} label={c} onRemove={() => setFilters(f => ({ ...f, categories: f.categories.filter(v => v !== c) }))} />
            ))}
            {filters.sizes.map(s => (
              <FilterTag key={s} label={s} onRemove={() => setFilters(f => ({ ...f, sizes: f.sizes.filter(v => v !== s) }))} />
            ))}
            {filters.brands.map(b => (
              <FilterTag key={b} label={b} onRemove={() => setFilters(f => ({ ...f, brands: f.brands.filter(v => v !== b) }))} />
            ))}
            {filters.conditions.map(c => (
              <FilterTag key={c} label={c} onRemove={() => setFilters(f => ({ ...f, conditions: f.conditions.filter(v => v !== c) }))} />
            ))}
            {filters.isNew && <FilterTag label="New Arrivals" onRemove={() => setFilters(f => ({ ...f, isNew: false }))} />}
            {filters.isSale && <FilterTag label="On Sale" onRemove={() => setFilters(f => ({ ...f, isSale: false }))} />}
            <button
              onClick={clearFilters}
              className="text-xs text-stone-500 hover:text-stone-900 underline underline-offset-2 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-10">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-52 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onClear={clearFilters}
                activeCount={activeFilterCount}
              />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <FadeUp className="text-center py-24">
                <p className="font-serif text-3xl text-stone-300 mb-3">No items found</p>
                <p className="text-stone-400 text-sm mb-6">Try adjusting your filters.</p>
                <button
                  onClick={clearFilters}
                  className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-500 transition-colors"
                >
                  Clear Filters
                </button>
              </FadeUp>
            ) : (
              <motion.div
                layout
                className={cn(
                  'grid gap-4 sm:gap-6',
                  viewMode === 'grid'
                    ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                )}
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.3) }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setFilterDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 h-full w-80 bg-white z-50 overflow-y-auto"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
                <h2 className="text-xs font-medium tracking-widest uppercase">Filters</h2>
                <button
                  onClick={() => setFilterDrawerOpen(false)}
                  className="p-2 text-stone-400 hover:text-stone-900 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="px-6 py-4">
                <FilterSidebar
                  filters={filters}
                  onChange={setFilters}
                  onClear={clearFilters}
                  activeCount={activeFilterCount}
                />
              </div>
              <div className="sticky bottom-0 bg-white border-t border-stone-100 p-4">
                <button
                  onClick={() => setFilterDrawerOpen(false)}
                  className="w-full bg-stone-900 text-white text-xs font-medium tracking-widest uppercase py-4 hover:bg-stone-700 transition-colors"
                >
                  View {filtered.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

const FilterTag: React.FC<{ label: string; onRemove: () => void }> = ({ label, onRemove }) => (
  <span className="flex items-center gap-1.5 px-3 py-1 bg-stone-100 text-xs font-medium text-stone-700">
    {label}
    <button onClick={onRemove} className="text-stone-400 hover:text-stone-900 transition-colors ml-0.5">
      ×
    </button>
  </span>
);
