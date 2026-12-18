import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useSearch } from '../../context/SearchContext';
import { cn } from '../../utils/cn';

const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Sale', href: '/sale' },
  { label: 'About', href: '/about' },
];

const categoryLinks = [
  { label: 'Women', href: '/category/women' },
  { label: 'Men', href: '/category/men' },
  { label: 'Dresses', href: '/category/dresses' },
  { label: 'Tops', href: '/category/tops' },
  { label: 'Bottoms', href: '/category/bottoms' },
  { label: 'Outerwear', href: '/category/outerwear' },
  { label: 'Accessories', href: '/category/accessories' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, openCart } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { openSearch } = useSearch();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setShopDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-stone-900 text-white text-center py-2 px-4 text-xs tracking-widest uppercase">
        Free shipping on orders over $150 · Authenticated Pre-loved Fashion
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled || !isHomePage
            ? 'bg-white/95 backdrop-blur-sm border-b border-stone-100 shadow-sm'
            : 'bg-white/95 backdrop-blur-sm border-b border-stone-100'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[70px]">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 -ml-2 text-stone-700 hover:text-stone-900 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="w-6 flex flex-col gap-1.5">
                <motion.span
                  animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="block h-px w-full bg-current origin-center transition-all"
                />
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-px w-full bg-current"
                />
                <motion.span
                  animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="block h-px w-full bg-current origin-center transition-all"
                />
              </div>
            </button>

            {/* Desktop Nav - Left */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map(link => (
                link.label === 'Shop' ? (
                  <div key={link.label} ref={dropdownRef} className="relative">
                    <button
                      className={cn(
                        'flex items-center gap-1 text-xs font-medium tracking-widest uppercase transition-colors hover:text-stone-500',
                        location.pathname.startsWith('/shop') || location.pathname.startsWith('/category')
                          ? 'text-stone-900'
                          : 'text-stone-600'
                      )}
                      onMouseEnter={() => setShopDropdownOpen(true)}
                      onClick={() => navigate('/shop')}
                    >
                      {link.label}
                      <svg className={cn('w-3 h-3 transition-transform', shopDropdownOpen && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <AnimatePresence>
                      {shopDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full mt-2 w-48 bg-white border border-stone-100 shadow-lg py-2"
                          onMouseLeave={() => setShopDropdownOpen(false)}
                        >
                          {categoryLinks.map(cat => (
                            <Link
                              key={cat.href}
                              to={cat.href}
                              className="block px-4 py-2 text-xs tracking-widest uppercase text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors"
                            >
                              {cat.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={cn(
                      'text-xs font-medium tracking-widest uppercase transition-colors hover:text-stone-500 relative group',
                      location.pathname === link.href ? 'text-stone-900' : 'text-stone-600'
                    )}
                  >
                    {link.label}
                    {link.label === 'Sale' && (
                      <span className="ml-1 text-red-500">●</span>
                    )}
                    <span className={cn(
                      'absolute -bottom-0.5 left-0 w-0 h-px bg-stone-900 transition-all group-hover:w-full',
                      location.pathname === link.href && 'w-full'
                    )} />
                  </Link>
                )
              ))}
            </nav>

            {/* Logo - Center */}
            <Link
              to="/"
              className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:mx-auto"
            >
              <span className="font-serif text-xl lg:text-2xl font-medium tracking-tight text-stone-900">
                ReThread
              </span>
            </Link>

            {/* Actions - Right */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* Search */}
              <button
                onClick={openSearch}
                className="p-2 text-stone-600 hover:text-stone-900 transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Account */}
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="hidden sm:flex p-2 text-stone-600 hover:text-stone-900 transition-colors"
                aria-label="Account"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative"
                aria-label="Wishlist"
              >
                <svg className="w-5 h-5" fill={wishlistItems.length > 0 ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlistItems.length > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-stone-900 text-white text-[9px] rounded-full flex items-center justify-center font-medium">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="p-2 text-stone-600 hover:text-stone-900 transition-colors relative"
                aria-label="Cart"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-stone-900 text-white text-[9px] rounded-full flex items-center justify-center font-medium"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-white border-t border-stone-100"
            >
              <div className="px-6 py-6 space-y-1">
                <p className="text-[10px] font-medium tracking-widest uppercase text-stone-400 mb-4">Menu</p>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.href}
                      className="block py-2 text-lg font-serif text-stone-800 hover:text-stone-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-4 border-t border-stone-100">
                  <p className="text-[10px] font-medium tracking-widest uppercase text-stone-400 mb-3">Categories</p>
                  {categoryLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.04 }}
                    >
                      <Link
                        to={link.href}
                        className="block py-1.5 text-sm text-stone-600 hover:text-stone-900 tracking-wider uppercase transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="pt-4 border-t border-stone-100 flex gap-6">
                  <Link to={isAuthenticated ? '/account' : '/login'} className="text-xs tracking-widest uppercase text-stone-600 hover:text-stone-900 transition-colors">
                    Account
                  </Link>
                  <Link to="/wishlist" className="text-xs tracking-widest uppercase text-stone-600 hover:text-stone-900 transition-colors">
                    Wishlist
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
