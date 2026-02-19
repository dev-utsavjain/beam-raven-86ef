import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/20">
    <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
      <Link to="/" className="font-semibold text-xl text-slate-900">TaskFlow</Link>
      <nav className="hidden md:flex items-center gap-6">
        <Link to="/" className="text-slate-700 hover:text-indigo-600 duration-300">Home</Link>
        <Link to="/features" className="text-slate-700 hover:text-indigo-600 duration-300">Features</Link>
        <Link to="/pricing" className="text-slate-700 hover:text-indigo-600 duration-300">Pricing</Link>
        <Link to="/login" className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 duration-300">Login</Link>
      </nav>
      <button className="md:hidden text-slate-700"><Icon name="Menu" size={24} /></button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-white border-t border-white/20">
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="font-semibold text-lg text-slate-900">TaskFlow</div>
          <p className="mt-2 text-slate-600 max-w-xs">Organize your life with intuitive task management.</p>
        </div>
        <div>
          <div className="font-semibold text-slate-900 mb-2">Product</div>
          <ul className="space-y-2 text-slate-600">
            <li><Link to="/features" className="hover:text-indigo-600 duration-300">Features</Link></li>
            <li><Link to="/pricing" className="hover:text-indigo-600 duration-300">Pricing</Link></li>
            <li><Link to="/templates" className="hover:text-indigo-600 duration-300">Templates</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-slate-900 mb-2">Company</div>
          <ul className="space-y-2 text-slate-600">
            <li><Link to="/about" className="hover:text-indigo-600 duration-300">About</Link></li>
            <li><Link to="/blog" className="hover:text-indigo-600 duration-300">Blog</Link></li>
            <li><Link to="/careers" className="hover:text-indigo-600 duration-300">Careers</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-slate-900 mb-2">Support</div>
          <ul className="space-y-2 text-slate-600">
            <li><Link to="/help" className="hover:text-indigo-600 duration-300">Help Center</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 duration-300">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-indigo-600 duration-300">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/20 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} TaskFlow. All rights reserved.
      </div>
    </div>
  </footer>
);

const RegistrationForm = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', terms: false, privacy: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!form.terms || !form.privacy) {
      setError('You must accept the terms and privacy policy');
      return;
    }
    setLoading(true);
    // TODO: connect API endpoint
    setTimeout(() => {
      setLoading(false);
      alert('Account created successfully');
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Jane Doe"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={form.password}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="••••••••"
        />
      </div>
      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          value={form.confirmPassword}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="••••••••"
        />
      </div>
      <div className="space-y-3">
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
            className="mt-1 rounded border-indigo-200 text-indigo-600 focus:ring-indigo-500"
          />
          I agree to the <Link to="/terms" className="text-indigo-600 hover:underline">Terms of Service</Link>
        </label>
        <label className="flex items-start gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            name="privacy"
            checked={form.privacy}
            onChange={handleChange}
            className="mt-1 rounded border-indigo-200 text-indigo-600 focus:ring-indigo-500"
          />
          I agree to the <Link to="/privacy" className="text-indigo-600 hover:underline">Privacy Policy</Link>
        </label>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 duration-300 disabled:opacity-50"
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  );
};

const SignUp = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50 flex items-center justify-center py-12">
        <div className="w-full max-w-md">
          <div className="relative bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Create your account</h1>
              <p className="mt-2 text-slate-600">Join TaskFlow and start organizing your life</p>
            </div>
            <RegistrationForm />
            <p className="mt-8 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-indigo-600 hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SignUp;