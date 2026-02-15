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

const CalendarGrid = ({ view, currentDate, events, onEventClick }) => {
  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const categoryColor = (cat) => {
    switch (cat) {
      case 'meeting': return 'bg-indigo-100 text-indigo-700';
      case 'deadline': return 'bg-red-100 text-red-700';
      case 'milestone': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  return (
    <div className="col-span-12 lg:col-span-9 bg-white rounded-2xl border border-slate-100 p-4">
      <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium text-slate-500 mb-2">
        {weekDays.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {cells.map((day, idx) => (
          <div
            key={idx}
            className={`h-24 rounded-lg border border-slate-100 p-2 relative ${day && new Date(year, month, day).toDateString() === today.toDateString() ? 'bg-indigo-50 border-indigo-200' : ''} ${day ? 'hover:bg-slate-50 cursor-pointer' : ''}`}
            onClick={() => day && onEventClick(new Date(year, month, day))}
          >
            {day && (
              <>
                <div className="text-sm font-semibold text-slate-700">{day}</div>
                <div className="mt-1 space-y-1">
                  {events
                    .filter((e) => new Date(e.date).toDateString() === new Date(year, month, day).toDateString())
                    .slice(0, 2)
                    .map((e) => (
                      <div key={e.id} className={`text-xs px-2 py-1 rounded-full truncate ${categoryColor(e.category)}`}>
                        {e.title}
                      </div>
                    ))}
                  {events.filter((e) => new Date(e.date).toDateString() === new Date(year, month, day).toDateString()).length > 2 && (
                    <div className="text-xs text-slate-500">+{events.filter((e) => new Date(e.date).toDateString() === new Date(year, month, day).toDateString()).length - 2} more</div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const EventCreationModal = ({ open, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('meeting');
  const handleSave = () => {
    // TODO: connect API endpoint
    onSave({ title, date, time, location, category });
    onClose();
    setTitle('');
    setDate('');
    setTime('');
    setLocation('');
    setCategory('meeting');
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-soft w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Create Event</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><Icon name="X" className="w-5 h-5" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Event title" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2" placeholder="Meeting room or link" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-2">
              <option value="meeting">Meeting</option>
              <option value="deadline">Deadline</option>
              <option value="milestone">Milestone</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95 transition">Cancel</button>
          <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition">Save</button>
        </div>
      </div>
    </div>
  );
};

const EventDetailsPopup = ({ event, onClose }) => {
  if (!event) return null;
  const categoryColor = (cat) => {
    switch (cat) {
      case 'meeting': return 'bg-indigo-100 text-indigo-700';
      case 'deadline': return 'bg-red-100 text-red-700';
      case 'milestone': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-soft w-full max-w-sm p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="font-semibold text-slate-900">{event.title}</div>
            <div className={`inline-block mt-2 text-xs px-2 py-1 rounded-full ${categoryColor(event.category)}`}>{event.category}</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><Icon name="X" className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2"><Icon name="Calendar" className="w-4 h-4" /> {new Date(event.date).toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          <div className="flex items-center gap-2"><Icon name="Clock" className="w-4 h-4" /> {event.time}</div>
          {event.location && <div className="flex items-center gap-2"><Icon name="MapPin" className="w-4 h-4" /> {event.location}</div>}
        </div>
        <div className="mt-4 flex gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700 active:scale-95 transition">Join</button>
          <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-sm hover:bg-slate-50 active:scale-95 transition">Edit</button>
        </div>
      </div>
    </div>
  );
};

const TimeZoneSelector = ({ value, onChange }) => {
  const zones = ['UTC', 'EST', 'CST', 'MST', 'PST', 'GMT+1', 'GMT+2', 'GMT+3', 'JST'];
  return (
    <div className="col-span-12 lg:col-span-3">
      <label className="block text-sm font-medium text-slate-700 mb-2">Time Zone</label>
      <select value={value} onChange={onChange} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
        {zones.map((z) => (
          <option key={z} value={z}>{z}</option>
        ))}
      </select>
    </div>
  );
};

const DailyAgenda = ({ events }) => {
  const today = new Date().toDateString();
  const todayEvents = events.filter((e) => new Date(e.date).toDateString() === today);
  const categoryColor = (cat) => {
    switch (cat) {
      case 'meeting': return 'bg-indigo-100 text-indigo-700';
      case 'deadline': return 'bg-red-100 text-red-700';
      case 'milestone': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };
  return (
    <div className="col-span-12 lg:col-span-3">
      <div className="rounded-2xl border border-slate-100 bg-white p-4">
        <div className="font-semibold text-slate-900 mb-3">Today’s Agenda</div>
        <div className="space-y-3">
          {todayEvents.length === 0 && <div className="text-sm text-slate-500">No events today.</div>}
          {todayEvents.map((e) => (
            <div key={e.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50">
              <div>
                <div className="font-medium text-slate-900 text-sm">{e.title}</div>
                <div className="text-xs text-slate-500">{e.time}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${categoryColor(e.category)}`}>{e.category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EventCategories = ({ selected, onSelect }) => {
  const cats = [
    { id: 'meeting', label: 'Meeting', color: 'bg-indigo-100 text-indigo-700' },
    { id: 'deadline', label: 'Deadline', color: 'bg-red-100 text-red-700' },
    { id: 'milestone', label: 'Milestone', color: 'bg-green-100 text-green-700' }
  ];
  return (
    <div className="col-span-12 lg:col-span-3">
      <div className="font-semibold text-slate-900 mb-3">Categories</div>
      <div className="space-y-2">
        {cats.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition ${selected === c.id ? 'bg-indigo-50 text-indigo-600' : 'hover:bg-slate-50 text-slate-700'}`}
          >
            <span className="text-sm">{c.label}</span>
            <span className={`text-xs px-2 py-1 rounded-full ${c.color}`}>{c.id}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [events, setEvents] = useState([
    { id: 1, title: 'Design Review', date: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString().split('T')[0], time: '14:00', location: 'Zoom', category: 'meeting' },
    { id: 2, title: 'Sprint Deadline', date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split('T')[0], time: '18:00', location: '', category: 'deadline' },
    { id: 3, title: 'Launch Milestone', date: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0], time: '10:00', location: 'Office', category: 'milestone' }
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [popupEvent, setPopupEvent] = useState(null);
  const [timeZone, setTimeZone] = useState('UTC');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const filteredEvents = selectedCategory ? events.filter((e) => e.category === selectedCategory) : events;
  const handleSaveEvent = (newEvent) => {
    // TODO: connect API endpoint
    setEvents([...events, { ...newEvent, id: Date.now() }]);
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Calendar</h1>
          <div className="flex items-center gap-3">
            <button onClick={() => setModalOpen(true)} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition flex items-center gap-2">
              <Icon name="Plus" className="w-4 h-4" /> New Event
            </button>
            <div className="flex rounded-lg border border-slate-200 bg-white">
              <button onClick={() => setView('month')} className={`px-3 py-2 text-sm rounded-l-lg ${view === 'month' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-50'}`}>Month</button>
              <button onClick={() => setView('week')} className={`px-3 py-2 text-sm rounded-r-lg ${view === 'week' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-50'}`}>Week</button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          <CalendarGrid view={view} currentDate={currentDate} events={filteredEvents} onEventClick={setPopupEvent} />
          <DailyAgenda events={filteredEvents} />
          <TimeZoneSelector value={timeZone} onChange={(e) => setTimeZone(e.target.value)} />
          <EventCategories selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>
      </main>
      <EventCreationModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSaveEvent} />
      <EventDetailsPopup event={popupEvent} onClose={() => setPopupEvent(null)} />
      <Footer />
    </div>
  );
};

export default Calendar;