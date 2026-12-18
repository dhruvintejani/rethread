import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { FadeUp } from '../components/ui/FadeUp';
import { Input, Textarea } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const subjects = [
  'Order Enquiry',
  'Returns & Refunds',
  'Product Question',
  'Authentication Query',
  'Selling / Consignment',
  'Press & Partnerships',
  'General Enquiry',
];

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
      email: Yup.string().email('Enter a valid email address').required('Email is required'),
      subject: Yup.string().required('Please select a subject'),
      message: Yup.string().min(20, 'Message must be at least 20 characters').required('Message is required'),
    }),
    onSubmit: async (_values, { setSubmitting, resetForm }) => {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setSubmitting(false);
      setSubmitted(true);
      resetForm();
    },
  });

  return (
    <PageTransition>
      {/* Header */}
      <div className="border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <FadeUp>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">Get In Touch</p>
            <h1 className="font-serif text-5xl text-stone-900">Contact Us</h1>
          </FadeUp>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <FadeUp>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center mb-6"
                  >
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h2 className="font-serif text-3xl text-stone-900 mb-3">Message Sent!</h2>
                  <p className="text-stone-400 text-sm mb-8 max-w-xs">
                    Thank you for reaching out. Our team will get back to you within 24–48 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-medium tracking-widest uppercase underline underline-offset-4 hover:text-stone-500 transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={formik.handleSubmit}
                  className="space-y-5"
                >
                  <Input
                    label="Full Name"
                    name="name"
                    id="name"
                    placeholder="Your name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.errors.name}
                    touched={formik.touched.name}
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    id="email"
                    placeholder="your@email.com"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.errors.email}
                    touched={formik.touched.email}
                    required
                  />

                  {/* Subject Select */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium tracking-widest uppercase text-stone-600">
                      Subject<span className="text-red-500 ml-0.5">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formik.values.subject}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full px-4 py-3 bg-white border text-sm text-stone-900 focus:outline-none transition-all duration-200 ${
                        formik.touched.subject && formik.errors.subject
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-stone-200 focus:border-stone-700'
                      }`}
                    >
                      <option value="">Select a subject...</option>
                      {subjects.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {formik.touched.subject && formik.errors.subject && (
                      <p className="text-xs text-red-500">{formik.errors.subject}</p>
                    )}
                  </div>

                  <Textarea
                    label="Message"
                    name="message"
                    id="message"
                    placeholder="Tell us how we can help..."
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.errors.message}
                    touched={formik.touched.message}
                    rows={6}
                    required
                  />

                  <Button
                    type="submit"
                    fullWidth
                    size="lg"
                    loading={formik.isSubmitting}
                    disabled={formik.isSubmitting}
                  >
                    Send Message
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>

          {/* Contact Info */}
          <FadeUp delay={0.15}>
            <div className="space-y-12">
              <div>
                <h2 className="font-serif text-3xl text-stone-900 mb-4">We'd love to hear from you.</h2>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Whether you have a question about an item, need help with your order, or want to discuss a partnership — our team is here to help.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: '✉',
                    title: 'Email',
                    value: 'hello@rethread.com',
                    sub: 'We reply within 24 hours',
                  },
                  {
                    icon: '📍',
                    title: 'Address',
                    value: '14 Fashion Quarter, London, E1 6RF',
                    sub: 'By appointment only',
                  },
                  {
                    icon: '⏰',
                    title: 'Hours',
                    value: 'Mon–Fri, 9am–6pm GMT',
                    sub: 'Closed bank holidays',
                  },
                ].map(info => (
                  <div key={info.title} className="flex gap-4">
                    <span className="text-xl flex-shrink-0 mt-0.5">{info.icon}</span>
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-0.5">{info.title}</p>
                      <p className="text-sm font-medium text-stone-900">{info.value}</p>
                      <p className="text-xs text-stone-400 mt-0.5">{info.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-stone-50 p-6">
                <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-3">Follow Us</p>
                <div className="flex gap-6">
                  {['Instagram', 'TikTok', 'Pinterest'].map(social => (
                    <a key={social} href="#" className="text-xs font-medium tracking-widest uppercase text-stone-600 hover:text-stone-900 underline underline-offset-2 transition-colors">
                      {social}
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="aspect-video bg-stone-100 relative overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/30793427/pexels-photo-30793427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600"
                  alt="Our store"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-stone-900/30 flex items-center justify-center">
                  <span className="text-white text-xs font-medium tracking-widest uppercase bg-stone-900/60 px-4 py-2">
                    London, UK
                  </span>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </PageTransition>
  );
};
