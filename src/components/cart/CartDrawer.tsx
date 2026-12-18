import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useEffect } from 'react';

export const CartDrawer: React.FC = () => {
  const { state, closeCart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { isOpen, items } = state;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
              <div>
                <h2 className="font-serif text-lg">Your Cart</h2>
                <p className="text-xs text-stone-400 tracking-wider">
                  {items.length === 0 ? 'Empty' : `${items.reduce((s, i) => s + i.quantity, 0)} items`}
                </p>
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-stone-400 hover:text-stone-900 transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <svg className="w-16 h-16 text-stone-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <h3 className="font-serif text-xl mb-2">Your cart is empty</h3>
                  <p className="text-stone-400 text-sm mb-6">Start adding some pre-loved pieces.</p>
                  <button
                    onClick={closeCart}
                    className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-500 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.li
                        key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4"
                      >
                        <Link
                          to={`/product/${item.product.id}`}
                          onClick={closeCart}
                          className="flex-shrink-0"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-20 h-24 object-cover bg-stone-100"
                            loading="lazy"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-medium tracking-wider uppercase text-stone-400">{item.product.brand}</p>
                              <Link
                                to={`/product/${item.product.id}`}
                                onClick={closeCart}
                                className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors line-clamp-1 mt-0.5"
                              >
                                {item.product.name}
                              </Link>
                              <div className="flex gap-3 mt-1">
                                <p className="text-xs text-stone-500">Size: {item.selectedSize}</p>
                                <p className="text-xs text-stone-500">Color: {item.selectedColor}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                              className="p-1 text-stone-300 hover:text-red-400 transition-colors flex-shrink-0"
                              aria-label="Remove item"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-stone-200">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors text-sm"
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors text-sm"
                                disabled={item.quantity >= item.product.stock}
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                            <p className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-stone-100 px-6 py-6 space-y-4">
                {/* Free shipping progress */}
                {cartTotal < 150 && (
                  <div>
                    <div className="flex justify-between text-xs text-stone-400 mb-1.5">
                      <span>Free shipping progress</span>
                      <span>${(150 - cartTotal).toFixed(2)} away</span>
                    </div>
                    <div className="h-0.5 bg-stone-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-stone-900 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((cartTotal / 150) * 100, 100)}%` }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  </div>
                )}
                {cartTotal >= 150 && (
                  <p className="text-xs text-green-600 font-medium">✓ You've unlocked free shipping!</p>
                )}

                <div className="flex justify-between items-center">
                  <span className="text-sm text-stone-500">Subtotal</span>
                  <span className="text-sm font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-stone-500">Shipping</span>
                  <span className="text-sm text-stone-500">{cartTotal >= 150 ? 'Free' : '$8.00'}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                  <span className="font-medium">Total</span>
                  <span className="font-medium">${(cartTotal + (cartTotal >= 150 ? 0 : 8)).toFixed(2)}</span>
                </div>
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="block w-full bg-stone-900 text-white text-xs font-medium tracking-widest uppercase py-4 text-center hover:bg-stone-700 transition-colors"
                >
                  View Cart
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full text-center text-xs font-medium tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors py-1"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
