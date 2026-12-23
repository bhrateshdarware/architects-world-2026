import React, { useEffect, useState } from 'react';
import Navbar3D from './components/Navbar3D';
import Hero3DHeader from './components/Hero3DHeader';
import MaterialsShowcase from './components/MaterialsShowcase';
import BrandsMarquee from './components/BrandsMarquee';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AboutPage from './pages/AboutPage';
import CataloguePage from './pages/CataloguePage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import { MATERIAL_CATEGORIES } from './data/catalog';
import { isSafeSectionId, sanitizeText } from './utils/security';

function normalizePath(pathname) {
  if (pathname === '/about-us' || pathname === '/about') return '/about-us';
  if (pathname === '/catalogue' || pathname === '/catelogue') return '/catalogue';
  if (pathname === '/gallery' || pathname === '/product-applications') return '/gallery';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState(MATERIAL_CATEGORIES[0].id);
  const [quoteTopic, setQuoteTopic] = useState('');

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    const next = normalizePath(path);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    if (!isSafeSectionId(sectionId)) return;
    if (currentPath !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
      setCurrentPath('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleRequestQuote = (topic) => {
    setQuoteTopic(sanitizeText(topic, { maxLength: 140 }));
    navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#3D2B1F] flex flex-col">
      <Navbar3D
        currentPath={currentPath}
        onNavigate={navigate}
        onNavigateToSection={navigateToSection}
        onSelectCategory={setSelectedCategoryId}
      />

      <main className="flex-1">
        {currentPath === '/about-us' && (
          <AboutPage onNavigate={navigate} onNavigateToSection={navigateToSection} />
        )}

        {currentPath === '/catalogue' && <CataloguePage />}

        {currentPath === '/gallery' && <GalleryPage onRequestQuote={handleRequestQuote} />}

        {currentPath === '/contact' && <ContactPage prefilledTopic={quoteTopic} />}

        {currentPath === '/' && (
          <>
            <Hero3DHeader onInspectMaterial={setSelectedCategoryId} />
            <MaterialsShowcase
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={setSelectedCategoryId}
              onRequestQuote={handleRequestQuote}
            />
            <BrandsMarquee onRequestQuote={handleRequestQuote} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} onNavigateToSection={navigateToSection} />
      <FloatingWhatsApp />
    </div>
  );
}
