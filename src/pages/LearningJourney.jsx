import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { lecturerData } from '../data/lecturerData';
import LecturerCard from '../components/LecturerCard';
import PageWrapper from '../components/PageWrapper';

export default function LearningJourney() {
  const navigate = useNavigate();

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 25 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const handleLecturerClick = (id) => {
    navigate(`/journey/${id}`);
  };

  return (
    <PageWrapper>
      {/* Background blobs */}
      <div className="blob-container">
        <div className="blob blob-1" style={{ top: '15%', right: '-15%', width: '450px', height: '450px' }}></div>
        <div className="blob blob-2" style={{ bottom: '20%', left: '-10%', width: '350px', height: '350px' }}></div>
      </div>

      <section className="section" style={{ paddingTop: '120px' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center' }}
          >
            <h1 className="section-title">Module Learning Journey</h1>
            <p className="section-subtitle">
              A comprehensive archive of the lectures conducted during the module. Select any lecturer card below to explore full overviews, core concepts, takeaways, and reflections.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="lecturer-grid"
          >
            {lecturerData.map((lecturer) => (
              <motion.div key={lecturer.id} variants={cardVariants}>
                <LecturerCard
                  lecturer={lecturer}
                  onClick={() => handleLecturerClick(lecturer.id)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
