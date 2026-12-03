import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Search } from 'lucide-react';
import { EDI_PLATFORMS, EDI_STANDARDS } from '../data/logisticsData';
import { FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';
import { asset } from '../utils/asset';

export function PlatformsPage() {
  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Platforms We Work With</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'clamp(24px, 4vw, 44px)',
            alignItems: 'center',
            marginBottom: 44,
          }}
        >
          <div>
            <div className="rn-headline">EDI Area 10 · Platform Expertise</div>
            <h1 style={{ fontSize: 'var(--text-h1)', marginBottom: 16 }}>
              Platforms We Work With
            </h1>
            <p style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', color: 'var(--color-muted)', lineHeight: 1.65, marginBottom: 24 }}>
              We have deep production experience on the platforms most logistics EDI runs on. Most of our clients run two or three of these side by side, often with older versions in the mix.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {EDI_PLATFORMS.map((p) => (
                <a
                  key={p.slug}
                  href={`#${p.slug}`}
                  style={{
                    padding: '7px 14px',
                    borderRadius: 99,
                    background: 'var(--color-soft)',
                    border: '1px solid var(--color-line)',
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid var(--color-line)', height: 'clamp(210px, 28vw, 320px)' }}>
            <img
              src={asset('/images/platforms-migration.jpg')}
              alt="BizTalk, Cleo, IBM Sterling, and CData migration"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>
      </FadeOnScroll>

      {/* Platforms Overview Table */}
      <FadeOnScroll>
        <div className="ls-table-wrap" style={{ marginBottom: 42 }}>
          <table className="ls-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>What we do on it</th>
              </tr>
            </thead>
            <tbody>
              {EDI_PLATFORMS.map((p) => (
                <tr key={p.slug}>
                  <td style={{ fontWeight: 700, whiteSpace: 'nowrap', color: 'var(--color-brand)' }}>{p.name}</td>
                  <td>{p.whatWeDo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FadeOnScroll>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 22, marginBottom: 44 }}>
        {EDI_PLATFORMS.map((plat, idx) => (
          <FadeOnScroll key={plat.slug} delay={idx * 0.05}>
            <section
              id={plat.slug}
              style={{
                height: '100%',
                padding: 26,
                borderRadius: 24,
                background: 'var(--color-soft)',
                border: '1px solid var(--color-line)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span
                className="rn-tag"
                style={{ width: 'fit-content', marginBottom: 12, fontSize: 11.5, color: 'var(--brand-secondary)', borderColor: 'rgba(242, 101, 47, 0.3)', background: 'var(--color-field-warm)' }}
              >
                {plat.badge}
              </span>
              <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>{plat.name}</h2>
              <p style={{ fontSize: 14.5, color: 'var(--color-muted)', lineHeight: 1.6, marginBottom: 18 }}>
                {plat.whatWeDo}
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                {plat.capabilities.map((c) => (
                  <li key={c} style={{ display: 'flex', gap: 10, fontSize: 13.5 }}>
                    <CheckCircle2 size={17} style={{ color: 'var(--brand-tertiary)', flexShrink: 0, marginTop: 2 }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeOnScroll>
        ))}
      </div>

      <MagneticButton to="/contact/?service=Platform%20Support%20or%20Migration" variant="brand" size="md">
        Talk About Your Platform
      </MagneticButton>
    </div>
  );
}

export function StandardsPage() {
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EDI_STANDARDS.filter((g) => selectedArea === 'All' || g.id === selectedArea)
      .map((g) => ({
        ...g,
        documents: q
          ? g.documents.filter(
              (d) =>
                d.code.toLowerCase().includes(q) ||
                d.name.toLowerCase().includes(q) ||
                g.area.toLowerCase().includes(q)
            )
          : g.documents,
      }))
      .filter((g) => g.documents.length > 0);
  }, [query, selectedArea]);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1400);
  };

  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Standards and documents</span>
        </div>

        <div className="rn-headline">X12 Transaction Coverage</div>
        <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 860, marginBottom: 16 }}>
          Standards and documents we handle
        </h1>
        <p style={{ fontSize: 'clamp(15px, 1.8vw, 17px)', color: 'var(--color-muted)', maxWidth: 780, lineHeight: 1.65, marginBottom: 30 }}>
          Full X12 transaction coverage across Truckload and LTL, Ocean and intermodal, Rail and customs, Warehousing, Orders and retail, Finance, and Acknowledgments. Click any code pill to copy.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              onClick={() => setSelectedArea('All')}
              style={{
                padding: '9px 16px',
                borderRadius: 99,
                fontSize: 13,
                fontWeight: 600,
                border: '1px solid',
                borderColor: selectedArea === 'All' ? 'var(--brand-secondary)' : 'var(--color-line)',
                background: selectedArea === 'All' ? 'var(--brand-secondary)' : 'transparent',
                color: selectedArea === 'All' ? '#fff' : 'var(--color-ink)',
              }}
            >
              All Areas
            </button>
            {EDI_STANDARDS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedArea(g.id)}
                style={{
                  padding: '9px 16px',
                  borderRadius: 99,
                  fontSize: 13,
                  fontWeight: 500,
                  border: '1px solid',
                  borderColor: selectedArea === g.id ? 'var(--brand-secondary)' : 'var(--color-line)',
                  background: selectedArea === g.id ? 'var(--brand-secondary)' : 'transparent',
                  color: selectedArea === g.id ? '#fff' : 'var(--color-ink)',
                }}
              >
                {g.area}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: 'min(100%, 280px)', flex: '0 1 280px' }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code (e.g. 204, 856, 940)..."
              style={{
                width: '100%',
                padding: '10px 14px 10px 40px',
                borderRadius: 99,
                border: '1px solid var(--color-line)',
                background: 'var(--color-soft)',
                color: 'var(--color-ink)',
                fontSize: 14,
              }}
            />
          </div>
        </div>
      </FadeOnScroll>

      {/* Responsive Card Groups */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 40 }}>
        {filteredGroups.map((g) => (
          <div
            key={g.id}
            id={g.id}
            style={{
              padding: 'clamp(18px, 3vw, 28px)',
              borderRadius: 22,
              background: 'var(--color-soft)',
              border: '1px solid var(--color-line)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: 20, color: 'var(--color-brand)' }}>{g.area}</h2>
                <p style={{ fontSize: 13.5, color: 'var(--color-muted)', marginTop: 4 }}>{g.summary}</p>
              </div>
              <span className="rn-tag" style={{ height: 'fit-content' }}>{g.documents.length} docs</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {g.documents.map((d) => {
                const isCopied = copiedCode === d.code;
                return (
                  <button
                    key={d.code}
                    type="button"
                    onClick={() => handleCopy(d.code)}
                    title="Click to copy X12 code"
                    style={{
                      padding: '8px 14px',
                      borderRadius: 12,
                      background: isCopied ? 'var(--brand-secondary)' : 'var(--color-surface)',
                      color: isCopied ? '#fff' : 'var(--color-ink)',
                      border: `1px solid ${isCopied ? 'var(--brand-secondary)' : 'var(--color-line)'}`,
                      fontSize: 13.5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <strong style={{ color: isCopied ? '#fff' : 'var(--brand-secondary)', fontFamily: 'monospace' }}>
                      {d.code}
                    </strong>
                    <span>{d.name}</span>
                    {isCopied && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <MagneticButton to="/contact/?service=EDI%20Mapping%20%26%20Onboarding" variant="brand" size="md">
        Need Specific Partner Maps? Talk to Us
      </MagneticButton>
    </div>
  );
}
