import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { Link } from 'react-router-dom';

const faqData = [
  {
    category: 'Ordering & Payment',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Browse our collection, select your size and colour, and click "Add to Cart." When ready, proceed to checkout. We accept all major credit cards, PayPal, and Apple Pay.',
      },
      {
        q: 'Can I cancel or modify my order?',
        a: 'Orders can be cancelled or modified within 1 hour of placing them. After that, we begin preparing your parcel. Please contact us immediately if you need changes.',
      },
      {
        q: 'Is my payment information secure?',
        a: 'Absolutely. We use industry-standard SSL encryption and never store your full card details. Payments are processed through Stripe, one of the world\'s most trusted payment providers.',
      },
    ],
  },
  {
    category: 'Shipping & Delivery',
    items: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 3–5 business days within the UK, and 7–14 days internationally. Express options are available at checkout. Orders over £150 qualify for free standard shipping.',
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes! We ship to over 30 countries worldwide. Shipping costs and delivery times vary by destination and are calculated at checkout.',
      },
      {
        q: 'How do I track my order?',
        a: 'Once your order is dispatched, you\'ll receive a tracking number by email. You can use this to track your parcel on our website or the carrier\'s site.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 14 days of delivery for items in their original condition. Items must be unworn, with all tags intact. Sale items and intimates are non-returnable.',
      },
      {
        q: 'How do I initiate a return?',
        a: 'Contact us at returns@rethread.com with your order number and reason for return. We\'ll send you a prepaid returns label and instructions within 24 hours.',
      },
      {
        q: 'When will I receive my refund?',
        a: 'Refunds are processed within 3–5 business days of receiving your return. The funds typically appear in your account within 5–10 business days depending on your bank.',
      },
    ],
  },
  {
    category: 'Authentication & Quality',
    items: [
      {
        q: 'How do you authenticate items?',
        a: 'Our team of authentication specialists inspects every item before listing. We check stitching, hardware, labels, serial numbers, and materials. For luxury items, we may use third-party authentication services.',
      },
      {
        q: 'How do you describe item condition?',
        a: 'We use four condition grades: Excellent (like new, no visible wear), Very Good (light wear, no significant flaws), Good (moderate wear, minor flaws noted), and Fair (notable wear, priced accordingly). We always note specific flaws in the description.',
      },
      {
        q: 'What if an item doesn\'t match its description?',
        a: 'We take accuracy very seriously. If an item significantly differs from its description, please contact us immediately. We will issue a full refund including return shipping costs.',
      },
    ],
  },
  {
    category: 'Selling & Consignment',
    items: [
      {
        q: 'Can I sell my clothes through ReThread?',
        a: 'Yes! We run a consignment programme for quality pre-loved pieces. Submit photos through our sell page, and our buying team will review your items within 3 business days.',
      },
      {
        q: 'What percentage do I earn as a seller?',
        a: 'Sellers earn 50–70% of the final sale price depending on the brand and category. Premium designer items earn the highest percentage. Payment is sent within 7 days of the item selling.',
      },
    ],
  },
];

const AccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-stone-100">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-medium text-stone-900 leading-snug">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-stone-400"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-sm text-stone-500 leading-relaxed pb-5 pr-8">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(faqData[0].category);

  return (
    <PageTransition>
      {/* Header */}
      <div className="border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">Help Center</p>
            <h1 className="font-serif text-5xl text-stone-900 mb-4">Frequently Asked Questions</h1>
            <p className="text-stone-400 text-sm max-w-md mx-auto">
              Can't find what you're looking for?{' '}
              <Link to="/contact" className="underline underline-offset-2 hover:text-stone-900 transition-colors">
                Contact us directly
              </Link>
            </p>
          </FadeUp>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Category Navigation */}
          <aside className="lg:w-52 flex-shrink-0">
            <div className="lg:sticky lg:top-24 space-y-1">
              <p className="text-[10px] font-medium tracking-widest uppercase text-stone-400 mb-4">Categories</p>
              {faqData.map(cat => (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`w-full text-left text-sm py-2 px-3 transition-colors rounded-sm ${
                    activeCategory === cat.category
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </aside>

          {/* FAQ Content */}
          <div className="flex-1 min-w-0">
            {faqData.map(cat => (
              <motion.div
                key={cat.category}
                id={cat.category}
                className={activeCategory === cat.category ? 'block' : 'hidden'}
              >
                <FadeUp>
                  <h2 className="font-serif text-3xl text-stone-900 mb-8">{cat.category}</h2>
                  <div>
                    {cat.items.map(item => (
                      <AccordionItem key={item.q} question={item.q} answer={item.a} />
                    ))}
                  </div>
                </FadeUp>
              </motion.div>
            ))}


          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <FadeUp>
        <div className="bg-stone-50 border-t border-stone-100 py-16 text-center">
          <div className="max-w-lg mx-auto px-4">
            <h3 className="font-serif text-2xl text-stone-900 mb-3">Still have questions?</h3>
            <p className="text-stone-400 text-sm mb-6">Our team typically replies within a few hours during business days.</p>
            <Link
              to="/contact"
              className="inline-flex items-center bg-stone-900 text-white text-xs font-medium tracking-widest uppercase px-8 py-4 hover:bg-stone-700 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </FadeUp>
    </PageTransition>
  );
};
