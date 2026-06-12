import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { lecturerData } from '../data/lecturerData';
import PageWrapper from '../components/PageWrapper';
import { 
  ArrowLeft, ArrowRight, ChevronDown, BookOpen, 
  Lightbulb, CheckCircle2, AlertCircle, Sparkles, HelpCircle 
} from 'lucide-react';

export default function LecturerDetail() {
  const { lecturerId } = useParams();
  const navigate = useNavigate();

  // Find current lecturer and its index
  const lecturerIndex = lecturerData.findIndex((l) => l.id === lecturerId);
  const lecturer = lecturerData[lecturerIndex];

  // State to track active lecture index (first is open by default)
  const [openAccordion, setOpenAccordion] = useState(0);

  // Reset open accordion when lecturer changes
  useEffect(() => {
    setOpenAccordion(0);
  }, [lecturerId]);

  if (!lecturer) {
    return (
      <PageWrapper>
        <section className="section" style={{ paddingTop: '120px', textAlign: 'center' }}>
          <div className="container">
            <h2>Lecturer Not Found</h2>
            <p style={{ margin: '20px 0' }}>The lecturer you are looking for does not exist in our directory.</p>
            <Link to="/journey" className="btn btn-primary">
              <ArrowLeft size={16} /> Return to Journey
            </Link>
          </div>
        </section>
      </PageWrapper>
    );
  }

  // Prev/Next lecturer pagination
  const prevLecturer = lecturerData[(lecturerIndex - 1 + lecturerData.length) % lecturerData.length];
  const nextLecturer = lecturerData[(lecturerIndex + 1) % lecturerData.length];

  const handleAccordionToggle = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <PageWrapper>
      {/* Lecturer Banner */}
      <div 
        className="lecturer-detail-banner"
        style={{ backgroundImage: `url(${lecturer.banner})` }}
      >
        <div className="lecturer-detail-banner-overlay"></div>
        <div className="container lecturer-detail-banner-content">
          <div className="lecturer-avatar">
            <img src={lecturer.image} alt={lecturer.name} className="lecturer-avatar-img" />
          </div>
          <div className="lecturer-detail-header-text">
            <span className="lecturer-badge" style={{ background: 'var(--accent-primary)', marginBottom: '8px' }}>
              Lecturer Profile
            </span>
            <h1>{lecturer.name}</h1>
            <p className="lecturer-detail-subtitle">
              {lecturer.title} &bull; 
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginLeft: '6px' }}>
                <BookOpen size={14} /> {lecturer.lectureCount} {lecturer.lectureCount === 1 ? 'Lecture' : 'Lectures'}
              </span>
            </p>
          </div>
        </div>
      </div>

      <section className="section" style={{ padding: '40px 0' }}>
        <div className="container">
          {/* Sub Navigation controls */}
          <div className="lecturer-detail-nav-bar">
            <Link to="/journey" className="btn btn-secondary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
              <ArrowLeft size={16} /> All Lecturers
            </Link>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => navigate(`/journey/${prevLecturer.id}`)}
                className="btn btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                aria-label="Previous Lecturer"
              >
                <ArrowLeft size={16} /> Prev
              </button>
              <button 
                onClick={() => navigate(`/journey/${nextLecturer.id}`)}
                className="btn btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                aria-label="Next Lecturer"
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Description summary */}
          <div className="glass-panel" style={{ padding: '24px 32px', marginBottom: '40px', borderLeft: '4px solid var(--accent-primary)' }}>
            <h3 style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', color: 'var(--text-muted)' }}>
              Professional Statement
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              {lecturer.description}
            </p>
          </div>

          <h2 style={{ fontSize: '1.75rem', marginBottom: '24px', fontWeight: 700 }}>
            Session Curriculum &amp; Reflections
          </h2>

          {/* Lecture Accordions */}
          <div className="lectures-accordion-container">
            {lecturer.lectures.map((lecture, idx) => {
              const isOpen = openAccordion === idx;
              return (
                <div key={idx} className="accordion-item glass-panel" style={{ border: '1px solid var(--border-color)' }}>
                  {/* Header */}
                  <button
                    onClick={() => handleAccordionToggle(idx)}
                    className="accordion-header"
                    aria-expanded={isOpen}
                  >
                    <h3>
                      <BookOpen size={18} /> {lecture.title}
                    </h3>
                    <ChevronDown 
                      size={20} 
                      className="accordion-chevron"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>

                  {/* Body Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="accordion-content">
                          <div className="accordion-content-inner">
                            <div className="lecture-grid">
                              {/* Left Panel */}
                              <div className="lecture-left-panel">
                                {/* Overview */}
                                <div className="lecture-overview-card">
                                  <h4 className="lecture-section-title">
                                    <Sparkles size={16} /> Session Overview
                                  </h4>
                                  <p>{lecture.overview}</p>
                                </div>

                                {/* Key Concepts */}
                                <div>
                                  <h4 className="lecture-section-title">
                                    <Lightbulb size={16} /> Key Concepts
                                  </h4>
                                  <div className="concepts-grid">
                                    {lecture.concepts.map((concept, cIdx) => (
                                      <div key={cIdx} className="concept-card">
                                        <h4>{concept.name}</h4>
                                        <p>{concept.description}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Important Takeaways */}
                                <div>
                                  <h4 className="lecture-section-title">
                                    <AlertCircle size={16} /> Core Takeaways
                                  </h4>
                                  <div className="takeaways-container">
                                    {lecture.takeaways.map((takeaway, tIdx) => (
                                      <div key={tIdx} className="takeaway-box">
                                        <AlertCircle size={18} />
                                        <p>{takeaway}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Right Panel */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                                {/* Main Learnings */}
                                <div>
                                  <h4 className="lecture-section-title">
                                    <CheckCircle2 size={16} /> Main Learnings
                                  </h4>
                                  <div className="learnings-list">
                                    {lecture.learnings.map((learning, lIdx) => (
                                      <div key={lIdx} className="learning-item">
                                        <CheckCircle2 size={16} />
                                        <span>{learning}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Reflection */}
                                <div>
                                  <h4 className="lecture-section-title">
                                    <HelpCircle size={16} /> Personal Reflection
                                  </h4>
                                  <div className="reflection-card">
                                    <p>{lecture.reflection}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
