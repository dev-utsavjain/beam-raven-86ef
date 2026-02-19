import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-white/20">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="font-semibold text-xl text-slate-900">TaskFlow</div>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-slate-700 hover:text-indigo-600 duration-300">Home</Link>
          <Link to="/features" className="text-slate-700 hover:text-indigo-600 duration-300">Features</Link>
          <Link to="/pricing" className="text-slate-700 hover:text-indigo-600 duration-300">Pricing</Link>
          <Link to="/login" className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 duration-300">Login</Link>
        </nav>
        <button className="md:hidden text-slate-700">
          <Icon name="Menu" size={24} />
        </button>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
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
};

const Hero = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => setVisible(true), []);
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-50">
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight transition-all duration-800 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Organize Your Life with TaskFlow
            </h1>
            <p className={`text-lg md:text-xl text-slate-600 max-w-lg transition-all duration-800 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Boost productivity, reduce stress, and achieve your goals faster with our intuitive task management platform.
            </p>
            <div className={`flex items-center gap-4 transition-all duration-800 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Link to="/signup" className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 duration-300 shadow-lg hover:shadow-indigo-300">
                Get Started
              </Link>
              <Link to="/demo" className="px-6 py-3 rounded-lg bg-white text-indigo-600 font-semibold border border-indigo-200 hover:bg-indigo-50 active:scale-95 duration-300">
                View Demo
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-200/40 rounded-3xl blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&auto=format"
              alt="Dashboard preview"
              className="relative w-full h-full object-cover rounded-2xl shadow-xl"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Dashboard';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: "Edit3",
      title: "Easy Task Creation",
      description: "Create tasks in seconds with natural language input and smart suggestions."
    },
    {
      icon: "FolderOpen",
      title: "Smart Categories",
      description: "Automatically organize tasks into projects with AI-powered categorization."
    },
    {
      icon: "BarChart2",
      title: "Progress Tracking",
      description: "Visualize your productivity with insightful charts and completion stats."
    }
  ];
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Key Benefits</h2>
          <p className="mt-4 text-lg text-slate-600">Everything you need to stay organized and productive.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {features.map((f, idx) => (
            <div key={idx} className="group p-6 rounded-2xl bg-white border border-indigo-100 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-100 duration-300">
              <div className="mb-4 w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white duration-300">
                <Icon name={f.icon} size={24} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-600">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      title: "Create Your Tasks",
      description: "Add tasks quickly with our smart input. Set priorities, due dates, and reminders."
    },
    {
      step: 2,
      title: "Organize & Categorize",
      description: "Group tasks into projects. Use tags and filters to stay focused on what matters."
    },
    {
      step: 3,
      title: "Track & Achieve",
      description: "Monitor progress with visual dashboards. Celebrate wins and optimize your workflow."
    }
  ];
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-indigo-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">How It Works</h2>
          <p className="mt-4 text-lg text-slate-600">Get started in three simple steps.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">{s.step}</div>
                <div className="h-px bg-indigo-200 hidden md:block flex-1"></div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{s.title}</h3>
              <p className="text-slate-600">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-slate-600 mb-8">Join thousands of users who have transformed their productivity with TaskFlow.</p>
          <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 active:scale-95 duration-300 shadow-lg hover:shadow-indigo-300">
            Sign Up for Free
            <Icon name="ArrowRight" size={20} />
          </Link>
          <p className="mt-4 text-sm text-slate-500">No credit card required • Free 14-day trial</p>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default Home;