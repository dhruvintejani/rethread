import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/FadeUp';
import { ProductCard } from '../components/product/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

export const WishlistPage: React.FC = () => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (productId: string) => {
    const product = items.find(p => p.id === productId);
    if (!product) return;
    addToCart(product, product.sizes[0], product.colors[0]);
    removeFromWishlist(productId);
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeUp>
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Your Saved Items</p>
              <h1 className="font-serif text-4xl text-stone-900">Wishlist</h1>
            </div>
            <p className="text-sm text-stone-400">
              <span className="text-stone-900 font-medium">{items.length}</span> items saved
            </p>
          </div>
        </FadeUp>

        {items.length === 0 ? (
          <FadeUp className="text-center py-24">
            <motion.svg
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 text-stone-200 mx-auto mb-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </motion.svg>
            <h2 className="font-serif text-3xl text-stone-400 mb-3">Your wishlist is empty</h2>
            <p className="text-stone-400 text-sm mb-8">Save items you love to come back to them later.</p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
            >
              Browse Collection
            </Link>
          </FadeUp>
        ) : (
          <>
            <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              <AnimatePresence>
                {items.map(product => (
                  <StaggerItem key={product.id}>
                    <div className="group relative">
                      <ProductCard product={product} />
                      <motion.button
                        initial={{ opacity: 0, y: 4 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="mt-2 w-full border border-stone-200 text-xs font-medium tracking-widest uppercase py-2 text-stone-600 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all"
                        onClick={() => handleMoveToCart(product.id)}
                      >
                        Move to Cart
                      </motion.button>
                    </div>
                  </StaggerItem>
                ))}
              </AnimatePresence>
            </StaggerContainer>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-100 pt-8">
              <Link
                to="/shop"
                className="text-xs font-medium tracking-widest uppercase text-stone-500 hover:text-stone-900 underline underline-offset-4 transition-colors"
              >
                Continue Shopping
              </Link>
              <button
                onClick={() => {
                  items.forEach(product => addToCart(product, product.sizes[0], product.colors[0]));
                  items.forEach(product => removeFromWishlist(product.id));
                }}
                className="bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
              >
                Move All to Cart
              </button>
            </div>
          </>
        )}
      </div>
    </PageTransition>
  );
};
