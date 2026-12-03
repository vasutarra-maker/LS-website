import React from 'react';
import { Link } from 'react-router-dom';
import { FadeOnScroll } from '../components/FadeOnScroll';

export function LegalPage({ type }: { type: 'privacy' | 'offer' }) {
  const title = type === 'privacy' ? 'Privacy Policy' : 'Master Services Terms';

  return (
    <div className="rn-container" style={{ paddingTop: 56, paddingBottom: 80, maxWidth: 860 }}>
      <FadeOnScroll>
        <div style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--color-muted)', marginBottom: 20 }}>
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)' }}>{title}</span>
        </div>

        <h1 style={{ fontSize: 'var(--text-h1)', marginBottom: 24 }}>{title}</h1>
        <p style={{ color: 'var(--color-muted)', lineHeight: 1.75, marginBottom: 20 }}>
          LogisticsStudio safeguards trading partner specifications, AS2/SFTP certificates, EDI message payloads, and proprietary TMS/WMS/ERP operational data under strict confidentiality and mutual non-disclosure terms.
        </p>
        <p style={{ color: 'var(--color-muted)', lineHeight: 1.75 }}>
          For compliance, security, or commercial questions, contact{' '}
          <a href="mailto:hello@logisticsstudio.io" style={{ color: 'var(--color-brand)', textDecoration: 'underline' }}>
            hello@logisticsstudio.io
          </a>
          .
        </p>
      </FadeOnScroll>
    </div>
  );
}
