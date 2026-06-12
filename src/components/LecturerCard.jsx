import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export default function LecturerCard({ lecturer, onClick }) {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="lecturer-card glass-panel"
      style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}
    >
      {/* Lecturer Photo Banner */}
      <div className="lecturer-card-image-wrapper">
        <img 
          src={lecturer.image} 
          alt={lecturer.name} 
          className="lecturer-card-img"
        />
        <div className="lecturer-card-overlay">
          <div className="lecturer-card-overlay-text">
            <span className="lecturer-badge">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', verticalAlign: 'middle' }}>
                <BookOpen size={12} /> {lecturer.lectureCount} {lecturer.lectureCount === 1 ? 'Lecture' : 'Lectures'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Lecturer Text Content */}
      <div className="lecturer-card-content">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 4px 0' }}>
          {lecturer.name}
        </h3>
        <h4 className="lecturer-card-title">
          {lecturer.title}
        </h4>
        <p className="lecturer-card-desc">
          {lecturer.description}
        </p>
      </div>
    </motion.div>
  );
}
