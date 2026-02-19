import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = ({ onLogout }) => (
  <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/20">
    <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
      <Link to="/" className="font-semibold text-xl text-slate-900">TaskFlow</Link>
      <nav className="hidden md:flex items-center gap-6">
        <Link to="/dashboard" className="text-slate-700 hover:text-indigo-600 duration-300">Dashboard</Link>
        <Link to="/profile" className="text-slate-700 hover:text-indigo-600 duration-300">Profile</Link>
        <button onClick={onLogout} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 duration-300">Logout</button>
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

const ProfileInfo = ({ profile, setProfile }) => {
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState(profile);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    // TODO: connect API endpoint
    setTimeout(() => {
      setProfile(form);
      setEdit(false);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Profile Information</h2>
        <button
          onClick={() => setEdit(!edit)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 active:scale-95 duration-300"
        >
          <Icon name={edit ? 'X' : 'Edit2'} size={18} />
          {edit ? 'Cancel' : 'Edit'}
        </button>
      </div>
      <div className="flex items-center gap-4 mb-6">
        <img
          src="https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=200&h=200&fit=crop&auto=format"
          alt="Avatar"
          className="w-20 h-20 rounded-full object-cover border-2 border-indigo-200"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/200x200/1a1a2e/eaeaea?text=Avatar';
          }}
        />
        <div>
          {edit ? (
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="text-lg font-semibold text-slate-900 bg-transparent border-b border-indigo-300 focus:outline-none focus:border-indigo-500"
            />
          ) : (
            <p className="text-lg font-semibold text-slate-900">{profile.name}</p>
          )}
          <p className="text-slate-600">{profile.email}</p>
        </div>
      </div>
      {edit && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
            <textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Tell us a bit about yourself..."
            />
          </div>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-300 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      )}
    </div>
  );
};

const AccountSettings = () => {
  const [pass, setPass] = useState({ current: '', new: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pass.new !== pass.confirm) {
      setMessage("New passwords don't match");
      return;
    }
    setLoading(true);
    // TODO: connect API endpoint
    setTimeout(() => {
      setMessage('Password updated successfully');
      setPass({ current: '', new: '', confirm: '' });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Account Settings</h2>
      <form onSubmit={handlePasswordChange} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
          <input
            type="password"
            value={pass.current}
            onChange={(e) => setPass({ ...pass, current: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
          <input
            type="password"
            value={pass.new}
            onChange={(e) => setPass({ ...pass, new: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
          <input
            type="password"
            value={pass.confirm}
            onChange={(e) => setPass({ ...pass, confirm: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="••••••••"
          />
        </div>
        {message && <p className="text-sm text-green-600">{message}</p>}
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-300 disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
      <div className="mt-6 pt-6 border-t border-white/20">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Preferences</h3>
        <label className="flex items-center gap-3">
          <input type="checkbox" defaultChecked className="rounded border-indigo-200 text-indigo-600 focus:ring-indigo-500" />
          <span className="text-sm text-slate-700">Email notifications for task reminders</span>
        </label>
      </div>
    </div>
  );
};

const DataManagement = () => {
  const [loading, setLoading] = useState('');

  const handleExport = async () => {
    setLoading('export');
    // TODO: connect API endpoint
    setTimeout(() => {
      alert('Data export started. Check your email for the download link.');
      setLoading('');
    }, 1000);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) return;
    setLoading('delete');
    // TODO: connect API endpoint
    setTimeout(() => {
      alert('Account deletion scheduled. You will receive a confirmation email.');
      setLoading('');
    }, 1000);
  };

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Data Management</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-slate-900">Export your data</p>
            <p className="text-sm text-slate-600">Download a copy of all your tasks and profile data.</p>
          </div>
          <button
            onClick={handleExport}
            disabled={loading === 'export'}
            className="px-4 py-2 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 active:scale-95 duration-300 disabled:opacity-50"
          >
            {loading === 'export' ? 'Exporting...' : 'Export Data'}
          </button>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div>
            <p className="font-medium text-slate-900">Delete your account</p>
            <p className="text-sm text-slate-600">Permanently remove your account and all associated data.</p>
          </div>
          <button
            onClick={handleDelete}
            disabled={loading === 'delete'}
            className="px-4 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 active:scale-95 duration-300 disabled:opacity-50"
          >
            {loading === 'delete' ? 'Deleting...' : 'Delete Account'}
          </button>
        </div>
      </div>
    </div>
  );
};

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    bio: 'Productivity enthusiast and task management lover.',
  });

  const handleLogout = () => alert('Logged out');

  return (
    <>
      <Header onLogout={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <ProfileInfo profile={profile} setProfile={setProfile} />
            <AccountSettings />
            <DataManagement />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Profile;