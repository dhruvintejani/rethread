import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { PageTransition } from '../components/ui/PageTransition';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [error, setError] = useState('');

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '', confirmPassword: '' },
    validationSchema: Yup.object({
      name: Yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
      email: Yup.string().email('Enter a valid email').required('Email is required'),
      password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .matches(/[A-Z]/, 'Must contain an uppercase letter')
        .matches(/[0-9]/, 'Must contain a number')
        .required('Password is required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Please confirm your password'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setError('');
      const success = await register(values.name, values.email, values.password);
      setSubmitting(false);
      if (success) {
        navigate('/account');
      } else {
        setError('Something went wrong. Please try again.');
      }
    },
  });

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex">
        {/* Left: Visual */}
        <div className="hidden lg:block flex-1 bg-stone-100">
          <img
            src="https://images.pexels.com/photos/7760026/pexels-photo-7760026.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
            alt="Fashion"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-sm">
            <div className="mb-10">
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Join ReThread</p>
              <h1 className="font-serif text-4xl text-stone-900">Create Account</h1>
              <p className="text-sm text-stone-400 mt-2">Discover, save, and shop premium pre-loved fashion.</p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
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
                autoComplete="name"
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
                autoComplete="email"
              />
              <Input
                label="Password"
                type="password"
                name="password"
                id="password"
                placeholder="Min 8 chars, 1 uppercase, 1 number"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.errors.password}
                touched={formik.touched.password}
                required
                autoComplete="new-password"
              />
              <Input
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                id="confirmPassword"
                placeholder="Repeat your password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.errors.confirmPassword}
                touched={formik.touched.confirmPassword}
                required
                autoComplete="new-password"
              />

              {error && (
                <p className="text-sm text-red-500 bg-red-50 px-3 py-2">{error}</p>
              )}

              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={formik.isSubmitting}
                disabled={formik.isSubmitting}
                className="mt-2"
              >
                Create Account
              </Button>
            </form>

            <div className="mt-8 space-y-3">
              <p className="text-sm text-center text-stone-500">
                Already have an account?{' '}
                <Link to="/login" className="text-stone-900 font-medium underline underline-offset-2 hover:text-stone-600 transition-colors">
                  Sign in
                </Link>
              </p>
              <p className="text-xs text-center text-stone-400">
                By creating an account, you agree to our{' '}
                <Link to="/faq" className="underline underline-offset-1 hover:text-stone-700 transition-colors">Terms</Link>
                {' & '}
                <Link to="/faq" className="underline underline-offset-1 hover:text-stone-700 transition-colors">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
