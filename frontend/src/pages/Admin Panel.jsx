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

const TeamMembersTable = () => {
  const [members, setMembers] = useState([
    { id: 1, name: 'Sarah Chen', email: 'sarah@example.com', role: 'Admin', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', lastActive: '2 hours ago' },
    { id: 2, name: 'Liam Johnson', email: 'liam@example.com', role: 'Manager', status: 'Active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', lastActive: '1 day ago' },
    { id: 3, name: 'Priya Patel', email: 'priya@example.com', role: 'Member', status: 'Inactive', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', lastActive: '5 days ago' }
  ]);
  const [sortKey, setSortKey] = useState('name');
  const [sortDir, setSortDir] = useState('asc');
  const sorted = [...members].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (valA < valB) return sortDir === 'asc' ? -1 : 1;
    if (valA > valB) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });
  const handleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };
  const roleColor = (role) => {
    switch (role) {
      case 'Admin': return 'bg-red-100 text-red-700';
      case 'Manager': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="rounded-2xl border border-slate-100 bg-white">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Team Members</h2>
          <button className="text-sm text-indigo-600 hover:underline">Export CSV</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('name')}>Name {sortKey === 'name' && (sortDir === 'asc' ? '↑' : '↓')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('role')}>Role {sortKey === 'role' && (sortDir === 'asc' ? '↑' : '↓')}</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Active</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {sorted.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-8 h-8 rounded-full object-cover"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
                    />
                    <span className="text-sm font-medium text-slate-900">{m.name}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{m.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full ${roleColor(m.role)}`}>{m.role}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-xs px-2 py-1 rounded-full ${m.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>{m.status}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{m.lastActive}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-indigo-600 hover:underline">Edit</button>
                    <button className="ml-3 text-red-600 hover:underline">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const InviteUserForm = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Member');
  const handleInvite = () => {
    // TODO: connect API endpoint
    alert(`Invited ${email} as ${role}`);
    setEmail('');
    setRole('Member');
  };
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Invite User</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="colleague@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2">
              <option>Admin</option>
              <option>Manager</option>
              <option>Member</option>
            </select>
          </div>
          <button onClick={handleInvite} className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center justify-center gap-2">
            <Icon name="Send" className="w-4 h-4" /> Send Invite
          </button>
        </div>
      </div>
    </div>
  );
};

const RoleManagement = () => {
  const [roles] = useState([
    { id: 1, name: 'Admin', permissions: ['All access'], users: 1 },
    { id: 2, name: 'Manager', permissions: ['Manage projects', 'Invite users'], users: 2 },
    { id: 3, name: 'Member', permissions: ['View projects', 'Comment'], users: 5 }
  ]);
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Roles & Permissions</h2>
        <div className="space-y-4">
          {roles.map((r) => (
            <div key={r.id} className="p-3 rounded-lg border border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-slate-900">{r.name}</div>
                <div className="text-xs text-slate-500">{r.users} users</div>
              </div>
              <div className="text-sm text-slate-600">{r.permissions.join(', ')}</div>
            </div>
          ))}
          <button className="w-full px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95 transition">+ Add Role</button>
        </div>
      </div>
    </div>
  );
};

const SystemSettings = () => {
  const [sso, setSso] = useState(true);
  const [mfa, setMfa] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('30');
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">System Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-900">SSO Enabled</div>
              <div className="text-xs text-slate-500">Allow SAML-based login</div>
            </div>
            <button onClick={() => setSso(!sso)} className={`relative w-10 h-6 rounded-full transition ${sso ? 'bg-indigo-600' : 'bg-slate-200'}`}>
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${sso ? 'translate-x-4' : ''}`} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-900">Require MFA</div>
              <div className="text-xs text-slate-500">Enforce two-factor auth</div>
            </div>
            <button onClick={() => setMfa(!mfa)} className={`relative w-10 h-6 rounded-full transition ${mfa ? 'bg-indigo-600' : 'bg-slate-200'}`}>
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${mfa ? 'translate-x-4' : ''}`} />
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Session Timeout (min)</label>
            <select value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2">
              <option value="15">15</option>
              <option value="30">30</option>
              <option value="60">60</option>
            </select>
          </div>
          <button className="w-full px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Save Settings</button>
        </div>
      </div>
    </div>
  );
};

const UsageAnalytics = () => {
  const stats = [
    { label: 'Active Users', value: 24, change: '+12%' },
    { label: 'Projects Created', value: 18, change: '+8%' },
    { label: 'Storage Used', value: '68%', change: '+5%' },
    { label: 'Avg. Session', value: '32m', change: '-3%' }
  ];
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Usage Analytics</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="p-4 rounded-xl bg-slate-50">
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
              <div className={`text-xs mt-1 ${s.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{s.change}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 h-32 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 text-sm">Chart placeholder</div>
      </div>
    </div>
  );
};

const ActivityLogs = () => {
  const [logs] = useState([
    { id: 1, user: 'Sarah Chen', action: 'Updated role for Liam', time: '2 hours ago', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format' },
    { id: 2, user: 'Liam Johnson', action: 'Created project "Website Redesign"', time: '1 day ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' },
    { id: 3, user: 'Priya Patel', action: 'Invited user alex@example.com', time: '3 days ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' }
  ]);
  return (
    <div className="col-span-12 lg:col-span-6">
      <div className="rounded-2xl border border-slate-100 bg-white p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Activity Logs</h2>
          <button className="text-sm text-indigo-600 hover:underline">View all</button>
        </div>
        <div className="space-y-3">
          {logs.map((l) => (
            <div key={l.id} className="flex items-center gap-3">
              <img
                src={l.avatar}
                alt={l.user}
                className="w-8 h-8 rounded-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
              />
              <div className="flex-1">
                <div className="text-sm text-slate-900">{l.user} <span className="text-slate-600">{l.action}</span></div>
                <div className="text-xs text-slate-500">{l.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AdminPanel = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Admin Panel</h1>
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <TeamMembersTable />
          <InviteUserForm />
          <RoleManagement />
          <SystemSettings />
          <UsageAnalytics />
          <ActivityLogs />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminPanel;