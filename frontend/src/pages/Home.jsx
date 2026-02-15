import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-soft' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-indigo-600">CollabFlow</div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
          <a href="#testimonials" className="hover:text-indigo-600">Testimonials</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Bell" className="w-5 h-5 text-slate-700"/></button>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Sign In</button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-50 text-slate-600">
    <div className="container mx-auto px-4 md:px-6 py-12 grid md:grid-cols-4 gap-8">
      <div>
        <div className="text-xl font-bold text-indigo-600 mb-2">CollabFlow</div>
        <p className="text-sm">Empowering teams to build together.</p>
      </div>
      <div>
        <div className="font-semibold mb-2">Product</div>
        <ul className="space-y-1 text-sm"><li><a href="#features" className="hover:text-indigo-600">Features</a></li><li><a href="#pricing" className="hover:text-indigo-600">Pricing</a></li></ul>
      </div>
      <div>
        <div className="font-semibold mb-2">Company</div>
        <ul className="space-y-1 text-sm"><li><a href="#" className="hover:text-indigo-600">About</a></li><li><a href="#" className="hover:text-indigo-600">Careers</a></li></ul>
      </div>
      <div>
        <div className="font-semibold mb-2">Support</div>
        <ul className="space-y-1 text-sm"><li><a href="#" className="hover:text-indigo-600">Help Center</a></li><li><a href="#" className="hover:text-indigo-600">Contact</a></li></ul>
      </div>
    </div>
    <div className="border-t border-slate-200 text-center text-xs py-6">© 2024 CollabFlow. All rights reserved.</div>
  </footer>
);

const Hero = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-300 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <h1 className={`text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Collaborate seamlessly<br/>with your team
          </h1>
          <p className={`mt-4 text-lg text-slate-600 max-w-lg transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            Bring your projects, chats, and schedules together in one intuitive platform designed for modern teams.
          </p>
          <div className={`mt-8 flex gap-4 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Link to="/signup" className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Get Started Free</Link>
            <a href="#features" className="px-6 py-3 rounded-lg bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50 active:scale-95 transition">See Features</a>
          </div>
        </div>
        <div className="relative h-80 md:h-96">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
            alt="Team collaboration"
            className="rounded-2xl shadow-soft w-full h-full object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Hero'; }}
          />
        </div>
      </div>
    </section>
  );
};

const FeaturesOverview = () => {
  const feats = [
    { icon: 'Trello', title: 'Project Boards', desc: 'Organize tasks with Kanban-style boards and track progress at a glance.' },
    { icon: 'MessageCircle', title: 'Real-time Chat', desc: 'Discuss ideas instantly with threaded conversations and mentions.' },
    { icon: 'Calendar', title: 'Shared Calendar', desc: 'Keep everyone aligned with deadlines and meetings in one place.' },
    { icon: 'BarChart3', title: 'Analytics', desc: 'Gain insights into team productivity with built-in reports.' }
  ];
  return (
    <section id="features" className="py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Everything you need to work together</h2>
          <p className="mt-4 text-lg text-slate-600">A unified toolkit that adapts to your workflow.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
          {feats.map((f, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-soft transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-4">
                <Icon name={f.icon} className="w-6 h-6"/>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { step: 1, title: 'Create your workspace', desc: 'Set up a project space in seconds and invite your team.' },
    { step: 2, title: 'Organize with boards', desc: 'Add tasks, assign owners, and move cards as work progresses.' },
    { step: 3, title: 'Chat & collaborate', desc: 'Discuss tasks in real-time and share files without leaving the app.' },
    { step: 4, title: 'Track & improve', desc: 'Use analytics to spot bottlenecks and celebrate wins.' }
  ];
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">How it works</h2>
          <p className="mt-4 text-lg text-slate-600">Get productive in four simple steps.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">{s.step}</div>
                <div className="h-px bg-slate-200 flex-1 hidden lg:block"></div>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const [billing, setBilling] = useState('monthly');
  const plans = [
    { name: 'Starter', price: { monthly: 0, yearly: 0 }, desc: 'For small teams getting started.', features: ['Up to 3 projects', '5 GB storage', 'Community support'] },
    { name: 'Pro', price: { monthly: 12, yearly: 120 }, desc: 'For growing teams.', features: ['Unlimited projects', '100 GB storage', 'Priority support', 'Advanced analytics'], popular: true },
    { name: 'Enterprise', price: { monthly: 35, yearly: 350 }, desc: 'For large organizations.', features: ['Everything in Pro', 'SSO & SAML', 'Dedicated CSM', 'On-premise option'] }
  ];
  return (
    <section id="pricing" className="py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Choose your plan</h2>
          <p className="mt-4 text-lg text-slate-600">Start free and scale as you grow.</p>
          <div className="mt-6 inline-flex rounded-full bg-slate-100 p-1">
            <button onClick={() => setBilling('monthly')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${billing === 'monthly' ? 'bg-white shadow-soft text-slate-900' : 'text-slate-600'}`}>Monthly</button>
            <button onClick={() => setBilling('yearly')} className={`px-4 py-2 rounded-full text-sm font-medium transition ${billing === 'yearly' ? 'bg-white shadow-soft text-slate-900' : 'text-slate-600'}`}>Yearly</button>
          </div>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((p) => (
            <div key={p.name} className={`relative p-6 rounded-2xl border ${p.popular ? 'border-indigo-600 shadow-lg' : 'border-slate-200'} bg-white flex flex-col`}>
              {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold">Most Popular</div>}
              <h3 className="text-xl font-bold text-slate-900">{p.name}</h3>
              <p className="mt-1 text-slate-600">{p.desc}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900">${p.price[billing]}</span>
                <span className="text-slate-500">/{billing === 'monthly' ? 'mo' : 'yr'}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {p.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2"><Icon name="Check" className="w-4 h-4 text-indigo-600"/>{f}</li>
                ))}
              </ul>
              <button className={`mt-auto w-full mt-6 px-4 py-2 rounded-lg transition ${p.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50'} active:scale-95`}>Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CtaSignup = () => (
  <section className="py-12 md:py-24 lg:py-32 bg-indigo-600">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to transform your workflow?</h2>
      <p className="mt-4 text-lg text-indigo-100 max-w-2xl mx-auto">Join thousands of teams collaborating effortlessly on CollabFlow.</p>
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/signup" className="px-6 py-3 rounded-lg bg-white text-indigo-600 hover:bg-indigo-50 active:scale-95 transition">Start Free Trial</Link>
        <a href="#" className="px-6 py-3 rounded-lg border border-white text-white hover:bg-white/10 active:scale-95 transition">Schedule Demo</a>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    { name: 'Sarah Chen', role: 'Product Manager, TechNova', text: 'CollabFlow cut our project delivery time by 30%. The boards and chat integration is seamless.', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=200&h=200&fit=crop&auto=format' },
    { name: 'Liam Johnson', role: 'CTO, InnovateLab', text: 'Finally, a tool that adapts to how we actually work. The analytics help us spot bottlenecks early.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format' },
    { name: 'Priya Patel', role: 'Design Lead, CreativeCo', text: 'Our remote team feels closer than ever. The real-time updates keep everyone in sync.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format' }
  ];
  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Loved by teams worldwide</h2>
          <p className="mt-4 text-lg text-slate-600">See what our customers are saying.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6 md:gap-12">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-soft">
              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200/1a1a2e/eaeaea?text=User'; }}
                />
                <div>
                  <div className="font-semibold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}</div>
                </div>
              </div>
              <p className="mt-4 text-slate-700 italic">“{t.text}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => (
  <div className="min-h-screen bg-white">
    <Header />
    <main>
      <Hero />
      <FeaturesOverview />
      <HowItWorks />
      <Pricing />
      <CtaSignup />
      <Testimonials />
    </main>
    <Footer />
  </div>
);

export default Home;