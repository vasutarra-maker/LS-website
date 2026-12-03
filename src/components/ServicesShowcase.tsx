import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, LifeBuoy, Smartphone, Truck } from 'lucide-react';
import { SERVICE_LINES } from '../data/logisticsData';
import { FadeOnScroll } from './FadeOnScroll';
import './ServicesShowcase.css';

function AiIcon({ slug }: { slug: string }) {
  if (slug === 'freight-operations') {
    return <Truck size={20} strokeWidth={1.9} />;
  }
  if (slug === 'finance-back-office') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 3.5h12v17l-2.5-1.6L13 20.5l-2.5-1.6L8 20.5 6 19.2V3.5z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M9 8.5h6M9 12h6M9 15.5h4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  if (slug === 'conversation-insight') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 4.5c4.69 0 8.5 3.13 8.5 7s-3.81 7-8.5 7c-1.15 0-2.24-.19-3.24-.53L4.5 19.5l1.15-3.44C4.62 14.81 3.5 13.23 3.5 11.5c0-3.87 3.81-7 8.5-7z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9.5 4.5a3 3 0 0 0-3 3v.3A2.7 2.7 0 0 0 4 10.5a2.7 2.7 0 0 0 1.4 2.36A2.9 2.9 0 0 0 4.5 15a3 3 0 0 0 3 3h2V4.5z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M13 8h4.5m-4.5 4h6m-6 4h4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="18.5" cy="8" r="1.2" fill="currentColor" />
      <circle cx="19.5" cy="12" r="1.2" fill="currentColor" />
      <circle cx="18.5" cy="16" r="1.2" fill="currentColor" />
    </svg>
  );
}

function EngineeringIcon({ slug }: { slug: string }) {
  if (slug === 'enterprise-solutions') {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.9" />
        <rect x="14.5" y="4.5" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    );
  }
  if (slug === 'integration-edi') {
    return <ArrowLeftRight size={19} strokeWidth={1.9} />;
  }
  if (slug === 'mobile-development') {
    return <Smartphone size={19} strokeWidth={1.9} />;
  }
  return <LifeBuoy size={19} strokeWidth={1.9} />;
}

export function ServicesShowcase({ showNumbers = true }: { showNumbers?: boolean }) {
  const aiServices = SERVICE_LINES.filter((s) => s.group === 'ai-automation');
  const engineeringServices = SERVICE_LINES.filter((s) => s.group === 'engineering-integration');

  return (
    <div className="ls-svc-showcase">
      {/* 01 · AI & Automation Solutions */}
      <div id="ai-automation-solutions">
        <FadeOnScroll>
          <div className="ls-svc-header">
            <div className="ls-svc-title-wrap">
              {showNumbers && <span className="ls-svc-num">01</span>}
              <h2 className="ls-svc-heading">AI &amp; Automation Solutions</h2>
            </div>
            <div className="ls-svc-header-line" aria-hidden="true" />
            <div className="ls-svc-kicker">Agents That Remove Manual Work</div>
          </div>
        </FadeOnScroll>

        <div className="ls-ai-grid">
          {aiServices.map((srv, idx) => (
            <FadeOnScroll key={srv.slug} delay={idx * 0.05}>
              <Link
                to={`/services/${srv.slug}/`}
                className="ls-ai-card"
                style={{ '--card-accent': srv.accentColor } as React.CSSProperties}
              >
                <div className="ls-ai-icon">
                  <AiIcon slug={srv.slug} />
                </div>
                <h3 className="ls-ai-title">{srv.title}</h3>
                <p className="ls-ai-desc">{srv.inOneLine}</p>
                <div className="ls-ai-divider" />
                {srv.subItems && (
                  <ul className="ls-ai-list">
                    {srv.subItems.map((item) => (
                      <li key={item.code} className="ls-ai-item">
                        <span className="ls-ai-code">{item.code}</span>
                        <span>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </FadeOnScroll>
          ))}
        </div>
      </div>

      {/* 02 · Engineering & Integration Services */}
      <div id="engineering-integration-services">
        <FadeOnScroll>
          <div className="ls-svc-header">
            <div className="ls-svc-title-wrap">
              {showNumbers && <span className="ls-svc-num">02</span>}
              <h2 className="ls-svc-heading">Engineering &amp; Integration Services</h2>
            </div>
            <div className="ls-svc-header-line" aria-hidden="true" />
            <div className="ls-svc-kicker">Built Around Your Systems</div>
          </div>

          <div className="ls-eng-banner">
            <div className="ls-eng-grid">
              {engineeringServices.map((srv) => (
                <Link key={srv.slug} to={`/services/${srv.slug}/`} className="ls-eng-item">
                  <div className="ls-eng-icon">
                    <EngineeringIcon slug={srv.slug} />
                  </div>
                  <h3 className="ls-eng-title">{srv.title}</h3>
                  <p className="ls-eng-desc">{srv.inOneLine}</p>
                </Link>
              ))}
            </div>
          </div>
        </FadeOnScroll>
      </div>
    </div>
  );
}
