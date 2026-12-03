import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_LINES } from '../data/logisticsData';
import { FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';

export function ServicesPage() {
  const { slug } = useParams();

  if (slug) {
    const srv = SERVICE_LINES.find((s) => s.slug === slug) || SERVICE_LINES[0];
    const others = SERVICE_LINES.filter((s) => s.slug !== srv.slug);

    return (
      <div className="rn-container ls-page-header">
        <FadeOnScroll>
          <div className="ls-breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services/">Services</Link>
            <span>/</span>
            <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>{srv.title}</span>
          </div>

          <Link
            to="/services/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--brand-tertiary)', fontWeight: 500, marginBottom: 20 }}
          >
            <ArrowLeft size={16} /> All 6 Service Lines
          </Link>

          {/* Responsive Hero Split */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 'clamp(24px, 4vw, 44px)',
              alignItems: 'center',
              marginBottom: 48,
            }}
          >
            <div>
              <div className="rn-headline">Best fit · {srv.bestFit}</div>
              <h1 style={{ fontSize: 'var(--text-h1)', marginBottom: 18, lineHeight: 1.15 }}>{srv.title}</h1>
              <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: 'var(--color-muted)', lineHeight: 1.65, marginBottom: 28 }}>
                {srv.inOneLine}
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <MagneticButton to={`/contact/?service=${encodeURIComponent(srv.title)}`} variant="brand" size="md">
                  Discuss {srv.title}
                </MagneticButton>
                {srv.slug === 'edi-services' && (
                  <MagneticButton to="/edi/" variant="outline" size="md">
                    Explore 10 EDI Areas
                  </MagneticButton>
                )}
              </div>
            </div>

            <div
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid var(--color-line)',
                height: 'clamp(220px, 28vw, 340px)',
                boxShadow: '0 20px 44px rgba(8, 28, 84, 0.1)',
              }}
            >
              <img src={srv.image} alt={srv.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>

          {/* 4-Question Breakdown */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 18, marginBottom: 40 }}>
            {[
              { label: 'What it is', text: srv.whatItIs, border: 'var(--brand-primary)' },
              { label: 'Who it’s for', text: srv.whoItsFor, border: 'var(--brand-tertiary)' },
              { label: 'How we deliver it', text: srv.howWeDeliverIt, border: 'var(--brand-secondary)' },
              { label: 'Why it matters', text: srv.whyItMatters, border: 'var(--brand-amber)' },
            ].map((block) => (
              <div
                key={block.label}
                style={{
                  padding: 24,
                  borderRadius: 22,
                  background: 'var(--color-soft)',
                  border: '1px solid var(--color-line)',
                  borderTop: `3px solid ${block.border}`,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: block.border, marginBottom: 10 }}>
                  {block.label}
                </div>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: 'var(--color-ink)' }}>{block.text}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 22, marginBottom: 56 }}>
            <div style={{ padding: 26, borderRadius: 22, border: '1px solid var(--color-line)', background: 'var(--color-surface)' }}>
              <h2 style={{ fontSize: 19, marginBottom: 16 }}>Key Delivery Highlights</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {srv.highlights.map((h) => (
                  <li key={h} style={{ display: 'flex', gap: 10, fontSize: 14.5 }}>
                    <CheckCircle2 size={18} style={{ color: 'var(--brand-secondary)', flexShrink: 0, marginTop: 2 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {srv.techStack && (
              <div style={{ padding: 26, borderRadius: 22, border: '1px solid var(--color-line)', background: 'var(--color-surface)' }}>
                <h2 style={{ fontSize: 19, marginBottom: 16 }}>Platforms &amp; Technologies</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {srv.techStack.map((t) => (
                    <span key={t} className="rn-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: 18 }}>Other Logistics Studio Service Lines</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 14 }}>
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/services/${o.slug}/`}
                style={{
                  padding: '18px 20px',
                  borderRadius: 18,
                  background: 'var(--color-soft)',
                  border: '1px solid var(--color-line)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{o.title}</span>
                <ArrowUpRight size={17} style={{ color: 'var(--brand-secondary)', flexShrink: 0 }} />
              </Link>
            ))}
          </div>
        </FadeOnScroll>
      </div>
    );
  }

  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Services</span>
        </div>

        <div className="rn-headline">Services at a Glance</div>
        <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 860, marginBottom: 16 }}>
          Six specialized service lines built for logistics only
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', color: 'var(--color-muted)', maxWidth: 780, lineHeight: 1.65, marginBottom: 32 }}>
          Many clients start with EDI or a single modernization project and add other service lines once trust is in place. Jump straight to any service below.
        </p>

        {/* Quick Jump Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
          {SERVICE_LINES.map((srv) => (
            <a
              key={srv.slug}
              href={`#${srv.slug}`}
              style={{
                padding: '8px 16px',
                borderRadius: 99,
                border: '1px solid var(--color-line)',
                background: 'var(--color-soft)',
                fontSize: 13.5,
                fontWeight: 500,
              }}
            >
              {srv.title}
            </a>
          ))}
        </div>
      </FadeOnScroll>

      {/* Services Summary Table */}
      <FadeOnScroll>
        <div className="ls-table-wrap" style={{ marginBottom: 44 }}>
          <table className="ls-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>In one line</th>
                <th>Best fit</th>
              </tr>
            </thead>
            <tbody>
              {SERVICE_LINES.map((srv) => (
                <tr key={srv.slug}>
                  <td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                    <Link to={`/services/${srv.slug}/`} style={{ color: 'var(--brand-tertiary)' }}>
                      {srv.title}
                    </Link>
                  </td>
                  <td>{srv.inOneLine}</td>
                  <td style={{ color: 'var(--color-muted)' }}>{srv.bestFit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FadeOnScroll>

      {/* Rich Visual Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {SERVICE_LINES.map((srv, idx) => (
          <FadeOnScroll key={srv.slug} delay={idx * 0.04}>
            <section
              id={srv.slug}
              style={{
                borderRadius: 24,
                overflow: 'hidden',
                background: 'var(--color-soft)',
                border: '1px solid var(--color-line)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              }}
            >
              <div style={{ minHeight: 230, maxHeight: 340, position: 'relative' }}>
                <img
                  src={srv.image}
                  alt={srv.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div style={{ padding: 'clamp(22px, 3vw, 34px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                    Best fit: {srv.bestFit}
                  </div>
                  <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: 10 }}>{srv.title}</h2>
                  <p style={{ fontSize: 15, color: 'var(--color-muted)', lineHeight: 1.65, marginBottom: 12 }}>
                    {srv.whatItIs}
                  </p>
                  <p style={{ fontSize: 14, color: 'var(--color-ink)', lineHeight: 1.6 }}>
                    <strong>How we deliver it:</strong> {srv.howWeDeliverIt}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
                  <MagneticButton to={`/services/${srv.slug}/`} variant="brand" size="sm">
                    View Full Breakdown
                  </MagneticButton>
                  {srv.slug === 'edi-services' && (
                    <MagneticButton to="/edi/" variant="outline" size="sm">
                      All 10 EDI Areas
                    </MagneticButton>
                  )}
                </div>
              </div>
            </section>
          </FadeOnScroll>
        ))}
      </div>
    </div>
  );
}
