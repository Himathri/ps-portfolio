import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 15
  },
  animate: {
    opacity: 1,
    y: 0
  },
  exit: {
    opacity: 0,
    y: -15
  }
};

const pageTransition = {
  duration: 0.4,
  ease: [0.25, 1, 0.5, 1]
};

export default function PageWrapper({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
      style={{ width: '100%', flexGrow: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}
    >
      {children}
    </motion.div>
  );
}
