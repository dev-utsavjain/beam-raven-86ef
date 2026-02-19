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
        <Link to="/signup" className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 duration-300">Sign Up</Link>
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

const LoginForm = () => {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    // TODO: connect API endpoint
    setTimeout(() => {
      setLoading(false);
      if (form.email === 'demo@taskflow.com' && form.password === 'password') {
        alert('Login successful');
      } else {
        setError('Invalid credentials');
      }
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            name="remember"
            checked={form.remember}
            onChange={handleChange}
            className="rounded border-indigo-200 text-indigo-600 focus:ring-indigo-500"
          />
          Remember me
        </label>
        <Link to="/forgot" className="text-sm text-indigo-600 hover:underline">Forgot password?</Link>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 duration-300 disabled:opacity-50"
      >
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
};

const SocialLogin = () => {
  const providers = [
    { name: 'Google', icon: 'Chrome' },
    { name: 'GitHub', icon: 'Github' },
    { name: 'Microsoft', icon: 'Windows' }
  ];
  return (
    <div className="space-y-4">
      <div className="relative flex items-center">
        <div className="flex-1 h-px bg-indigo-200"></div>
        <span className="mx-4 text-sm text-slate-500">or</span>
        <div className="flex-1 h-px bg-indigo-200"></div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {providers.map((p) => (
          <button
            key={p.name}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm hover:bg-indigo-50 active:scale-95 duration-300"
            onClick={() => alert(`${p.name} login`)}
          >
            <Icon name={p.icon} size={18} className="text-slate-700" />
            <span className="text-sm text-slate-700">{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Login = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50 flex items-center justify-center py-12">
        <div className="w-full max-w-md">
          <div className="relative bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
              <p className="mt-2 text-slate-600">Sign in to your account to continue</p>
            </div>
            <LoginForm />
            <SocialLogin />
            <p className="mt-8 text-center text-sm text-slate-600">
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium text-indigo-600 hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Login;