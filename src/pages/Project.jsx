import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectData } from '../data/projectData';
import PageWrapper from '../components/PageWrapper';
import {
  Leaf, Milestone, Award, CheckCircle, AlertOctagon,
  HelpCircle, Users, BarChart3, ZoomIn, X, Camera
} from 'lucide-react';

export default function Project() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const containerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <PageWrapper>
      {/* Background decoration */}
      <div className="blob-container">
        <div className="blob blob-1" style={{ top: '10%', left: '-15%', width: '500px', height: '500px' }}></div>
        <div className="blob blob-2" style={{ bottom: '15%', right: '-10%', width: '400px', height: '400px' }}></div>
      </div>

      {/* Hero Header */}
      <section className="project-header-section" style={{ paddingTop: '120px' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lecturer-badge"
            style={{ background: 'var(--accent-primary)', marginBottom: '16px' }}
          >
            Social Responsibility Project Showcase
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="project-title"
          >
            "{projectData.title}"
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="project-subtitle"
          >
            {projectData.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="section" style={{ padding: '20px 0 80px 0' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>

          {/* Overview & Objectives */}
          <div className="project-intro-grid" style={{ marginBottom: '60px' }}>
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="project-overview-content"
            >
              <div className="glass-panel project-card-box">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Leaf size={20} style={{ color: 'var(--accent-primary)' }} /> Project Overview
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
                  {projectData.overview}
                </p>
              </div>

              <div className="glass-panel project-card-box">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Milestone size={20} style={{ color: 'var(--accent-primary)' }} /> Key Objectives
                </h3>
                <ul className="objectives-list">
                  {projectData.objectives.map((obj, i) => (
                    <li key={i} className="objective-item">
                      <CheckCircle size={18} />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Metrics and Impact Cards */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
            >
              <div className="project-stats-grid">
                {projectData.impact.map((metric, idx) => (
                  <div key={idx} className="glass-panel project-stat-box">
                    <span className="project-stat-num">{metric.metric}</span>
                    <span className="project-stat-lbl">{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="glass-panel project-card-box" style={{ flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={20} style={{ color: 'var(--accent-primary)' }} /> Team Role &amp; Focus
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Collaborating in a group of 5 students, I primarily coordinated the Digital Solution Development (designing the QR code quiz in React) and assisted in stall logistics and seed packet decoration.
                </p>
              </div>
            </motion.div>
          </div>

          <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '60px 0' }} />

          {/* Timeline Section */}
          <div style={{ marginBottom: '80px' }}>
            <h2 className="section-title">Project Journey</h2>
            <p className="section-subtitle">
              A step-by-step chronicled timeline outlining the initiation, construction, and launch of the stall.
            </p>

            <div className="timeline-v2">
              {projectData.journey.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                  className="timeline-v2-item"
                >
                  <div className="timeline-v2-connector">
                    <div className="timeline-v2-dot">{idx + 1}</div>
                    {idx < projectData.journey.length - 1 && <div className="timeline-v2-line"></div>}
                  </div>
                  <div className="glass-panel timeline-v2-card">
                    <span className="timeline-date">{item.date}</span>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '60px 0' }} />

          {/* Skills and Challenges Alternating Sections */}
          <div className="content-row">
            {/* Skills developed */}
            <div className="content-row-text">
              <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Skills Developed</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Refining a balanced combination of communication skills, structural thinking, and design capabilities.
              </p>
              <div className="skills-progress-container" style={{ marginTop: '16px' }}>
                {projectData.skillsDeveloped.map((skill, idx) => (
                  <div key={idx} className="skill-bar-item">
                    <h5>
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </h5>
                    <div className="skill-bar-bg">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="skill-bar-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel content-row-card">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={20} style={{ color: 'var(--accent-primary)' }} /> Key Learnings
              </h3>
              <ul className="objectives-list">
                {projectData.learnings.map((learn, i) => (
                  <li key={i} className="objective-item">
                    <CheckCircle size={18} style={{ color: 'var(--success-color)' }} />
                    <span style={{ fontSize: '0.95rem' }}>{learn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="content-row" style={{ marginTop: '40px' }}>
            {/* Challenges faced */}
            <div className="content-row-text">
              <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Challenges Faced</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Applying agile troubleshooting and collaborative team dynamics to resolve unexpected complications.
              </p>
            </div>

            <div className="glass-panel content-row-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {projectData.challengesFaced.map((ch, idx) => (
                <div key={idx} style={{ borderBottom: idx === 0 ? '1px solid var(--border-color)' : 'none', paddingBottom: idx === 0 ? '16px' : '0' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.05rem', color: 'var(--error-color)', marginBottom: '6px' }}>
                    <AlertOctagon size={16} /> {ch.challenge}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <strong>Action Taken:</strong> {ch.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '60px 0' }} />

          {/* Reflection */}
          <div className="glass-panel" style={{ padding: '40px', marginBottom: '60px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={22} style={{ color: 'var(--accent-primary)' }} /> Personal Reflection
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7', fontStyle: 'italic', borderLeft: '3px solid var(--accent-primary)', paddingLeft: '20px' }}>
              "{projectData.reflection}"
            </p>
          </div>

          <hr style={{ border: 'none', height: '1px', background: 'var(--border-color)', margin: '60px 0' }} />

          {/* Gallery Section */}
          <div id="gallery">
            <h2 className="section-title">Project Gallery</h2>
            <p className="section-subtitle">
              Interactive vector representations of different stages in the stall event. Click any item to expand.
            </p>

            <motion.div
              variants={containerVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-60px' }}
              className="gallery-grid"
            >
              {projectData.gallery.map((photo) => (
                <motion.div
                  key={photo.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setLightboxPhoto(photo)}
                  className="gallery-card"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div className="gallery-info">
                    <h5>{photo.title}</h5>
                    <p>Click to zoom image</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* Lightbox Pop-up Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={() => setLightboxPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lightbox-content-card"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxPhoto(null)}
                className="lightbox-close-btn"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Large Image Vector container */}
              <div className="lightbox-image-box">
                <img
                  src={lightboxPhoto.image}
                  alt={lightboxPhoto.title}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }}
                />
              </div>

              {/* Description */}
              <div className="lightbox-text-box">
                <h4>{lightboxPhoto.title}</h4>
                <p>{lightboxPhoto.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </PageWrapper>
  );
}
