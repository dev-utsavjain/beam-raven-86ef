import React, { useState, useEffect } from 'react';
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

const CategoriesSidebar = ({ categories, selected, onSelect }) => (
  <aside className="w-64 bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 p-6 h-fit">
    <h3 className="font-semibold text-slate-900 mb-4">Categories</h3>
    <ul className="space-y-2">
      {categories.map((cat) => (
        <li key={cat.id}>
          <button
            onClick={() => onSelect(cat.id)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left duration-300 ${
              selected === cat.id ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-indigo-50 text-slate-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <Icon name={cat.icon} size={18} />
              {cat.name}
            </span>
            <span className="text-xs bg-white px-2 py-0.5 rounded-full">{cat.count}</span>
          </button>
        </li>
      ))}
    </ul>
  </aside>
);

const TaskHeader = ({ user, today }) => (
  <div className="mb-8">
    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Good {today.getHours() < 12 ? 'morning' : today.getHours() < 18 ? 'afternoon' : 'evening'}, {user}!</h1>
    <p className="mt-2 text-slate-600">Here's what's on your plate for today.</p>
  </div>
);

const TaskFilters = ({ filter, setFilter, counts }) => (
  <div className="flex items-center gap-3 mb-6">
    {['All', 'Active', 'Completed'].map((f) => (
      <button
        key={f}
        onClick={() => setFilter(f)}
        className={`px-4 py-2 rounded-lg font-medium duration-300 ${
          filter === f ? 'bg-indigo-600 text-white' : 'bg-white/70 text-slate-700 hover:bg-indigo-50'
        }`}
      >
        {f} <span className="ml-2 text-xs">{counts[f.toLowerCase()] || 0}</span>
      </button>
    ))}
  </div>
);

const AddTaskForm = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('work');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ text, category });
    setText('');
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-4 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-3 py-3 rounded-lg border border-indigo-200 bg-white/70 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="work">Work</option>
        <option value="personal">Personal</option>
        <option value="shopping">Shopping</option>
      </select>
      <button
        type="submit"
        className="px-5 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-300"
      >
        <Icon name="Plus" size={20} />
      </button>
    </form>
  );
};

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => (
  <ul className="space-y-3">
    {tasks.map((task) => (
      <li
        key={task.id}
        className="flex items-center gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-lg border border-white/20 shadow-sm hover:shadow-md duration-300"
      >
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="rounded border-indigo-200 text-indigo-600 focus:ring-indigo-500"
        />
        <span className={`flex-1 ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
          {task.text}
        </span>
        <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700">{task.category}</span>
        <button
          onClick={() => onEdit(task)}
          className="text-slate-500 hover:text-indigo-600 duration-300"
        >
          <Icon name="Edit2" size={18} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-slate-500 hover:text-red-600 duration-300"
        >
          <Icon name="Trash2" size={18} />
        </button>
      </li>
    ))}
  </ul>
);

const Dashboard = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Design new landing page', category: 'work', completed: false },
    { id: 2, text: 'Buy groceries', category: 'shopping', completed: true },
    { id: 3, text: 'Morning workout', category: 'personal', completed: false },
  ]);
  const [filter, setFilter] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Tasks', icon: 'List', count: tasks.length },
    { id: 'work', name: 'Work', icon: 'Briefcase', count: tasks.filter((t) => t.category === 'work').length },
    { id: 'personal', name: 'Personal', icon: 'User', count: tasks.filter((t) => t.category === 'personal').length },
    { id: 'shopping', name: 'Shopping', icon: 'ShoppingCart', count: tasks.filter((t) => t.category === 'shopping').length },
  ];

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (task) => {
    const newText = prompt('Edit task:', task.text);
    if (newText) setTasks(tasks.map((t) => (t.id === task.id ? { ...t, text: newText } : t)));
  };

  const filtered = tasks
    .filter((t) => (filter === 'Active' ? !t.completed : filter === 'Completed' ? t.completed : true))
    .filter((t) => (selectedCategory === 'all' ? true : t.category === selectedCategory));

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  const handleLogout = () => alert('Logged out');

  return (
    <>
      <Header user="Alex" onLogout={handleLogout} />
      <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <CategoriesSidebar categories={categories} selected={selectedCategory} onSelect={setSelectedCategory} />
            <div className="md:col-span-3">
              <TaskHeader user="Alex" today={new Date()} />
              <AddTaskForm onAdd={addTask} />
              <TaskFilters filter={filter} setFilter={setFilter} counts={counts} />
              <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Dashboard;