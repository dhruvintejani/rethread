import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/FadeUp';
import { ProductCard } from '../components/product/ProductCard';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { cn } from '../utils/cn';

const RECENTLY_VIEWED_KEY = 'rethread_recently_viewed';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId || '');
  const relatedProducts = product ? getRelatedProducts(product, 4) : [];
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [sizeError, setSizeError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = product ? isWishlisted(product.id) : false;
  const recentlyViewed = useRecentlyViewed(product?.id);

  useEffect(() => {
    if (!product) return;
    setSelectedSize('');
    setSelectedColor(product.colors[0]);
    setSelectedImage(0);
    // Track recently viewed
    try {
      const saved = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY) || '[]') as string[];
      const updated = [product.id, ...saved.filter(id => id !== product.id)].slice(0, 8);
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
    } catch {}
  }, [product?.id]);

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <p className="font-serif text-4xl text-stone-300 mb-3">Product Not Found</p>
          <p className="text-stone-400 text-sm mb-6">This item may no longer be available.</p>
          <Link to="/shop" className="text-xs font-medium tracking-widest uppercase underline underline-offset-4">
            Back to Shop
          </Link>
        </div>
      </PageTransition>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addToCart(product, selectedSize, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <PageTransition>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-3">
        <nav className="flex items-center gap-2 text-xs text-stone-400 tracking-wider">
          <Link to="/" className="hover:text-stone-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-stone-900 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-stone-900 transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-stone-600 line-clamp-1">{product.name}</span>
        </nav>
      </div>

      {/* Product Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="space-y-3">
            {/* Main Image */}
            <div className="relative overflow-hidden bg-stone-100 aspect-[3/4]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                {product.isNew && (
                  <span className="bg-white text-stone-900 text-[10px] font-medium tracking-widest uppercase px-2 py-1">New</span>
                )}
                {product.isSale && product.originalPrice && (
                  <span className="bg-stone-900 text-white text-[10px] font-medium tracking-widest uppercase px-2 py-1">−{discount}%</span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative overflow-hidden aspect-square bg-stone-100 transition-all',
                      selectedImage === i ? 'ring-2 ring-stone-900 ring-offset-1' : 'opacity-60 hover:opacity-100'
                    )}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <FadeUp className="space-y-6 lg:pt-4">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">{product.brand}</p>
              <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 leading-tight mb-3">{product.name}</h1>
              
              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-2xl font-medium text-stone-900">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-stone-400 line-through">${product.originalPrice}</span>
                    <span className="text-sm text-green-600 font-medium">Save {discount}%</span>
                  </>
                )}
              </div>
            </div>

            {/* Condition */}
            <div className="flex items-center gap-3 py-3 border-y border-stone-100">
              <div className="flex items-center gap-1.5">
                <span className={cn(
                  'w-2 h-2 rounded-full',
                  product.condition === 'Excellent' ? 'bg-green-400' :
                  product.condition === 'Very Good' ? 'bg-green-300' :
                  product.condition === 'Good' ? 'bg-yellow-400' : 'bg-orange-400'
                )} />
                <span className="text-xs font-medium tracking-wider uppercase text-stone-600">{product.condition} Condition</span>
              </div>
              <span className="text-stone-200">|</span>
              {product.stock === 1 ? (
                <span className="text-xs font-medium tracking-wider uppercase text-red-500">Last Item</span>
              ) : (
                <span className="text-xs font-medium tracking-wider uppercase text-stone-400">{product.stock} Available</span>
              )}
            </div>

            {/* Color */}
            {product.colors.length > 0 && (
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone-600 mb-3">
                  Color: <span className="text-stone-900">{selectedColor}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'px-4 py-2 text-xs border transition-all',
                        selectedColor === color
                          ? 'bg-stone-900 border-stone-900 text-white'
                          : 'border-stone-200 text-stone-600 hover:border-stone-600'
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className={cn('text-xs font-medium tracking-widest uppercase', sizeError ? 'text-red-500' : 'text-stone-600')}>
                  {sizeError ? '⚠ Please select a size' : 'Size'}
                </p>
                <button className="text-xs text-stone-400 underline underline-offset-2 hover:text-stone-900 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={cn(
                      'min-w-[3rem] px-3 py-2 text-xs border font-medium transition-all',
                      selectedSize === size
                        ? 'bg-stone-900 border-stone-900 text-white'
                        : sizeError
                        ? 'border-red-300 text-stone-600 hover:border-red-500'
                        : 'border-stone-200 text-stone-600 hover:border-stone-600'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <motion.button
                onClick={handleAddToCart}
                className={cn(
                  'w-full py-4 text-xs font-medium tracking-widest uppercase transition-all duration-300',
                  addedFeedback
                    ? 'bg-green-600 text-white'
                    : 'bg-stone-900 text-white hover:bg-stone-700'
                )}
                whileTap={{ scale: 0.98 }}
              >
                {addedFeedback ? '✓ Added to Cart' : 'Add to Cart'}
              </motion.button>

              <button
                onClick={() => toggleWishlist(product)}
                className="w-full py-4 text-xs font-medium tracking-widest uppercase border border-stone-200 hover:border-stone-900 transition-colors flex items-center justify-center gap-2"
              >
                <motion.svg
                  className={cn('w-4 h-4', wishlisted ? 'text-stone-900' : 'text-stone-400')}
                  fill={wishlisted ? 'currentColor' : 'none'}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={wishlisted ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </motion.svg>
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Description */}
            <div className="pt-2 border-t border-stone-100">
              <p className="text-sm text-stone-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Details */}
            {product.details.length > 0 && (
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-stone-600 mb-3">Product Details</p>
                <ul className="space-y-1.5">
                  {product.details.map(detail => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-stone-500">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-stone-300 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Shipping Info */}
            <div className="bg-stone-50 p-4 space-y-3">
              {[
                { icon: '🚚', text: 'Free shipping on orders over $150' },
                { icon: '✓', text: 'Authenticity guaranteed' },
                { icon: '↩', text: '14-day returns accepted' },
                { icon: '♻', text: 'Each purchase reduces fashion waste' },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-sm">{item.icon}</span>
                  <p className="text-xs text-stone-500 tracking-wide">{item.text}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-stone-100">
          <FadeUp className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Your History</p>
              <h2 className="font-serif text-3xl text-stone-900">Recently Viewed</h2>
            </div>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentlyViewed.map(p => (
              <StaggerItem key={p.id}>
                <Link to={`/product/${p.id}`} className="group block">
                  <div className="aspect-[3/4] bg-stone-100 overflow-hidden mb-2">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <p className="text-xs text-stone-400">{p.brand}</p>
                  <p className="text-xs text-stone-900 line-clamp-1 mt-0.5">{p.name}</p>
                  <p className="text-xs font-medium mt-0.5">${p.price}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-stone-100 mt-12">
          <FadeUp className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">You May Also Like</p>
              <h2 className="font-serif text-3xl text-stone-900">Related Items</h2>
            </div>
            <Link to="/shop" className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 text-stone-500 hover:text-stone-900 transition-colors">
              View All
            </Link>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map(p => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      )}
    </PageTransition>
  );
};
