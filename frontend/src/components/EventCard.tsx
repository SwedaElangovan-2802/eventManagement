import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

interface EventProps {
  event: {
    _id: string;
    title: string;
    description: string;
    date: string;
    venue: { name: string };
    club: { name: string };
    capacity: number;
    registrationsCount?: number;
  };
  onRegister?: (id: string) => void;
}

const EventCard = ({ event, onRegister }: EventProps) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass-card"
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div style={{ marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.75rem', background: 'var(--primary)', color: 'white', borderRadius: '1rem', textTransform: 'uppercase' }}>
          {event.club.name}
        </span>
      </div>
      
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{event.title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>
        {event.description.length > 100 ? event.description.substring(0, 100) + '...' : event.description}
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <Calendar size={16} />
          {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <MapPin size={16} />
          {event.venue.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <Users size={16} />
          {event.registrationsCount || 0} / {event.capacity} Registered
        </div>
      </div>
      
      {onRegister && (
        <button 
          onClick={() => onRegister(event._id)}
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          Register Now <ArrowRight size={18} />
        </button>
      )}
    </motion.div>
  );
};

export default EventCard;
