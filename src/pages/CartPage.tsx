import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { useCart } from '../context/CartContext';

export const CartPage: React.FC = () => {
  const { state, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const { items } = state;

  const shipping = cartTotal >= 150 ? 0 : 8;
  const total = cartTotal + shipping;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeUp>
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Your Selection</p>
              <h1 className="font-serif text-4xl text-stone-900">Shopping Cart</h1>
            </div>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-stone-400 hover:text-stone-900 underline underline-offset-2 transition-colors"
              >
                Clear Cart
              </button>
            )}
          </div>
        </FadeUp>

        {items.length === 0 ? (
          <FadeUp className="text-center py-24">
            <svg className="w-20 h-20 text-stone-200 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="font-serif text-3xl text-stone-400 mb-3">Your cart is empty</h2>
            <p className="text-stone-400 text-sm mb-8">Discover our curated collection of pre-loved fashion.</p>
            <Link
              to="/shop"
              className="inline-flex items-center bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
            >
              Start Shopping
            </Link>
          </FadeUp>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-3 border-b border-stone-100 text-[10px] font-medium tracking-widest uppercase text-stone-400">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Size</div>
                <div className="col-span-2 text-center">Qty</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <ul className="divide-y divide-stone-100">
                <AnimatePresence>
                  {items.map(item => (
                    <motion.li
                      key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="py-6"
                    >
                      <div className="flex gap-5 md:grid md:grid-cols-12 md:gap-4 md:items-center">
                        {/* Image + Name */}
                        <div className="md:col-span-6 flex gap-4 min-w-0">
                          <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-20 h-24 md:w-24 md:h-28 object-cover bg-stone-100"
                              loading="lazy"
                            />
                          </Link>
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium tracking-widest uppercase text-stone-400">{item.product.brand}</p>
                            <Link to={`/product/${item.product.id}`} className="text-sm font-medium text-stone-900 hover:text-stone-600 transition-colors mt-0.5 block line-clamp-2 leading-snug">
                              {item.product.name}
                            </Link>
                            <p className="text-xs text-stone-400 mt-1">Color: {item.selectedColor}</p>
                            <p className="text-xs text-stone-400">Condition: {item.product.condition}</p>
                            <p className="text-sm font-medium mt-2 md:hidden">${item.product.price}</p>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                              className="text-xs text-stone-400 hover:text-red-500 transition-colors mt-2 underline underline-offset-2"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Size */}
                        <div className="hidden md:flex md:col-span-2 justify-center">
                          <span className="text-sm font-medium border border-stone-200 px-2 py-1">{item.selectedSize}</span>
                        </div>

                        {/* Quantity */}
                        <div className="md:col-span-2 flex justify-center">
                          <div className="flex items-center border border-stone-200">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-stone-600 hover:bg-stone-50 transition-colors"
                              disabled={item.quantity >= item.product.stock}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="hidden md:flex md:col-span-2 justify-end">
                          <span className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <div className="mt-8 pt-6 border-t border-stone-100">
                <Link
                  to="/shop"
                  className="flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <FadeUp className="lg:col-span-1">
              <div className="bg-stone-50 p-6 space-y-4 sticky top-24">
                <h2 className="font-serif text-2xl text-stone-900 mb-6">Order Summary</h2>

                <div className="space-y-3 border-b border-stone-200 pb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-500">Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-600">✓ Free shipping applied</p>
                  )}
                  {shipping > 0 && (
                    <p className="text-xs text-stone-400">
                      Add ${(150 - cartTotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <span className="font-medium">Total</span>
                  <span className="text-xl font-medium">${total.toFixed(2)}</span>
                </div>

                <button className="w-full bg-stone-900 text-white text-xs font-medium tracking-widest uppercase py-4 hover:bg-stone-700 transition-colors mt-4">
                  Proceed to Checkout
                </button>

                <div className="pt-4 space-y-2">
                  <p className="text-xs text-center text-stone-400">Secure & encrypted checkout</p>
                  <div className="flex justify-center gap-3 text-stone-300">
                    {['Visa', 'MC', 'Amex', 'PayPal'].map(p => (
                      <span key={p} className="text-[10px] font-medium border border-stone-200 px-2 py-0.5 rounded">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        )}
      </div>
    </PageTransition>
  );
};
