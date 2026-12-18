import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterState } from '../../types';
import { getAllBrands, getAllConditions } from '../../data/products';
import { cn } from '../../utils/cn';

type FilterSidebarProps = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClear: () => void;
  activeCount: number;
};

const FilterSection: React.FC<{ title: string; children: React.ReactNode; defaultOpen?: boolean }> = ({
  title,
  children,
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-stone-100 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="text-xs font-medium tracking-widest uppercase text-stone-700">{title}</span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="w-3.5 h-3.5 text-stone-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CheckboxOption: React.FC<{
  label: string;
  checked: boolean;
  onChange: () => void;
}> = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2.5 cursor-pointer group py-1">
    <div
      className={cn(
        'w-4 h-4 border flex items-center justify-center transition-all',
        checked ? 'bg-stone-900 border-stone-900' : 'border-stone-300 group-hover:border-stone-600'
      )}
      onClick={onChange}
    >
      {checked && (
        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </div>
    <span className="text-sm text-stone-600 group-hover:text-stone-900 transition-colors">{label}</span>
  </label>
);

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onChange, onClear, activeCount }) => {
  const brands = getAllBrands();
  const conditions = getAllConditions();

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '24', '25', '26', '27', '28', 'One Size'];

  const toggle = (key: keyof FilterState, value: string) => {
    const current = filters[key] as string[];
    const next = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-medium tracking-widest uppercase text-stone-900">Filter</h2>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-stone-500 hover:text-stone-900 underline underline-offset-2 transition-colors"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <FilterSection title="Category">
        {[
          { value: 'women', label: 'Women' },
          { value: 'men', label: 'Men' },
          { value: 'accessories', label: 'Accessories' },
        ].map(opt => (
          <CheckboxOption
            key={opt.value}
            label={opt.label}
            checked={filters.categories.includes(opt.value)}
            onChange={() => toggle('categories', opt.value)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map(size => (
            <button
              key={size}
              onClick={() => toggle('sizes', size)}
              className={cn(
                'px-2.5 py-1 text-xs border transition-all',
                filters.sizes.includes(size)
                  ? 'bg-stone-900 border-stone-900 text-white'
                  : 'border-stone-200 text-stone-600 hover:border-stone-600'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Brand">
        <div className="space-y-0.5 max-h-48 overflow-y-auto">
          {brands.map(brand => (
            <CheckboxOption
              key={brand}
              label={brand}
              checked={filters.brands.includes(brand)}
              onChange={() => toggle('brands', brand)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Condition">
        {conditions.map(cond => (
          <CheckboxOption
            key={cond}
            label={cond}
            checked={filters.conditions.includes(cond)}
            onChange={() => toggle('conditions', cond)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="text-[10px] text-stone-400 block mb-1">Min</label>
              <input
                type="number"
                value={filters.priceMin}
                onChange={e => onChange({ ...filters, priceMin: Number(e.target.value) })}
                min={0}
                className="w-full px-2 py-1.5 border border-stone-200 text-sm focus:outline-none focus:border-stone-600"
              />
            </div>
            <div className="flex-1">
              <label className="text-[10px] text-stone-400 block mb-1">Max</label>
              <input
                type="number"
                value={filters.priceMax}
                onChange={e => onChange({ ...filters, priceMax: Number(e.target.value) })}
                min={0}
                className="w-full px-2 py-1.5 border border-stone-200 text-sm focus:outline-none focus:border-stone-600"
              />
            </div>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Extras">
        <CheckboxOption
          label="New Arrivals"
          checked={filters.isNew}
          onChange={() => onChange({ ...filters, isNew: !filters.isNew })}
        />
        <CheckboxOption
          label="On Sale"
          checked={filters.isSale}
          onChange={() => onChange({ ...filters, isSale: !filters.isSale })}
        />
      </FilterSection>
    </div>
  );
};
