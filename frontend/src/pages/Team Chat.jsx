import React, { useState, useEffect, useRef } from 'react';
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

const ChannelSidebar = ({ activeChannel, setActiveChannel }) => {
  const [channels] = useState([
    { id: 'general', name: '# general', unread: 3 },
    { id: 'design', name: '# design', unread: 0 },
    { id: 'dev', name: '# dev', unread: 12 },
    { id: 'random', name: '# random', unread: 1 }
  ]);
  const [dms] = useState([
    { id: 'sarah', name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', status: 'online', unread: 2 },
    { id: 'liam', name: 'Liam Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', status: 'online', unread: 0 },
    { id: 'priya', name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', status: 'offline', unread: 0 }
  ]);
  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col">
      <div className="p-4 border-b border-slate-100">
        <div className="font-semibold text-slate-900">Channels</div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {channels.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveChannel(c.id)}
            className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition ${activeChannel === c.id ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'}`}
          >
            <span className="text-sm font-medium">{c.name}</span>
            {c.unread > 0 && <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">{c.unread}</span>}
          </button>
        ))}
        <div className="pt-4 mt-4 border-t border-slate-100">
          <div className="font-semibold text-slate-900 mb-2">Direct Messages</div>
          {dms.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveChannel(d.id)}
              className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition ${activeChannel === d.id ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'}`}
            >
              <div className="flex items-center gap-2">
                <div className="relative">
                  <img
                    src={d.avatar}
                    alt={d.name}
                    className="w-6 h-6 rounded-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
                  />
                  <span className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-white ${d.status === 'online' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                </div>
                <span className="text-sm">{d.name}</span>
              </div>
              {d.unread > 0 && <span className="text-xs bg-indigo-600 text-white px-2 py-0.5 rounded-full">{d.unread}</span>}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

const MessageThread = ({ activeChannel }) => {
  const [messages] = useState([
    { id: 1, sender: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', text: 'Hey team, just pushed the new designs to Figma!', time: '10:23 AM', me: false },
    { id: 2, sender: 'You', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', text: 'Looks great! I’ll start implementing the header today.', time: '10:25 AM', me: true },
    { id: 3, sender: 'Liam Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', text: 'Awesome, let me know if you need help with the responsive breakpoints.', time: '10:27 AM', me: false },
    { id: 4, sender: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', text: 'Also, please review the color palette updates I made.', time: '10:28 AM', me: false },
    { id: 5, sender: 'You', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', text: 'Will do! I’ll check the contrast ratios as well.', time: '10:30 AM', me: true }
  ]);
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  return (
    <div className="flex-1 flex flex-col bg-white">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="font-semibold text-slate-900"># {activeChannel}</div>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Phone" className="w-5 h-5 text-slate-600" /></button>
          <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Video" className="w-5 h-5 text-slate-600" /></button>
          <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Info" className="w-5 h-5 text-slate-600" /></button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-3 ${m.me ? 'flex-row-reverse' : ''}`}>
            <img
              src={m.avatar}
              alt={m.sender}
              className="w-8 h-8 rounded-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
            />
            <div className={`max-w-md ${m.me ? 'items-end' : ''}`}>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-slate-900">{m.sender}</span>
                <span className="text-xs text-slate-500">{m.time}</span>
              </div>
              <div className={`mt-1 px-4 py-2 rounded-2xl ${m.me ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                {m.text}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const handleSend = () => {
    if (text.trim()) {
      onSend(text.trim());
      setText('');
      setTyping(false);
    }
  };
  useEffect(() => {
    if (text) {
      setTyping(true);
      const t = setTimeout(() => setTyping(false), 1000);
      return () => clearTimeout(t);
    } else {
      setTyping(false);
    }
  }, [text]);
  return (
    <div className="px-6 py-4 border-t border-slate-100 bg-white">
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Paperclip" className="w-5 h-5 text-slate-600" /></button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button className="p-2 rounded-full hover:bg-slate-100"><Icon name="Smile" className="w-5 h-5 text-slate-600" /></button>
        <button onClick={handleSend} className="px-4 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center gap-2">
          <Icon name="Send" className="w-4 h-4" />
        </button>
      </div>
      {typing && <TypingIndicator />}
    </div>
  );
};

const TypingIndicator = () => (
  <div className="text-xs text-slate-500 mt-2">Someone is typing...</div>
);

const UserList = () => {
  const [users] = useState([
    { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', status: 'online', role: 'Designer' },
    { id: 2, name: 'Liam Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format', status: 'online', role: 'Frontend Dev' },
    { id: 3, name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', status: 'away', role: 'Backend Dev' },
    { id: 4, name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', status: 'online', role: 'QA Lead' }
  ]);
  return (
    <aside className="w-56 bg-white border-l border-slate-100 p-4">
      <div className="font-semibold text-slate-900 mb-3">Online — {users.filter(u => u.status === 'online').length}</div>
      <div className="space-y-3">
        {users.map((u) => (
          <div key={u.id} className="flex items-center gap-2">
            <div className="relative">
              <img
                src={u.avatar}
                alt={u.name}
                className="w-8 h-8 rounded-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/100x100/1a1a2e/eaeaea?text=U'; }}
              />
              <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border border-white ${u.status === 'online' ? 'bg-green-500' : u.status === 'away' ? 'bg-amber-500' : 'bg-slate-300'}`}></span>
            </div>
            <div>
              <div className="text-sm font-medium text-slate-900">{u.name}</div>
              <div className="text-xs text-slate-500">{u.role}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

const FileUploadArea = ({ onDrop }) => {
  const [dragOver, setDragOver] = useState(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    onDrop(files);
  };
  return (
    <div
      className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity ${dragOver ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <div className="absolute inset-4 border-2 border-dashed border-indigo-600 rounded-2xl flex flex-col items-center justify-center">
        <Icon name="UploadCloud" className="w-12 h-12 text-indigo-600 mb-2" />
        <div className="text-indigo-600 font-semibold">Drop files to upload</div>
      </div>
    </div>
  );
};

const TeamChat = () => {
  const [activeChannel, setActiveChannel] = useState('general');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&auto=format', text: 'Hey team, just pushed the new designs to Figma!', time: '10:23 AM', me: false },
    { id: 2, sender: 'You', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', text: 'Looks great! I’ll start implementing the header today.', time: '10:25 AM', me: true }
  ]);
  const handleSend = (text) => {
    const now = new Date();
    const newMsg = {
      id: messages.length + 1,
      sender: 'You',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
      text,
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      me: true
    };
    setMessages([...messages, newMsg]);
  };
  const handleFileDrop = (files) => {
    // TODO: connect API endpoint
    console.log('Files dropped:', files);
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <div className="flex h-[calc(100vh-64px)]">
        <ChannelSidebar activeChannel={activeChannel} setActiveChannel={setActiveChannel} />
        <div className="flex-1 flex flex-col">
          <MessageThread activeChannel={activeChannel} />
          <MessageInput onSend={handleSend} />
        </div>
        <UserList />
      </div>
      <FileUploadArea onDrop={handleFileDrop} />
      <Footer />
    </div>
  );
};

export default TeamChat;