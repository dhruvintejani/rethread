import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/ui/FadeUp';
import { ProductCard } from '../components/product/ProductCard';
import { getFeaturedProducts, getNewArrivals } from '../data/products';

const heroImages = [
  'https://images.pexels.com/photos/6070068/pexels-photo-6070068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  'https://images.pexels.com/photos/7760026/pexels-photo-7760026.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
];

const editorialBlocks = [
  {
    title: 'Women',
    subtitle: 'New Season Arrivals',
    image: 'https://images.pexels.com/photos/27869836/pexels-photo-27869836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    href: '/category/women',
  },
  {
    title: 'Men',
    subtitle: 'Timeless Essentials',
    image: 'https://images.pexels.com/photos/16238583/pexels-photo-16238583.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    href: '/category/men',
  },
  {
    title: 'Accessories',
    subtitle: 'Finishing Touches',
    image: 'https://images.pexels.com/photos/11826093/pexels-photo-11826093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    href: '/category/accessories',
  },
];

export const HomePage: React.FC = () => {
  const featuredProducts = getFeaturedProducts(8);
  const newArrivals = getNewArrivals().slice(0, 4);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-end overflow-hidden bg-stone-100">
        <div className="absolute inset-0 grid grid-cols-2">
          {heroImages.map((img, i) => (
            <motion.div
              key={img}
              className="relative overflow-hidden"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            >
              <img
                src={img}
                alt="Hero fashion"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium tracking-widest uppercase text-white/70 mb-4">
              Curated Pre-Loved Fashion
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6">
              Style Without
              <br />
              <em>The Story Ending</em>
            </h1>
            <p className="text-white/80 text-lg mb-8 max-w-md leading-relaxed">
              Premium second-hand clothing, authenticated and curated for the conscious fashion lover.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center bg-white text-stone-900 text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-100 transition-colors"
              >
                Shop Now
              </Link>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center justify-center border border-white text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-white/10 transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 right-8 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-white/50 text-[10px] tracking-widest uppercase rotate-90 origin-center mb-4">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-10 bg-white/30"
          />
        </motion.div>
      </section>

      {/* Stats Bar */}
      <FadeUp>
        <section className="border-y border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {[
                { value: '500+', label: 'Curated Items' },
                { value: '100%', label: 'Authenticated' },
                { value: '40+', label: 'Premium Brands' },
                { value: '24h', label: 'Fast Dispatch' },
              ].map((stat, i) => (
                <div key={stat.label} className={`py-5 text-center ${i < 3 ? 'border-r border-stone-100' : ''}`}>
                  <p className="font-serif text-2xl text-stone-900">{stat.value}</p>
                  <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeUp>

      {/* Moving ticker */}
      <div className="overflow-hidden py-4 bg-stone-900 text-white">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 whitespace-nowrap"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="text-xs font-medium tracking-widest uppercase flex items-center gap-12">
              <span>Premium Pre-Loved</span>
              <span className="text-stone-500">✦</span>
              <span>Authenticated</span>
              <span className="text-stone-500">✦</span>
              <span>Sustainably Sourced</span>
              <span className="text-stone-500">✦</span>
              <span>Free Returns</span>
              <span className="text-stone-500">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Editorial Grid - Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeUp className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Shop By Category</p>
            <h2 className="font-serif text-4xl text-stone-900">Discover Your Style</h2>
          </div>
          <Link to="/shop" className="hidden sm:block text-xs font-medium tracking-widest uppercase underline underline-offset-4 text-stone-500 hover:text-stone-900 transition-colors">
            View All
          </Link>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {editorialBlocks.map((block, i) => (
            <FadeUp key={block.title} delay={i * 0.1}>
              <Link to={block.href} className="group block relative overflow-hidden aspect-[3/4]">
                <motion.img
                  src={block.image}
                  alt={block.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-xs font-medium tracking-widest uppercase text-white/70 mb-1">{block.subtitle}</p>
                  <h3 className="font-serif text-3xl text-white mb-3">{block.title}</h3>
                  <span className="text-xs font-medium tracking-widest uppercase text-white border-b border-white/50 pb-0.5 group-hover:border-white transition-colors">
                    Shop Now →
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Handpicked For You</p>
              <h2 className="font-serif text-4xl text-stone-900">Featured Pieces</h2>
            </div>
            <Link to="/shop" className="hidden sm:block text-xs font-medium tracking-widest uppercase underline underline-offset-4 text-stone-500 hover:text-stone-900 transition-colors">
              View All
            </Link>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map(product => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border border-stone-900 text-stone-900 text-xs font-medium tracking-widest uppercase px-10 py-4 hover:bg-stone-900 hover:text-white transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <FadeUp>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-4">Just Landed</p>
              <h2 className="font-serif text-5xl text-stone-900 leading-tight mb-6">
                New Arrivals
                <br />
                <em className="font-normal">Every Week</em>
              </h2>
              <p className="text-stone-500 leading-relaxed mb-8 text-sm max-w-sm">
                Fresh pre-loved finds arriving constantly. Each piece is carefully authenticated, photographed, and described.
              </p>
              <Link
                to="/new-arrivals"
                className="inline-flex items-center gap-2 bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
              >
                Shop New Arrivals
              </Link>
            </div>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-2 gap-3">
            {newArrivals.map((product) => (
              <StaggerItem key={product.id}>
                <Link to={`/product/${product.id}`} className="group block">
                  <div className="relative overflow-hidden aspect-[3/4] bg-stone-100 mb-2">
                    <motion.img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    {product.isNew && (
                      <span className="absolute top-2 left-2 bg-white text-stone-900 text-[10px] font-medium tracking-widest uppercase px-2 py-1">New</span>
                    )}
                  </div>
                  <p className="text-xs text-stone-400 tracking-wider">{product.brand}</p>
                  <p className="text-sm text-stone-900 line-clamp-1 mt-0.5">{product.name}</p>
                  <p className="text-sm font-medium mt-0.5">${product.price}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/6069531/pexels-photo-6069531.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1600"
            alt="About ReThread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/75" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-white/60 mb-4">Our Mission</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white mb-6 max-w-2xl mx-auto leading-tight">
              Fashion That Doesn't Cost The Earth
            </h2>
            <p className="text-white/70 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
              Every piece you buy from ReThread extends the life of a garment, reduces waste, and supports a more sustainable fashion system. Looking good has never felt better.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-white/50 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-stone-900 transition-all"
            >
              Our Story
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeUp className="text-center mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">What They Say</p>
          <h2 className="font-serif text-4xl text-stone-900">Loved By Shoppers</h2>
        </FadeUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "Found an absolutely pristine Max Mara coat for a fraction of the price. The authentication process gave me total confidence.",
              author: "Sophie L.",
              location: "London",
            },
            {
              quote: "ReThread is my go-to for luxury finds. The curation is impeccable — every piece feels intentionally selected.",
              author: "Marcus T.",
              location: "New York",
            },
            {
              quote: "I've been buying pre-loved for years but this is the best experience I've had. Fast shipping, great condition.",
              author: "Amara K.",
              location: "Paris",
            },
          ].map((t, i) => (
            <StaggerItem key={i}>
              <div className="border border-stone-100 p-8 hover:border-stone-200 transition-colors">
                <p className="text-stone-400 text-2xl font-serif mb-4">"</p>
                <p className="text-stone-700 text-sm leading-relaxed mb-6">{t.quote}</p>
                <div>
                  <p className="text-sm font-medium text-stone-900">{t.author}</p>
                  <p className="text-xs text-stone-400 tracking-wider">{t.location}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Sale Banner */}
      <FadeUp>
        <section className="bg-stone-900 text-white py-16 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">Limited Time</p>
            <h2 className="font-serif text-4xl sm:text-5xl mb-3">Up to 70% Off</h2>
            <p className="text-stone-400 text-sm mb-8">On selected premium brands. While stock lasts.</p>
            <Link
              to="/sale"
              className="inline-flex items-center bg-white text-stone-900 text-xs font-medium tracking-widest uppercase px-10 py-4 hover:bg-stone-100 transition-colors"
            >
              Shop Sale
            </Link>
          </div>
        </section>
      </FadeUp>
    </PageTransition>
  );
};
