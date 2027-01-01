import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { SITE } from './config/site';

const PAGE_TITLES: Record<string, string> = {
  '/': `${SITE.brandFull} | Civil Construction & Architecture in Harihar`,
  '/about': `About Us | ${SITE.brandFull}`,
  '/services': `Our Services | ${SITE.brandFull}`,
  '/projects': `Our Projects | ${SITE.brandFull}`,
  '/process': `Our Process | ${SITE.brandFull}`,
  '/contact': `Contact Us | ${SITE.brandFull}`,
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteEffects />
        <div className="flex min-h-screen flex-col bg-[#F4EEE3] text-[#181818] overflow-x-clip">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <MobileStickyBar />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
export default App;
