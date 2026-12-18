import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { cn } from '../utils/cn';

type Tab = 'overview' | 'orders' | 'wishlist' | 'settings';

export const AccountPage: React.FC = () => {
  const { user, isAuthenticated, logout, orders } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!isAuthenticated) {
    return (
      <PageTransition>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <p className="font-serif text-4xl text-stone-900 mb-3">Sign In Required</p>
          <p className="text-stone-400 text-sm mb-8">Please sign in to view your account.</p>
          <div className="flex gap-4">
            <Link to="/login" className="bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="border border-stone-900 text-stone-900 text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-900 hover:text-white transition-colors">
              Create Account
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs: { value: Tab; label: string }[] = [
    { value: 'overview', label: 'Overview' },
    { value: 'orders', label: 'Orders' },
    { value: 'wishlist', label: 'Wishlist' },
    { value: 'settings', label: 'Settings' },
  ];

  const statusColors: Record<string, string> = {
    Processing: 'bg-yellow-100 text-yellow-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Delivered: 'bg-green-100 text-green-700',
    Returned: 'bg-red-100 text-red-700',
  };

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FadeUp>
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">My Account</p>
              <h1 className="font-serif text-4xl text-stone-900">Welcome, {user?.name.split(' ')[0]}</h1>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs font-medium tracking-widest uppercase border border-stone-200 px-4 py-2 hover:border-stone-900 hover:text-stone-900 transition-colors text-stone-500"
            >
              Sign Out
            </button>
          </div>
        </FadeUp>

        {/* Tabs */}
        <div className="border-b border-stone-100 mb-10">
          <div className="flex gap-8">
            {tabs.map(tab => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  'text-xs font-medium tracking-widest uppercase pb-3 transition-colors relative',
                  activeTab === tab.value ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'
                )}
              >
                {tab.label}
                {activeTab === tab.value && (
                  <motion.div layoutId="account-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {[
                { label: 'Total Orders', value: orders.length },
                { label: 'Wishlist Items', value: wishlistItems.length },
                { label: 'Member Since', value: new Date(user?.joinedAt || '').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) },
              ].map(stat => (
                <div key={stat.label} className="bg-stone-50 p-6">
                  <p className="font-serif text-3xl text-stone-900 mb-1">{stat.value}</p>
                  <p className="text-xs font-medium tracking-widest uppercase text-stone-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Profile Card */}
              <div className="border border-stone-100 p-6">
                <h3 className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Profile</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-stone-200 flex items-center justify-center">
                    <span className="font-serif text-xl text-stone-600">{user?.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-stone-900">{user?.name}</p>
                    <p className="text-sm text-stone-400">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('settings')}
                  className="text-xs font-medium tracking-widest uppercase underline underline-offset-2 text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Edit Profile →
                </button>
              </div>

              {/* Quick Links */}
              <div className="border border-stone-100 p-6">
                <h3 className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Quick Links</h3>
                <ul className="space-y-3">
                  {[
                    { label: 'Browse New Arrivals', href: '/new-arrivals' },
                    { label: 'View Sale Items', href: '/sale' },
                    { label: 'My Wishlist', href: '/wishlist' },
                    { label: 'Contact Support', href: '/contact' },
                    { label: 'FAQ', href: '/faq' },
                  ].map(link => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-sm text-stone-600 hover:text-stone-900 transition-colors flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-stone-300" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <FadeUp>
            {orders.length === 0 ? (
              <div className="text-center py-16">
                <p className="font-serif text-3xl text-stone-300 mb-3">No orders yet</p>
                <p className="text-stone-400 text-sm mb-6">Your order history will appear here.</p>
                <Link to="/shop" className="text-xs font-medium tracking-widest uppercase underline underline-offset-4">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="border border-stone-100 p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="font-medium text-stone-900">{order.id}</p>
                        <p className="text-xs text-stone-400 tracking-wider mt-0.5">
                          {new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={cn('text-xs font-medium tracking-wider uppercase px-3 py-1 rounded-full', statusColors[order.status])}>
                          {order.status}
                        </span>
                        <span className="font-medium text-sm">${order.total}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-stone-100" />
                      <button className="text-xs font-medium tracking-widest uppercase text-stone-400 hover:text-stone-900 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </FadeUp>
        )}

        {/* Wishlist Summary */}
        {activeTab === 'wishlist' && (
          <FadeUp>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-stone-500">{wishlistItems.length} saved items</p>
              <Link to="/wishlist" className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-600 transition-colors">
                View Full Wishlist
              </Link>
            </div>
            {wishlistItems.length === 0 ? (
              <div className="text-center py-16">
                <p className="font-serif text-3xl text-stone-300 mb-3">Nothing saved yet</p>
                <p className="text-stone-400 text-sm mb-6">Heart items you love to save them here.</p>
                <Link to="/shop" className="text-xs font-medium tracking-widest uppercase underline underline-offset-4">
                  Browse Collection
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {wishlistItems.slice(0, 8).map(product => (
                  <Link key={product.id} to={`/product/${product.id}`} className="group">
                    <div className="aspect-[3/4] bg-stone-100 overflow-hidden mb-2">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-xs text-stone-400 tracking-wider">{product.brand}</p>
                    <p className="text-sm text-stone-900 line-clamp-1 mt-0.5">{product.name}</p>
                    <p className="text-sm font-medium">${product.price}</p>
                  </Link>
                ))}
              </div>
            )}
          </FadeUp>
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <FadeUp className="max-w-lg">
            <div className="space-y-6">
              <div className="border-b border-stone-100 pb-6">
                <h3 className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Profile Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium tracking-widest uppercase text-stone-600 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-stone-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium tracking-widest uppercase text-stone-600 mb-1.5">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full px-4 py-3 border border-stone-200 text-sm focus:outline-none focus:border-stone-700"
                    />
                  </div>
                  <button className="bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-6 py-3 hover:bg-stone-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Notifications</h3>
                <div className="space-y-3">
                  {['New arrivals from saved brands', 'Price drops on wishlist items', 'Order updates', 'Promotional offers'].map(pref => (
                    <label key={pref} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded border-stone-300" />
                      <span className="text-sm text-stone-600">{pref}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-100 pt-6">
                <button
                  onClick={handleLogout}
                  className="text-xs font-medium tracking-widest uppercase text-red-500 hover:text-red-700 transition-colors"
                >
                  Sign Out of Account
                </button>
              </div>
            </div>
          </FadeUp>
        )}
      </div>
    </PageTransition>
  );
};
