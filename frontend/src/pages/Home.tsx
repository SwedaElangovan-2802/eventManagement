import { motion } from 'framer-motion';
import { Calendar, Users, Shield, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section style={{ padding: '8rem 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(201, 104, 129, 0.1) 0%, transparent 70%)', zIndex: -1 }}></div>
        
        <div className="container" style={{ position: 'relative' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}
          >
            Manage Your <span className="gradient-text">Campus Events</span> <br /> 
            Like Never Before
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 3rem' }}
          >
            The ultimate platform for college students, clubs, and administrators to organize, discover, and register for events seamlessly.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}
          >
            <Link to="/register" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Create Account <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              Browse Events
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <FeatureCard 
              icon={<Calendar size={32} color="var(--primary)" />}
              title="Easy Organization"
              description="Clubs can create and manage events with detailed descriptions and venue bookings."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Users size={32} color="var(--secondary)" />}
              title="Student Engagement"
              description="Students can easily find and register for upcoming events and receive notifications."
              delay={0.4}
            />
            <FeatureCard 
              icon={<Zap size={32} color="var(--accent)" />}
              title="Live Updates"
              description="Stay updated with real-time notifications about event changes and registrations."
              delay={0.6}
            />
            <FeatureCard 
              icon={<Shield size={32} color="#10b981" />}
              title="Admin Control"
              description="Full administrative oversight for clubs, venues, and user permissions."
              delay={0.8}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card"
    style={{ display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s ease' }}
    whileHover={{ translateY: -10 }}
  >
    <div style={{ padding: '1rem', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '1rem', width: 'fit-content' }}>
      {icon}
    </div>
    <h3>{title}</h3>
    <p style={{ color: 'var(--text-muted)' }}>{description}</p>
  </motion.div>
);

export default Home;
