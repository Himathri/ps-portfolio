import { useState } from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import { Mail, Send, MessageSquare, ShieldAlert } from 'lucide-react';

// Custom inline SVG for LinkedIn
function LinkedInIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// Custom inline SVG for GitHub
function GitHubIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission delays
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success banner
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const containerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const socialLinks = [
    {
      name: 'Email Address',
      value: 'himathri011@gmail.com',
      icon: Mail,
      link: 'mailto:himathri011@gmail.com'
    },
    {
      name: 'LinkedIn Profile',
      value: 'linkedin.com/in/himathri-giridaran',
      icon: LinkedInIcon,
      link: 'https://linkedin.com'
    },
    {
      name: 'GitHub Repository',
      value: 'github.com/himathri-giridaran',
      icon: GitHubIcon,
      link: 'https://github.com'
    }
  ];

  return (
    <PageWrapper>
      {/* Drifting blobs */}
      <div className="blob-container">
        <div className="blob blob-1" style={{ top: '25%', left: '-10%', width: '400px', height: '400px' }}></div>
        <div className="blob blob-2" style={{ bottom: '10%', right: '-15%', width: '450px', height: '450px' }}></div>
      </div>

      <section className="section" style={{ paddingTop: '120px' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center' }}
          >
            <h1 className="section-title">Get In Touch</h1>
            <p className="section-subtitle">
              Have questions about my learning journey, environmental project, or want to discuss computer science collaborations? Feel free to write a message below.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="contact-grid"
          >
            {/* Left Column: Direct info cards */}
            <div className="contact-info-panel">
              {socialLinks.map((social, i) => {
                const IconComp = social.icon;
                return (
                  <motion.a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    variants={cardVariants}
                  >
                    <div className="contact-method-card glass-panel">
                      <div className="contact-icon-wrapper">
                        <IconComp size={20} />
                      </div>
                      <div className="contact-method-text">
                        <h4>{social.name}</h4>
                        <p>{social.value}</p>
                      </div>
                    </div>
                  </motion.a>
                );
              })}

              <motion.div variants={cardVariants} className="glass-panel" style={{ padding: '24px', display: 'flex', gap: '16px', borderLeft: '4px solid var(--accent-primary)' }}>
                <ShieldAlert size={20} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '4px' }}>Academic Notice</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    This portfolio is created for the assessment of the Professional Skills (PS) module.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Contact form */}
            <motion.div variants={cardVariants} className="contact-form-panel glass-panel">
              <h3>Send Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Message subject"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Write details..."
                    rows="5"
                    style={{ resize: 'vertical' }}
                    required
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </motion.button>
              </form>

              {isSuccess && (
                <div className="form-submit-success">
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <MessageSquare size={16} /> Thank you! Your message was submitted successfully.
                  </span>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
