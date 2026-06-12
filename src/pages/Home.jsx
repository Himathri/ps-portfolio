import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { studentData } from '../data/studentData';
import PageWrapper from '../components/PageWrapper';
import { ArrowRight, GraduationCap, Calendar, UserCheck, Fingerprint } from 'lucide-react';

export default function Home() {
  // Container variant to stagger children animations
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
    }
  };

  return (
    <PageWrapper>
      <section className="hero-section">
        {/* Animated Background Blobs */}
        <div className="blob-container">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="hero-grid"
          >
            {/* Left Column: Heading and Summary */}
            <div className="hero-content">
              <motion.span 
                variants={itemVariants} 
                className="lecturer-badge"
                style={{ fontSize: '0.9rem', padding: '6px 16px', marginBottom: '16px' }}
              >
                Academic Portfolio
              </motion.span>
              <motion.h1 variants={itemVariants} className="hero-title">
                Professional Skills <br />
                <span className="logo-text">Learning Journey</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="hero-subtitle">
                A premium digital showcase charting my academic experiences, lecturer insights, team-based community project work, and personal growth throughout the Professional Skills module.
              </motion.p>
              
              <motion.div variants={itemVariants} className="hero-buttons">
                <Link to="/journey" style={{ display: 'inline-block' }}>
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn btn-primary"
                  >
                    Explore My Journey <ArrowRight size={18} />
                  </motion.button>
                </Link>
                <Link to="/about" style={{ display: 'inline-block' }}>
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn btn-secondary"
                  >
                    About Me
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Profile Card */}
            <motion.div 
              variants={itemVariants}
              className="profile-card-wrapper"
            >
              <div className="profile-card glass-panel">
                <div className="profile-img-container">
                  <img 
                    src={studentData.profileImage} 
                    alt={studentData.name} 
                    className="profile-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <h2 className="profile-name">{studentData.name}</h2>
                <div className="profile-id">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Fingerprint size={14} /> {studentData.studentId}
                  </span>
                </div>
                
                <div style={{ marginTop: '10px' }}>
                  <div className="profile-info-item">
                    <GraduationCap size={18} />
                    <span>{studentData.course}</span>
                  </div>
                  <div className="profile-info-item">
                    <Calendar size={18} />
                    <span>Academic Year: {studentData.academicYear}</span>
                  </div>
                  <div className="profile-info-item">
                    <UserCheck size={18} />
                    <span>Professional Skills (PS) Module</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
