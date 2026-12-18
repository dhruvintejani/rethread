import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { PageTransition } from '../components/ui/PageTransition';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [authError, setAuthError] = useState('');

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('Enter a valid email').required('Email is required'),
      password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setAuthError('');
      const success = await login(values.email, values.password);
      setSubmitting(false);
      if (success) {
        navigate('/account');
      } else {
        setAuthError('Invalid credentials. Please try again.');
      }
    },
  });

  return (
    <PageTransition>
      <div className="min-h-[80vh] flex">
        {/* Left: Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-sm">
            <div className="mb-10">
              <p className="text-xs font-medium tracking-widest uppercase text-stone-400 mb-2">Welcome Back</p>
              <h1 className="font-serif text-4xl text-stone-900">Sign In</h1>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-5">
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
                placeholder="••••••••"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.errors.password}
                touched={formik.touched.password}
                required
                autoComplete="current-password"
              />

              {authError && (
                <p className="text-sm text-red-500 bg-red-50 px-3 py-2">{authError}</p>
              )}

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-stone-300" />
                  <span className="text-xs text-stone-500">Remember me</span>
                </label>
                <button type="button" className="text-xs text-stone-500 hover:text-stone-900 underline underline-offset-2 transition-colors">
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                fullWidth
                size="lg"
                loading={formik.isSubmitting}
                disabled={formik.isSubmitting}
              >
                Sign In
              </Button>
            </form>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-stone-100" />
                <span className="text-xs text-stone-400">or</span>
                <div className="flex-1 h-px bg-stone-100" />
              </div>
              <p className="text-sm text-center text-stone-500">
                Don't have an account?{' '}
                <Link to="/register" className="text-stone-900 font-medium underline underline-offset-2 hover:text-stone-600 transition-colors">
                  Create one
                </Link>
              </p>
              <p className="text-xs text-center text-stone-400">
                By signing in, you agree to our{' '}
                <Link to="/faq" className="underline underline-offset-1 hover:text-stone-700 transition-colors">Terms</Link>
                {' & '}
                <Link to="/faq" className="underline underline-offset-1 hover:text-stone-700 transition-colors">Privacy Policy</Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="hidden lg:block flex-1 bg-stone-100">
          <img
            src="https://images.pexels.com/photos/7760568/pexels-photo-7760568.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
            alt="Fashion"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </PageTransition>
  );
};
