import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BackToTopButton from './components/BackToTopButton';

import Home from './pages/Home';
import About from './pages/About';
import LearningJourney from './pages/LearningJourney';
import LecturerDetail from './pages/LecturerDetail';
import Project from './pages/Project';
import Contact from './pages/Contact';

function AnimatedAppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/journey" element={<LearningJourney />} />
        <Route path="/journey/:lecturerId" element={<LecturerDetail />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
        {/* Fallback routing */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      {/* Scroll indicator resetting on path navigation */}
      <ScrollToTop />
      
      {/* Sticky header navbar */}
      <Navbar />
      
      {/* Main layout frame */}
      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', width: '100%' }}>
        <AnimatedAppRoutes />
      </main>
      
      {/* Floating scroll action button */}
      <BackToTopButton />
      
      {/* Footer info panels */}
      <Footer />
    </Router>
  );
}
