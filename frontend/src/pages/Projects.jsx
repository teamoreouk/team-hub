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

const ProjectHeader = () => (
  <div className="mb-6">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Website Redesign</h1>
        <p className="mt-2 text-slate-600 max-w-2xl">A complete overhaul of our company website to improve user experience, accessibility, and conversion rates.</p>
      </div>
      <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center gap-2 self-start">
        <Icon name="Settings" className="w-4 h-4" /> Project Settings
      </button>
    </div>
  </div>
);

const KanbanBoard = () => {
  const [columns, setColumns] = useState([
    { id: 'todo', title: 'To Do', color: 'bg-slate-100' },
    { id: 'inprogress', title: 'In Progress', color: 'bg-indigo-50' },
    { id: 'review', title: 'Review', color: 'bg-amber-50' },
    { id: 'done', title: 'Done', color: 'bg-green-50' }
  ]);
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Create wireframes', assignee: { name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format' }, due: 'Jun 28', column: 'todo' },
    { id: 2, title: 'Design homepage hero', assignee: { name: 'Liam', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' }, due: 'Jun 30', column: 'inprogress' },
    { id: 3, title: 'Build navigation component', assignee: { name: 'Priya', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' }, due: 'Jul 2', column: 'inprogress' },
    { id: 4, title: 'Accessibility audit', assignee: { name: 'Alex', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format' }, due: 'Jul 5', column: 'review' },
    { id: 5, title: 'Deploy staging site', assignee: { name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format' }, due: 'Jul 8', column: 'done' }
  ]);
  const [dragged, setDragged] = useState(null);
  const handleDrop = (e, colId) => {
    e.preventDefault();
    if (dragged) {
      setTasks(tasks.map(t => t.id === dragged ? { ...t, column: colId } : t));
      setDragged(null);
    }
  };
  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Kanban Board</h2>
        <button className="text-sm text-indigo-600 hover:underline">+ Add Column</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div
            key={col.id}
            className={`rounded-2xl ${col.color} p-3 min-h-[200px]`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-slate-800">{col.title}</span>
              <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded-full">{tasks.filter(t => t.column === col.id).length}</span>
            </div>
            <div className="space-y-3">
              {tasks.filter(t => t.column === col.id).map((t) => (
                <div
                  key={t.id}
                  draggable
                  onDragStart={() => setDragged(t.id)}
                  className="bg-white rounded-xl p-3 shadow-soft cursor-move hover:shadow-lg transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">{t.title}</span>
                    <Icon name="GripVertical" className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={t.assignee.avatar}
                        alt={t.assignee.name}
                        className="w-6 h-6 rounded-full object-cover"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
                      />
                      <span className="text-xs text-slate-600">{t.assignee.name}</span>
                    </div>
                    <span className="text-xs text-slate-500">Due {t.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TaskList = () => {
  const [tasks] = useState([
    { id: 1, title: 'Create wireframes', status: 'To Do', priority: 'high', assignee: 'Sarah', due: 'Jun 28' },
    { id: 2, title: 'Design homepage hero', status: 'In Progress', priority: 'medium', assignee: 'Liam', due: 'Jun 30' },
    { id: 3, title: 'Build navigation component', status: 'In Progress', priority: 'high', assignee: 'Priya', due: 'Jul 2' },
    { id: 4, title: 'Accessibility audit', status: 'Review', priority: 'low', assignee: 'Alex', due: 'Jul 5' },
    { id: 5, title: 'Deploy staging site', status: 'Done', priority: 'medium', assignee: 'Sarah', due: 'Jul 8' }
  ]);
  const priorityColor = (p) => p === 'high' ? 'bg-red-100 text-red-700' : p === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700';
  const statusColor = (s) => s === 'Done' ? 'bg-green-100 text-green-700' : s === 'Review' ? 'bg-amber-100 text-amber-700' : s === 'In Progress' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700';
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Task List</h2>
        <button className="text-sm text-indigo-600 hover:underline">+ Add</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white divide-y divide-slate-100">
        {tasks.map((t) => (
          <div key={t.id} className="p-4 flex items-center justify-between hover:bg-slate-50">
            <div className="flex-1">
              <div className="font-medium text-slate-900">{t.title}</div>
              <div className="text-sm text-slate-500 mt-1">Assigned to {t.assignee} • Due {t.due}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-2 py-1 rounded-full ${priorityColor(t.priority)}`}>{t.priority}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${statusColor(t.status)}`}>{t.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TeamMembers = () => {
  const [members] = useState([
    { id: 1, name: 'Sarah Chen', role: 'Designer', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', status: 'online' },
    { id: 2, name: 'Liam Johnson', role: 'Frontend Dev', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', status: 'online' },
    { id: 3, name: 'Priya Patel', role: 'Backend Dev', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', status: 'offline' },
    { id: 4, name: 'Alex Rivera', role: 'QA Lead', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', status: 'online' }
  ]);
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Team Members</h2>
        <button className="text-sm text-indigo-600 hover:underline">+ Invite</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 grid grid-cols-2 gap-4">
        {members.map((m) => (
          <div key={m.id} className="flex items-center gap-3">
            <div className="relative">
              <img
                src={m.avatar}
                alt={m.name}
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
              />
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${m.status === 'online' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
            </div>
            <div>
              <div className="font-medium text-slate-900 text-sm">{m.name}</div>
              <div className="text-xs text-slate-500">{m.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ActivityFeed = () => {
  const [activities] = useState([
    { id: 1, user: 'Sarah Chen', action: 'moved', target: 'Design homepage hero', time: '10 min ago', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format' },
    { id: 2, user: 'Liam Johnson', action: 'commented on', target: 'Build navigation component', time: '1 hour ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' },
    { id: 3, user: 'Priya Patel', action: 'completed', target: 'Accessibility audit', time: '3 hours ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' }
  ]);
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Activity Feed</h2>
        <button className="text-sm text-indigo-600 hover:underline">View all</button>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white divide-y divide-slate-100">
        {activities.map((a) => (
          <div key={a.id} className="p-4 flex items-center gap-3 hover:bg-slate-50">
            <img
              src={a.avatar}
              alt={a.user}
              className="w-8 h-8 rounded-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
            />
            <div className="flex-1 text-sm">
              <span className="font-medium text-slate-900">{a.user}</span>
              <span className="text-slate-600"> {a.action} </span>
              <span className="font-medium text-slate-900">{a.target}</span>
            </div>
            <div className="text-xs text-slate-500">{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AddTaskModal = ({ open, onClose }) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('Sarah');
  const [due, setDue] = useState('');
  const handleAdd = () => {
    // TODO: connect API endpoint
    onClose();
    setTitle('');
    setAssignee('Sarah');
    setDue('');
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-soft w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Add New Task</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><Icon name="X" className="w-5 h-5" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Enter task title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Assignee</label>
            <select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2">
              <option>Sarah</option>
              <option>Liam</option>
              <option>Priya</option>
              <option>Alex</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Due Date</label>
            <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
          </div>
        </div>
        <div className="mt-6 flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95 transition">Cancel</button>
          <button onClick={handleAdd} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Add Task</button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <ProjectHeader />
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <KanbanBoard />
          <TaskList />
          <TeamMembers />
          <ActivityFeed />
        </div>
      </main>
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 active:scale-95 transition grid place-items-center"
      >
        <Icon name="Plus" className="w-6 h-6" />
      </button>
      <AddTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Footer />
    </div>
  );
};

export default Projects;