import { motion } from 'framer-motion';
import { studentData } from '../data/studentData';
import PageWrapper from '../components/PageWrapper';
import { BookOpen, Users, Globe, Award, Heart, Briefcase, GraduationCap } from 'lucide-react';

const iconMap = {
  BookOpen: BookOpen,
  Users: Users,
  Globe: Globe
};

export default function About() {
  const containerVariants = {
    initial: {},
    animate: {
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <PageWrapper>
      {/* Background blobs for premium theme */}
      <div className="blob-container">
        <div className="blob blob-2" style={{ top: '20%', right: '-10%' }}></div>
        <div className="blob blob-1" style={{ bottom: '10%', left: '-10%', width: '300px', height: '300px' }}></div>
      </div>

      <section className="section" style={{ paddingTop: '120px' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="section-title">About Me</h1>
            <p className="section-subtitle">
              An overview of my academic foundation, future goals, and development through the Professional Skills module.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="about-grid"
          >
            {/* Left Column: Stats & Profile Card details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <motion.div variants={cardVariants} className="about-intro-card glass-panel">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '24px' }}>
                  <div className="profile-img-container" style={{ width: '130px', height: '130px' }}>
                    <img src={studentData.profileImage} alt={studentData.name} className="profile-img" />
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{studentData.name}</h3>
                  <span style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                    {studentData.studentId}
                  </span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '0.9rem' }}>
                    <GraduationCap size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{studentData.course}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '0.9rem' }}>
                    <Briefcase size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>University Student</span>
                  </div>
                </div>
              </motion.div>

              {/* Statistics Grid */}
              <div className="about-stats">
                {studentData.stats.map((stat, idx) => {
                  const IconComp = iconMap[stat.icon] || Award;
                  return (
                    <motion.div
                      key={idx}
                      variants={cardVariants}
                      whileHover={{ y: -5 }}
                      className="stat-card glass-panel"
                    >
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
                        <IconComp size={24} style={{ color: 'var(--accent-primary)' }} />
                      </div>
                      <span className="stat-val">{stat.value}</span>
                      <span className="stat-lbl">{stat.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Bio details */}
            <div className="about-text-section">
              {/* Introduction Card */}
              <motion.div variants={cardVariants} className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <UserCheckIcon /> Professional Summary
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {studentData.bio}
                </p>
              </motion.div>

              {/* Academic Background Card */}
              <motion.div variants={cardVariants} className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <GraduationIcon /> Academic Context
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {studentData.academicBackground}
                </p>
              </motion.div>

              {/* Personal Growth Card */}
              <motion.div variants={cardVariants} className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <GrowthIcon /> Module Growth &amp; Reflection
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', fontStyle: 'italic', borderLeft: '3px solid var(--accent-primary)', paddingLeft: '15px' }}>
                  "{studentData.personalGrowth}"
                </p>
              </motion.div>

              {/* Career Interests Card */}
              <motion.div variants={cardVariants} className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <InterestsIcon /> Core Fields &amp; Interests
                </h3>
                <div className="interest-tag-container">
                  {studentData.careerInterests.map((interest, i) => (
                    <span key={i} className="interest-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}

// Inline tiny helper icons for clean typography
function UserCheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-primary)' }}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
      <polyline points="16 11 18 13 22 9"></polyline>
    </svg>
  );
}

function GraduationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-primary)' }}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
    </svg>
  );
}

function GrowthIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-primary)' }}>
      <path d="M12 20v-8M16 12l-4-4-4 4M4 20h16"></path>
    </svg>
  );
}

function InterestsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-primary)' }}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );
}
