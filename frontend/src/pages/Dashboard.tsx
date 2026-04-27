import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import EventCard from '../components/EventCard';
import { LayoutDashboard, Calendar, Bell, Settings, Plus, Search, Filter } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events');
      setEvents(response.data);
    } catch (err) {
      console.error('Failed to fetch events', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId: string) => {
    try {
      await api.post(`/registrations`, { eventId });
      alert('Successfully registered!');
      fetchEvents();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to register');
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0', display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2.5rem' }}>
      {/* Sidebar */}
      <aside style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
        <SidebarItem icon={<Calendar size={20} />} label="All Events" active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')} />
        {user?.role === 'student' && (
          <SidebarItem icon={<Bell size={20} />} label="My Registrations" active={activeTab === 'my-events'} onClick={() => setActiveTab('my-events')} />
        )}
        {(user?.role === 'club_owner' || user?.role === 'admin') && (
          <SidebarItem icon={<Plus size={20} />} label="Manage Events" active={activeTab === 'manage'} onClick={() => setActiveTab('manage')} />
        )}
        <SidebarItem icon={<Settings size={20} />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </aside>

      {/* Main Content */}
      <main>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>
              Hello, <span className="gradient-text">{user?.name}</span>
            </h2>
            <p style={{ color: 'var(--text-muted)' }}>
              {activeTab === 'upcoming' ? 'Browse and discover exciting campus events' : 'Manage your activities'}
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input type="text" placeholder="Search events..." style={{ paddingLeft: '2.5rem', width: '250px' }} />
            </div>
            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} /> Filters
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '4rem', textAlign: 'center' }}>
            <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 600 }}>Loading events...</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {events.length > 0 ? (
              events.map((event: any) => (
                <EventCard 
                  key={event._id} 
                  event={event} 
                  onRegister={user?.role === 'student' ? handleRegister : undefined} 
                />
              ))
            ) : (
              <div style={{ gridColumn: '1 / -1', padding: '4rem', textAlign: 'center', background: 'var(--glass)', borderRadius: '1rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>No events found. Check back later!</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.75rem', 
      padding: '0.75rem 1rem', 
      borderRadius: '0.75rem',
      width: '100%',
      textAlign: 'left',
      background: active ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
      color: active ? 'var(--primary)' : 'var(--text-muted)',
      fontWeight: active ? 600 : 500,
      border: active ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent'
    }}
  >
    {icon}
    {label}
  </button>
);

export default Dashboard;
