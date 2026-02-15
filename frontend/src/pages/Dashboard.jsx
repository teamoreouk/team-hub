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

const WelcomeHeader = () => {
  const [user] = useState({ name: 'Alex' });
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';
  return (
    <div className="mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{greeting}, {user.name} 👋</h1>
      <p className="mt-2 text-slate-600">Here’s what’s happening with your projects today.</p>
    </div>
  );
};

const ActiveProjectsGrid = () => {
  const [projects] = useState([
    { id: 1, name: 'Website Redesign', progress: 75, status: 'On Track', due: 'Jun 30', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop&auto=format' },
    { id: 2, name: 'Mobile App Launch', progress: 45, status: 'At Risk', due: 'Jul 15', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop&auto=format' },
    { id: 3, name: 'Brand Campaign', progress: 90, status: 'Completed', due: 'Jun 25', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&auto=format' }
  ]);
  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Active Projects</h2>
        <button className="text-sm text-indigo-600 hover:underline">View all</button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="rounded-2xl border border-slate-100 bg-white p-4 hover:shadow-soft transition">
            <img
              src={p.img}
              alt={p.name}
              className="h-32 w-full object-cover rounded-xl mb-3"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x200/1a1a2e/eaeaea?text=Project'; }}
            />
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-slate-900">{p.name}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${p.status === 'On Track' ? 'bg-green-100 text-green-700' : p.status === 'At Risk' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'}`}>{p.status}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
              <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${p.progress}%` }}></div>
            </div>
            <div className="text-xs text-slate-500 flex items-center justify-between">
              <span>{p.progress}% complete</span>
              <span>Due {p.due}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TodaysTasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Review design mockups', priority: 'high', done: false },
    { id: 2, title: 'Update project timeline', priority: 'medium', done: false },
    { id: 3, title: 'Send meeting notes', priority: 'low', done: true }
  ]);
  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const priorityColor = (p) => p === 'high' ? 'bg-red-100 text-red-700' : p === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700';
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Today’s Tasks</h2>
        <button className="text-sm text-indigo-600 hover:underline">+ Add</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 space-y-3">
        {tasks.map((t) => (
          <div key={t.id} className="flex items-center gap-3">
            <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} className="rounded text-indigo-600" />
            <span className={`flex-1 ${t.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>{t.title}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${priorityColor(t.priority)}`}>{t.priority}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentMessages = () => {
  const [messages] = useState([
    { id: 1, sender: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', text: 'Can we sync on the new designs?', time: '10 min ago', unread: true },
    { id: 2, sender: 'Liam Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', text: 'Updated the timeline doc', time: '1 hour ago', unread: true },
    { id: 3, sender: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', text: 'Great work on the presentation!', time: '3 hours ago', unread: false }
  ]);
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Recent Messages</h2>
        <button className="text-sm text-indigo-600 hover:underline">View all</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white divide-y divide-slate-100">
        {messages.map((m) => (
          <div key={m.id} className="p-4 flex items-center gap-3 hover:bg-slate-50 cursor-pointer">
            <div className="relative">
              <img
                src={m.avatar}
                alt={m.sender}
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=User'; }}
              />
              {m.unread && <span className="absolute top-0 right-0 w-3 h-3 bg-indigo-600 rounded-full border-2 border-white"></span>}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-900">{m.sender}</span>
                <span className="text-xs text-slate-500">{m.time}</span>
              </div>
              <p className="text-sm text-slate-600 truncate">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const UpcomingEvents = () => {
  const [events] = useState([
    { id: 1, title: 'Design Review', time: '2:00 PM', date: 'Today' },
    { id: 2, title: 'Sprint Planning', time: '10:00 AM', date: 'Tomorrow' },
    { id: 3, title: 'Client Demo', time: '4:00 PM', date: 'Jul 5' }
  ]);
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Upcoming Events</h2>
        <button className="text-sm text-indigo-600 hover:underline">+ Add</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 space-y-3">
        {events.map((e) => (
          <div key={e.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50">
            <div>
              <div className="font-medium text-slate-900">{e.title}</div>
              <div className="text-sm text-slate-500">{e.date} at {e.time}</div>
            </div>
            <button className="text-indigo-600 hover:underline text-sm">Join</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const QuickActions = () => {
  const actions = [
    { label: 'New Project', icon: 'FolderPlus', color: 'bg-indigo-600 text-white' },
    { label: 'New Task', icon: 'PlusCircle', color: 'bg-white text-indigo-600 border border-indigo-200' },
    { label: 'Invite Team', icon: 'UserPlus', color: 'bg-white text-indigo-600 border border-indigo-200' }
  ];
  return (
    <div className="col-span-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Quick Actions</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {actions.map((a) => (
          <button key={a.label} className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-soft active:scale-95 transition ${a.color}`}>
            <Icon name={a.icon} className="w-5 h-5" />
            <span className="text-sm font-medium">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <WelcomeHeader />
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <ActiveProjectsGrid />
          <TodaysTasks />
          <RecentMessages />
          <UpcomingEvents />
          <QuickActions />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;