import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  COMPANY_NAV,
  EDI_CAPABILITIES_NAV,
  PLATFORMS_NAV,
  SERVICE_LINES_NAV,
  STANDARDS_NAV,
} from '../data/navigation';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';
import './Header.css';

type DropdownKey = 'services' | 'edi' | 'company' | null;

export function Header() {
  const { theme, toggleTheme, setTheme } = useTheme();
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>('services');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`rn-header ${scrolled ? 'scrolled' : ''}`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="rn-container-large rn-header-inner">
          <Link to="/" className="rn-logo" aria-label="Logistics Studio Home">
            <BrandLogo size="sm" />
          </Link>

          <nav aria-label="Main" className="rn-nav">
            <div onMouseEnter={() => setActiveDropdown('services')}>
              <button
                type="button"
                className={`rn-nav-link ${activeDropdown === 'services' || location.pathname.startsWith('/services') ? 'active' : ''}`}
                onClick={() => setActiveDropdown((d) => (d === 'services' ? null : 'services'))}
              >
                <span>Services</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: activeDropdown === 'services' ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>

            <div onMouseEnter={() => setActiveDropdown('edi')}>
              <button
                type="button"
                className={`rn-nav-link ${activeDropdown === 'edi' || location.pathname.startsWith('/edi') ? 'active' : ''}`}
                onClick={() => setActiveDropdown((d) => (d === 'edi' ? null : 'edi'))}
              >
                <span>EDI Capabilities</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: activeDropdown === 'edi' ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>

            <NavLink
              to="/platforms/"
              className={({ isActive }) => `rn-nav-link ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveDropdown(null)}
            >
              Platforms
            </NavLink>

            <NavLink
              to="/edi-standards/"
              className={({ isActive }) => `rn-nav-link ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveDropdown(null)}
            >
              Standards
            </NavLink>

            <div onMouseEnter={() => setActiveDropdown('company')}>
              <button
                type="button"
                className={`rn-nav-link ${activeDropdown === 'company' || location.pathname.startsWith('/how-we-work') || location.pathname.startsWith('/why-logistics-studio') ? 'active' : ''}`}
                onClick={() => setActiveDropdown((d) => (d === 'company' ? null : 'company'))}
              >
                <span>How We Work</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: activeDropdown === 'company' ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>

            <NavLink
              to="/why-logistics-studio/"
              className={({ isActive }) => `rn-nav-link ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveDropdown(null)}
            >
              Why Us
            </NavLink>
          </nav>

          <div className="rn-header-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="rn-theme-btn"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              title={`Theme: ${theme === 'light' ? 'Light' : 'Dark'}`}
            >
              <motion.span
                key={theme}
                initial={{ y: -14, opacity: 0, rotate: -30 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex' }}
              >
                {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </button>

            <div className="rn-header-estimate-desktop">
              <MagneticButton to="/contact/" variant="brand" size="sm">
                Talk to Us
              </MagneticButton>
            </div>

            <button
              type="button"
              className="rn-menu-trigger"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={17} />
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdowns */}
        <AnimatePresence>
          {activeDropdown === 'services' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="rn-megamenu"
            >
              <div className="rn-container-large">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
                  <span className="rn-headline" style={{ marginBottom: 0 }}>
                    Six Specialized Logistics Service Lines · Innovate, Automate &amp; Predict
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(null)}
                    aria-label="Close submenu"
                    style={{ padding: 6, borderRadius: '50%', border: '1px solid var(--color-line)' }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="rn-megamenu-grid-company">
                  <div>
                    <MagneticButton to="/services/" variant="outline" size="md">
                      All Services
                    </MagneticButton>
                    <p style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 14, lineHeight: 1.55 }}>
                      14 years exclusively in logistics. 400 engineers serving 3PLs, freight forwarders, warehouse operators, and last-mile carriers.
                    </p>
                  </div>

                  <div>
                    <Link to="/services/" className="rn-megamenu-col-title">
                      Core Service Lines
                    </Link>
                    {SERVICE_LINES_NAV.map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <Link to="/edi/" className="rn-megamenu-col-title">
                      EDI Lifecycle Areas
                    </Link>
                    {EDI_CAPABILITIES_NAV.slice(0, 5).map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <Link to="/platforms/" className="rn-megamenu-col-title">
                      Platforms &amp; Standards
                    </Link>
                    {PLATFORMS_NAV.map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                    <Link to="/edi-standards/" className="rn-megamenu-link" style={{ color: 'var(--brand-secondary)', marginTop: 6, fontWeight: 500 }}>
                      View all X12 EDI standards →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeDropdown === 'edi' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="rn-megamenu"
            >
              <div className="rn-container-large">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
                  <span className="rn-headline" style={{ marginBottom: 0 }}>Whole-Lifecycle EDI Capabilities</span>
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(null)}
                    aria-label="Close submenu"
                    style={{ padding: 6, borderRadius: '50%', border: '1px solid var(--color-line)' }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="rn-megamenu-grid-company">
                  <div>
                    <MagneticButton to="/edi/" variant="outline" size="md">
                      EDI Hub (1–10)
                    </MagneticButton>
                    <p style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 14, lineHeight: 1.55 }}>
                      Pick one area or take the full lifecycle — from strategy and partner onboarding to 24/7 support and migration.
                    </p>
                  </div>

                  <div>
                    <span className="rn-megamenu-col-title">Onboarding &amp; Translation</span>
                    {EDI_CAPABILITIES_NAV.slice(0, 5).map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <span className="rn-megamenu-col-title">Operations &amp; Migration</span>
                    {EDI_CAPABILITIES_NAV.slice(5).map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                    <Link to="/platforms/" className="rn-megamenu-link">
                      10. Platforms We Work With
                    </Link>
                  </div>

                  <div>
                    <Link to="/edi-standards/" className="rn-megamenu-col-title">
                      Standards &amp; Documents
                    </Link>
                    {STANDARDS_NAV.map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeDropdown === 'company' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="rn-megamenu"
            >
              <div className="rn-container-large">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
                  <span className="rn-headline" style={{ marginBottom: 0 }}>How We Work &amp; Why Logistics Studio</span>
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(null)}
                    aria-label="Close submenu"
                    style={{ padding: 6, borderRadius: '50%', border: '1px solid var(--color-line)' }}
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="rn-megamenu-grid-company">
                  <div>
                    <MagneticButton to="/how-we-work/" variant="outline" size="md">
                      How We Work
                    </MagneticButton>
                  </div>

                  <div>
                    <span className="rn-megamenu-col-title">Engagement &amp; Process</span>
                    {COMPANY_NAV.map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>

                  <div>
                    <span className="rn-megamenu-col-title">Three Engagement Models</span>
                    <Link to="/how-we-work/#models" className="rn-megamenu-link">Project (Fixed scope &amp; timeline)</Link>
                    <Link to="/how-we-work/#models" className="rn-megamenu-link">Dedicated Team (400-engineer bench)</Link>
                    <Link to="/how-we-work/#models" className="rn-megamenu-link">Managed Service (Full EDI ownership)</Link>
                  </div>

                  <div>
                    <span className="rn-megamenu-col-title">Platforms We Master</span>
                    {PLATFORMS_NAV.map((item) => (
                      <Link key={item.to} to={item.to} className="rn-megamenu-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 150,
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-ink)',
              overflowY: 'auto',
              padding: '20px 20px 60px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
              <Link to="/" className="rn-logo" onClick={() => setMobileMenuOpen(false)}>
                <BrandLogo size="sm" showTagline />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                style={{ width: 44, height: 44, borderRadius: '50%', border: '1.5px solid var(--color-line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ borderBottom: '1px solid var(--color-line)', paddingBottom: 12 }}>
                <button
                  type="button"
                  onClick={() => setMobileAccordion((a) => (a === 'services' ? null : 'services'))}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 20, fontWeight: 500, padding: '8px 0' }}
                >
                  <span>Service Lines (6)</span>
                  <ChevronDown size={20} style={{ transform: mobileAccordion === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {mobileAccordion === 'services' && (
                  <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <Link to="/services/" className="rn-megamenu-col-title" style={{ fontSize: 14 }}>All Six Services</Link>
                    {SERVICE_LINES_NAV.map((l) => (
                      <Link key={l.to} to={l.to} className="rn-megamenu-link">{l.label}</Link>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ borderBottom: '1px solid var(--color-line)', paddingBottom: 12 }}>
                <button
                  type="button"
                  onClick={() => setMobileAccordion((a) => (a === 'edi' ? null : 'edi'))}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 20, fontWeight: 500, padding: '8px 0' }}
                >
                  <span>EDI Capabilities (1–9)</span>
                  <ChevronDown size={20} style={{ transform: mobileAccordion === 'edi' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {mobileAccordion === 'edi' && (
                  <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <Link to="/edi/" className="rn-megamenu-col-title" style={{ fontSize: 14 }}>Full EDI Hub</Link>
                    {EDI_CAPABILITIES_NAV.map((l) => (
                      <Link key={l.to} to={l.to} className="rn-megamenu-link">{l.label}</Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: 'Platforms (BizTalk, Cleo, Sterling, CData)', to: '/platforms/' },
                { label: 'EDI Standards & Documents', to: '/edi-standards/' },
                { label: 'How We Work', to: '/how-we-work/' },
                { label: 'Why Logistics Studio', to: '/why-logistics-studio/' },
                { label: 'Contact Us', to: '/contact/' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{ fontSize: 20, fontWeight: 500, padding: '10px 0', borderBottom: '1px solid var(--color-line)' }}
                >
                  {item.label}
                </Link>
              ))}

              <div style={{ marginTop: 16 }}>
                <div className="rn-headline">UI Theme</div>
                <div style={{ display: 'inline-flex', borderRadius: 99, border: '1.5px solid var(--color-line)', padding: 4, gap: 4 }}>
                  <button
                    type="button"
                    onClick={() => setTheme('dark')}
                    style={{
                      padding: '8px 20px',
                      borderRadius: 99,
                      fontSize: 14,
                      fontWeight: 500,
                      background: theme === 'dark' ? 'var(--brand-secondary)' : 'transparent',
                      color: theme === 'dark' ? '#fff' : 'var(--color-muted)',
                    }}
                  >
                    Dark
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme('light')}
                    style={{
                      padding: '8px 20px',
                      borderRadius: 99,
                      fontSize: 14,
                      fontWeight: 500,
                      background: theme === 'light' ? 'var(--brand-primary)' : 'transparent',
                      color: theme === 'light' ? '#fff' : 'var(--color-muted)',
                    }}
                  >
                    Light
                  </button>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <MagneticButton to="/contact/" variant="brand" size="lg">
                  Talk to Us
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
