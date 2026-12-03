import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FixedSocialRail } from './components/FixedSocialRail';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { EdiHubPage } from './pages/EdiHubPage';
import { PlatformsPage, StandardsPage } from './pages/PlatformsStandardsPages';
import { HowWeWorkPage, WhyUsPage } from './pages/CompanyPages';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServicesPage />} />
              <Route path="/services/:slug/" element={<ServicesPage />} />
              <Route path="/edi" element={<EdiHubPage />} />
              <Route path="/edi/" element={<EdiHubPage />} />
              <Route path="/edi/:slug" element={<EdiHubPage />} />
              <Route path="/edi/:slug/" element={<EdiHubPage />} />
              <Route path="/platforms" element={<PlatformsPage />} />
              <Route path="/platforms/" element={<PlatformsPage />} />
              <Route path="/edi-standards" element={<StandardsPage />} />
              <Route path="/edi-standards/" element={<StandardsPage />} />
              <Route path="/how-we-work" element={<HowWeWorkPage />} />
              <Route path="/how-we-work/" element={<HowWeWorkPage />} />
              <Route path="/why-logistics-studio" element={<WhyUsPage />} />
              <Route path="/why-logistics-studio/" element={<WhyUsPage />} />
              <Route path="/about" element={<WhyUsPage />} />
              <Route path="/about/" element={<WhyUsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/contact/" element={<ContactPage />} />
              <Route path="/offer" element={<LegalPage type="offer" />} />
              <Route path="/offer/" element={<LegalPage type="offer" />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/privacy-policy/" element={<LegalPage type="privacy" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <FixedSocialRail />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
