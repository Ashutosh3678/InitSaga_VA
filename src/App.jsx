import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingShape from './components/FloatingShape';
import SplashCursor from './blocks/Animations/SplashCursor/SplashCursor.jsx';
import Home from './pages/Home';
import About from './pages/AboutUs';
import Events from './pages/Events';
import Team from './pages/Team';
import Sponsors from './pages/Sponsors';
import Faq from './pages/faq';

// Simple loading component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-8 h-8 border-t-2 border-pink-500 rounded-full animate-spin"></div>
  </div>
);

const Layout = ({ children }) => {
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    // Set loaded after initial render
    setIsLoaded(true);
    
    // Check for mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    // Debounced resize handler
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(checkMobile, 100);
    };
    
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  // Use an effect to scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div id='main-container' 
         className={`flex flex-col bg-black min-h-screen ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
         style={{ transition: 'opacity 0.3s ease-in' }}>
      <Navbar />
      {!isMobile && <FloatingShape />}
      <main className="w-screen min-h-screen flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    // Call once immediately
    checkMobile();
    
    // Debounced resize handler
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(checkMobile, 100);
    };
    
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);
  
  return (
    <Router>
      <div className="fixed inset-0 bg-black" /> {/* Black background fallback */}
      {!isMobile && (
        <div className="relative z-[0] opacity-50">
          <SplashCursor />
        </div>
      )}
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/team" element={<Team />} />
            <Route path="/ashish" element={<Events />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/faq" element={<Faq />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </Router>
  );
}

export default App;