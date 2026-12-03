import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import {
  COMPANY_NAV,
  EDI_CAPABILITIES_NAV,
  PLATFORMS_NAV,
  SERVICE_LINES_NAV,
  STANDARDS_NAV,
} from '../data/navigation';
import { BrandLogo } from './BrandLogo';
import { FadeOnScroll } from './FadeOnScroll';
import './Footer.css';

export function Footer() {
  const [cookieOpen, setCookieOpen] = useState(false);
  const [analyticsCookies, setAnalyticsCookies] = useState(true);

  return (
    <footer className="rn-footer">
      <div className="rn-container">
        <FadeOnScroll className="rn-footer-cta">
          <div className="rn-headline">
            Ready to stabilize, onboard, or modernize your logistics technology?
          </div>
          <Link to="/contact/" className="rn-underlined-link rn-underlined-waved rn-footer-cta-link">
            Talk to Us
          </Link>
        </FadeOnScroll>

        <div className="rn-footer-sitemap">
          <div>
            <Link to="/services/" className="rn-footer-col-title">
              Service Lines
            </Link>
            {SERVICE_LINES_NAV.map((l) => (
              <Link key={l.to} to={l.to} className="rn-footer-link">
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <Link to="/edi/" className="rn-footer-col-title">
              EDI Capabilities (1–9)
            </Link>
            {EDI_CAPABILITIES_NAV.map((l) => (
              <Link key={l.to} to={l.to} className="rn-footer-link">
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <Link to="/platforms/" className="rn-footer-col-title">
              Platforms
            </Link>
            {PLATFORMS_NAV.map((l) => (
              <Link key={l.to} to={l.to} className="rn-footer-link">
                {l.label}
              </Link>
            ))}

            <div style={{ marginTop: 24 }}>
              <Link to="/edi-standards/" className="rn-footer-col-title">
                Standards &amp; Documents
              </Link>
              {STANDARDS_NAV.map((l) => (
                <Link key={l.to} to={l.to} className="rn-footer-link">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="rn-footer-col-title">Company &amp; Process</div>
            {COMPANY_NAV.map((l) => (
              <Link key={l.to} to={l.to} className="rn-footer-link">
                {l.label}
              </Link>
            ))}

            <div style={{ marginTop: 24 }}>
              <div className="rn-footer-col-title">Who We Serve</div>
              <div className="rn-footer-link">3PLs</div>
              <div className="rn-footer-link">Freight Forwarders</div>
              <div className="rn-footer-link">Warehouse Operators</div>
              <div className="rn-footer-link">Last-Mile Carriers</div>
            </div>
          </div>
        </div>

        <div className="rn-footer-contact-row">
          <div>
            <BrandLogo size="sm" showTagline />
          </div>

          <div>
            <div className="rn-footer-contact-label">Domain &amp; Scale</div>
            <div className="rn-footer-contact-val">14 Years · 400+ Engineers</div>
          </div>

          <div>
            <div className="rn-footer-contact-label">Direct Contact</div>
            <a href="mailto:hello@logisticsstudio.io" className="rn-footer-contact-val">
              hello@logisticsstudio.io
            </a>
          </div>

          <div>
            <div className="rn-footer-contact-label">Engagement Models</div>
            <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>
              Project · Dedicated Team · Managed Service
            </div>
          </div>
        </div>

        <div className="rn-footer-bottom">
          <div>
            © 2026 Logistics Studio — Innovate, Automate &amp; Predict. All rights reserved.
          </div>
          <div className="rn-footer-legal-links">
            <Link to="/offer/">Master Services Terms</Link>
            <Link to="/privacy-policy/">Privacy Policy</Link>
            <button type="button" onClick={() => setCookieOpen(true)} style={{ fontSize: 13 }}>
              Cookie preferences
            </button>
          </div>
        </div>
      </div>

      {cookieOpen && (
        <div
          onClick={() => setCookieOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 210,
            background: 'rgba(8, 28, 84, 0.76)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 440,
              borderRadius: 24,
              background: 'var(--color-surface)',
              color: 'var(--color-ink)',
              border: '1px solid var(--color-line)',
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h4 style={{ fontSize: 20 }}>Cookie Preferences</h4>
              <button type="button" onClick={() => setCookieOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: 14, color: 'var(--color-muted)', marginBottom: 20 }}>
              Control cookie settings used by Logistics Studio.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span>Essential Cookies</span>
                <input type="checkbox" checked disabled />
              </label>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, cursor: 'pointer' }}>
                <span>Operational Analytics</span>
                <input
                  type="checkbox"
                  checked={analyticsCookies}
                  onChange={(e) => setAnalyticsCookies(e.target.checked)}
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => setCookieOpen(false)}
              style={{
                width: '100%',
                padding: '12px 20px',
                borderRadius: 99,
                background: 'var(--brand-secondary)',
                color: '#fff',
                fontWeight: 600,
              }}
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
