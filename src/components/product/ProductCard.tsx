import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../../types';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { cn } from '../../utils/cn';

type ProductCardProps = {
  product: Product;
  className?: string;
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const [quickAdded, setQuickAdded] = useState(false);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();
  const wishlisted = isWishlisted(product.id);

  const handleHoverEnter = () => {
    setIsHovered(true);
    if (product.images.length > 1) setImgIndex(1);
  };

  const handleHoverLeave = () => {
    setIsHovered(false);
    setImgIndex(0);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const size = product.sizes[0];
    const color = product.colors[0];
    addToCart(product, size, color);
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      className={cn('group relative', className)}
      onHoverStart={handleHoverEnter}
      onHoverEnd={handleHoverLeave}
    >
      <Link to={`/product/${product.id}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-stone-100" style={{ aspectRatio: '3/4' }}>
          {/* Images with transition */}
          <div className="relative w-full h-full">
            <motion.img
              src={product.images[0]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              animate={{ opacity: imgIndex === 0 ? 1 : 0, scale: isHovered ? 1.04 : 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              loading="lazy"
            />
            {product.images.length > 1 && (
              <motion.img
                src={product.images[1]}
                alt={`${product.name} alternate view`}
                className="absolute inset-0 w-full h-full object-cover"
                animate={{ opacity: imgIndex === 1 ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                loading="lazy"
              />
            )}
          </div>

          {/* Dark overlay on hover */}
          <motion.div
            className="absolute inset-0 bg-black pointer-events-none"
            animate={{ opacity: isHovered ? 0.08 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white text-stone-900 text-[9px] font-semibold tracking-widest uppercase px-2 py-1"
              >
                New
              </motion.span>
            )}
            {product.isSale && product.originalPrice && (
              <span className="bg-stone-900 text-white text-[9px] font-semibold tracking-widest uppercase px-2 py-1">
                −{discount}%
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <motion.button
            onClick={handleWishlist}
            className={cn(
              'absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/90 z-10 shadow-sm',
              'opacity-0 group-hover:opacity-100 transition-opacity duration-200',
              'sm:opacity-100', // Always visible on mobile/touch
            )}
            whileTap={{ scale: 0.85 }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <motion.svg
              className={cn('w-4 h-4', wishlisted ? 'text-stone-900' : 'text-stone-400')}
              fill={wishlisted ? 'currentColor' : 'none'}
              viewBox="0 0 24 24"
              stroke="currentColor"
              animate={wishlisted ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </motion.svg>
          </motion.button>

          {/* Quick Add - slides up on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.button
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleQuickAdd}
                className={cn(
                  'absolute bottom-0 left-0 right-0 py-3 text-[10px] font-semibold tracking-widest uppercase transition-colors duration-200 z-10',
                  quickAdded
                    ? 'bg-stone-700 text-white'
                    : 'bg-white/95 text-stone-900 hover:bg-stone-900 hover:text-white'
                )}
              >
                {quickAdded ? '✓ Added' : 'Quick Add'}
              </motion.button>
            )}
          </AnimatePresence>

          {/* Last item badge */}
          {product.stock === 1 && !isHovered && (
            <div className="absolute bottom-3 left-3 right-3 text-center">
              <span className="text-[9px] font-medium tracking-widest text-stone-500 bg-white/90 px-2 py-1">
                LAST ONE
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pt-3 space-y-0.5">
          <p className="text-[10px] font-medium tracking-widest uppercase text-stone-400">{product.brand}</p>
          <h3 className="text-sm font-medium text-stone-900 leading-snug line-clamp-1 group-hover:text-stone-600 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-sm font-medium text-stone-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className={cn(
              'w-1.5 h-1.5 rounded-full flex-shrink-0',
              product.condition === 'Excellent' ? 'bg-green-400' :
              product.condition === 'Very Good' ? 'bg-green-300' :
              product.condition === 'Good' ? 'bg-yellow-400' : 'bg-orange-400'
            )} />
            <span className="text-[10px] tracking-wider text-stone-400">{product.condition}</span>
            {product.sizes.length > 0 && (
              <>
                <span className="text-stone-200 text-xs">·</span>
                <span className="text-[10px] tracking-wider text-stone-400">{product.sizes.length} size{product.sizes.length > 1 ? 's' : ''}</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
