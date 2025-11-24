import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './pages/Home';
import ProfilePage from './pages/ProfilePage';
import JourneyPage from './pages/JourneyPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import Background from './components/layout/Background';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4">
        <Background />
        <div className="z-10 w-full max-w-md h-[85vh] md:h-[800px] relative perspective-1000">
          <AnimatedRoutes />
        </div>
      </div>
    </HashRouter>
  );
};

export default App;