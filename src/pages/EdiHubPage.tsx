import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { EDI_AREAS, EDI_PLATFORMS } from '../data/logisticsData';
import { FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';
import { asset } from '../utils/asset';

export function EdiHubPage() {
  const { slug } = useParams();

  if (slug) {
    const area = EDI_AREAS.find((a) => a.slug === slug) || EDI_AREAS[0];
    const currentIdx = EDI_AREAS.findIndex((a) => a.slug === area.slug);
    const prevArea = currentIdx > 0 ? EDI_AREAS[currentIdx - 1] : null;
    const nextArea = currentIdx < EDI_AREAS.length - 1 ? EDI_AREAS[currentIdx + 1] : null;

    return (
      <div className="rn-container ls-page-header">
        <FadeOnScroll>
          <div className="ls-breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/edi/">EDI Capabilities</Link>
            <span>/</span>
            <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>{area.title}</span>
          </div>

          <Link
            to="/edi/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--brand-tertiary)', fontWeight: 500, marginBottom: 20 }}
          >
            <ArrowLeft size={16} /> Back to EDI Lifecycle Hub
          </Link>

          <div className="rn-headline">EDI Lifecycle Area {area.number} of 10</div>
          <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 880, marginBottom: 18 }}>{area.title}</h1>
          <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: 'var(--color-muted)', maxWidth: 760, lineHeight: 1.65, marginBottom: 32 }}>
            {area.whatItIs}
          </p>

          {/* Quick Nav Strip Across Areas 1-9 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 34 }}>
            {EDI_AREAS.map((a) => (
              <Link
                key={a.slug}
                to={`/edi/${a.slug}/`}
                style={{
                  padding: '7px 14px',
                  borderRadius: 99,
                  fontSize: 12.5,
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: a.slug === area.slug ? 'var(--brand-secondary)' : 'var(--color-line)',
                  background: a.slug === area.slug ? 'var(--brand-secondary)' : 'var(--color-soft)',
                  color: a.slug === area.slug ? '#fff' : 'var(--color-ink)',
                }}
              >
                {a.number}. {a.title}
              </Link>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 24 }}>
            <div style={{ padding: 26, borderRadius: 22, background: 'var(--color-soft)', border: '1px solid var(--color-line)', borderTop: '3px solid var(--brand-primary)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-brand)', marginBottom: 10 }}>
                What it is
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.65 }}>{area.whatItIs}</p>
            </div>

            <div style={{ padding: 26, borderRadius: 22, background: 'var(--color-soft)', border: '1px solid var(--color-line)', borderTop: '3px solid var(--brand-tertiary)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-tertiary)', marginBottom: 10 }}>
                Who it’s for
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.65 }}>{area.whoItsFor}</p>
            </div>
          </div>

          <div style={{ padding: 'clamp(22px, 4vw, 38px)', borderRadius: 24, background: 'var(--color-surface)', border: '1px solid var(--color-line)', marginBottom: 24 }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-secondary)', marginBottom: 10 }}>
              How we deliver it
            </div>
            <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: 840, marginBottom: area.bullets ? 20 : 0 }}>
              {area.howWeDeliverIt}
            </p>
            {area.bullets && (
              <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
                {area.bullets.map((b, i) => (
                  <li
                    key={b}
                    style={{
                      padding: 16,
                      borderRadius: 16,
                      background: 'var(--color-soft)',
                      border: '1px solid var(--color-line)',
                      display: 'flex',
                      gap: 10,
                      fontSize: 14,
                    }}
                  >
                    <CheckCircle2 size={18} style={{ color: 'var(--brand-secondary)', flexShrink: 0, marginTop: 2 }} />
                    <span>
                      <strong>{i + 1}.</strong> {b}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {area.note && (
              <div style={{ marginTop: 18, padding: '14px 18px', borderRadius: 14, background: 'var(--color-field)', color: 'var(--color-ink)', fontSize: 14 }}>
                {area.note}
              </div>
            )}
          </div>

          <div style={{ padding: 'clamp(22px, 4vw, 34px)', borderRadius: 24, background: 'var(--color-field-warm)', border: '1px solid rgba(242, 101, 47, 0.35)', marginBottom: 38 }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-secondary)', marginBottom: 8 }}>
              Why it matters
            </div>
            <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', lineHeight: 1.6, fontWeight: 500 }}>{area.whyItMatters}</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <MagneticButton to={`/contact/?service=${encodeURIComponent(area.title)}`} variant="brand" size="md">
              Get Help With {area.title}
            </MagneticButton>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {prevArea && (
                <Link
                  to={`/edi/${prevArea.slug}/`}
                  style={{ padding: '10px 18px', borderRadius: 99, border: '1px solid var(--color-line)', fontSize: 13.5 }}
                >
                  ← {prevArea.number}. {prevArea.title}
                </Link>
              )}
              {nextArea && (
                <Link
                  to={`/edi/${nextArea.slug}/`}
                  style={{ padding: '10px 18px', borderRadius: 99, border: '1px solid var(--color-line)', fontSize: 13.5 }}
                >
                  {nextArea.number}. {nextArea.title} →
                </Link>
              )}
            </div>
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
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>EDI Capabilities</span>
        </div>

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
            <div className="rn-headline">Whole-Lifecycle EDI Services</div>
            <h1 style={{ fontSize: 'var(--text-h1)', marginBottom: 16 }}>
              The whole EDI lifecycle under one roof
            </h1>
            <p style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', color: 'var(--color-muted)', lineHeight: 1.65, marginBottom: 24 }}>
              Whether you trade with 40 partners or 400, we handle strategy, onboarding, mapping, ERP/WMS/TMS integration, connectivity, certification, support, managed EDI, and modernization. Pick one area or take the whole set.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <MagneticButton to="/contact/?service=EDI%20Services" variant="brand" size="md">
                Discuss Your EDI Setup
              </MagneticButton>
              <MagneticButton to="/edi-standards/" variant="outline" size="md">
                X12 Standards
              </MagneticButton>
            </div>
          </div>

          <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid var(--color-line)', height: 'clamp(220px, 28vw, 330px)' }}>
            <img
              src={asset('/images/edi-flow.jpg')}
              alt="EDI integration architecture connecting 3PL warehouses, trucks, and ERP systems"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </FadeOnScroll>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
        {EDI_AREAS.map((area, idx) => (
          <FadeOnScroll key={area.slug} delay={(idx % 3) * 0.04}>
            <div
              style={{
                padding: 'clamp(20px, 3vw, 32px)',
                borderRadius: 22,
                background: 'var(--color-soft)',
                border: '1px solid var(--color-line)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-secondary)', letterSpacing: '0.07em' }}>
                    AREA {area.number}
                  </span>
                  <h2 style={{ fontSize: 'var(--text-h3)', marginTop: 4 }}>{area.title}</h2>
                </div>
                <MagneticButton to={`/edi/${area.slug}/`} variant="outline" size="sm">
                  View Full Spec
                </MagneticButton>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 18 }}>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-tertiary)', textTransform: 'uppercase', marginBottom: 4 }}>
                    What it is
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>{area.whatItIs}</p>
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-tertiary)', textTransform: 'uppercase', marginBottom: 4 }}>
                    Who it’s for
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>{area.whoItsFor}</p>
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-secondary)', textTransform: 'uppercase', marginBottom: 4 }}>
                    Why it matters
                  </div>
                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>{area.whyItMatters}</p>
                </div>
              </div>
            </div>
          </FadeOnScroll>
        ))}
      </div>

      {/* Area 10 Preview */}
      <FadeOnScroll>
        <div
          style={{
            padding: 'clamp(24px, 4vw, 38px)',
            borderRadius: 24,
            background: 'var(--color-field)',
            border: '1.5px solid var(--brand-tertiary)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-secondary)', marginBottom: 6 }}>AREA 10</div>
            <h2 style={{ fontSize: 'var(--text-h3)', marginBottom: 8 }}>Platforms We Work With &amp; X12 Standards</h2>
            <p style={{ fontSize: 14.5, color: 'var(--color-muted)', maxWidth: 640 }}>
              {EDI_PLATFORMS.map((p) => p.name).join(' · ')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <MagneticButton to="/platforms/" variant="brand" size="sm">
              Platforms <ArrowRight size={15} />
            </MagneticButton>
            <MagneticButton to="/edi-standards/" variant="outline" size="sm">
              Standards Matrix
            </MagneticButton>
          </div>
        </div>
      </FadeOnScroll>
    </div>
  );
}
