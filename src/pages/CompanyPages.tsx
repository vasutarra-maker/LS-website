import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  DELIVERY_STEPS,
  ENGAGEMENT_MODELS,
  HERO_STATS,
  WHY_LOGISTICS_STUDIO,
} from '../data/logisticsData';
import { CountUp, FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';
import { asset } from '../utils/asset';

export function HowWeWorkPage() {
  const [activeModel, setActiveModel] = useState(0);
  const selectedModel = ENGAGEMENT_MODELS[activeModel];

  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>How we work</span>
        </div>

        <div className="rn-headline">Engagement &amp; Delivery</div>
        <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 860, marginBottom: 16 }}>
          How we work
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', color: 'var(--color-muted)', maxWidth: 740, lineHeight: 1.65, marginBottom: 42 }}>
          You can work with us in three ways, and move between them as your needs change. Most engagements follow the same five disciplined steps.
        </p>
      </FadeOnScroll>

      {/* Engagement Models Table & Interactive Selector */}
      <section id="models" style={{ marginBottom: 56 }}>
        <FadeOnScroll>
          <h2 style={{ fontSize: 'var(--text-h2)', marginBottom: 20 }}>Three Engagement Models</h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 22 }}>
            {ENGAGEMENT_MODELS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModel(idx)}
                style={{
                  padding: '11px 22px',
                  borderRadius: 99,
                  fontSize: 14.5,
                  fontWeight: 600,
                  border: '1.5px solid',
                  borderColor: activeModel === idx ? 'var(--brand-secondary)' : 'var(--color-line)',
                  background: activeModel === idx ? 'var(--brand-secondary)' : 'var(--color-soft)',
                  color: activeModel === idx ? '#fff' : 'var(--color-ink)',
                }}
              >
                {m.model}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedModel.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              style={{
                padding: 'clamp(22px, 4vw, 34px)',
                borderRadius: 24,
                background: 'var(--color-field-warm)',
                border: '1.5px solid rgba(242, 101, 47, 0.35)',
                marginBottom: 28,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-secondary)', marginBottom: 8 }}>
                Selected Model
              </div>
              <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: 10 }}>{selectedModel.model}</h3>
              <p style={{ fontSize: 16.5, marginBottom: 8 }}>
                <strong>How it works:</strong> {selectedModel.howItWorks}
              </p>
              <p style={{ fontSize: 15, color: 'var(--color-muted)' }}>
                <strong>Good for:</strong> {selectedModel.goodFor}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="ls-table-wrap">
            <table className="ls-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>How it works</th>
                  <th>Good for</th>
                </tr>
              </thead>
              <tbody>
                {ENGAGEMENT_MODELS.map((m) => (
                  <tr key={m.id}>
                    <td style={{ fontWeight: 700, color: 'var(--brand-secondary)', whiteSpace: 'nowrap' }}>{m.model}</td>
                    <td>{m.howItWorks}</td>
                    <td style={{ color: 'var(--color-muted)' }}>{m.goodFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeOnScroll>
      </section>

      {/* 5 Delivery Steps */}
      <section id="steps" style={{ marginBottom: 48 }}>
        <FadeOnScroll>
          <h2 style={{ fontSize: 'var(--text-h2)', marginBottom: 22 }}>
            Most engagements follow the same five steps
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
            {DELIVERY_STEPS.map((step) => (
              <div
                key={step.number}
                style={{
                  padding: 24,
                  borderRadius: 22,
                  background: 'var(--color-soft)',
                  border: '1px solid var(--color-line)',
                  borderTop: '3px solid var(--brand-tertiary)',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--brand-secondary)', marginBottom: 10 }}>
                  STEP {step.number}
                </div>
                <h3 style={{ fontSize: 19, marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6 }}>{step.description}</p>
              </div>
            ))}
          </div>
        </FadeOnScroll>
      </section>

      <MagneticButton to={`/contact/?service=${encodeURIComponent(selectedModel.model + ' Engagement')}`} variant="brand" size="md">
        Start With {selectedModel.model}
      </MagneticButton>
    </div>
  );
}

export function WhyUsPage() {
  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Why Logistics Studio</span>
        </div>

        <div className="rn-headline">Innovate, Automate &amp; Predict</div>
        <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 880, marginBottom: 16 }}>
          Why Logistics Studio
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', color: 'var(--color-muted)', maxWidth: 800, lineHeight: 1.65, marginBottom: 38 }}>
          For 14 years, Logistics Studio has built technology for one industry only: logistics. We work with 3PLs, freight forwarders, warehouse operators and last mile carriers.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18, marginBottom: 42 }}>
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              style={{
                padding: 24,
                borderRadius: 22,
                background: 'var(--color-soft)',
                border: '1px solid var(--color-line)',
              }}
            >
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  color: idx % 2 === 0 ? 'var(--color-brand)' : 'var(--brand-secondary)',
                  lineHeight: 1,
                }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--color-muted)', marginTop: 10 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 42 }}>
          <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid var(--color-line)', height: 250 }}>
            <img src={asset('/images/warehouse-ops.jpg')} alt="3PL warehouse fulfillment technology" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid var(--color-line)', height: 250 }}>
            <img src={asset('/images/ai-freight.jpg')} alt="AI and Automation Solutions for freight operations" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
          {WHY_LOGISTICS_STUDIO.map((w, idx) => (
            <div
              key={w.id}
              style={{
                padding: 24,
                borderRadius: 22,
                background: 'var(--color-soft)',
                border: '1px solid var(--color-line)',
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
              }}
            >
              <CheckCircle2 size={22} style={{ color: 'var(--brand-secondary)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--brand-tertiary)', marginBottom: 4 }}>
                  0{idx + 1} · DIFFERENTIATOR
                </div>
                <h2 style={{ fontSize: 20, marginBottom: 6 }}>{w.title}</h2>
                <p style={{ fontSize: 14.5, color: 'var(--color-muted)', lineHeight: 1.6 }}>{w.description}</p>
              </div>
            </div>
          ))}
        </div>

        <MagneticButton to="/contact/" variant="brand" size="md">
          Talk to Our Logistics Engineers
        </MagneticButton>
      </FadeOnScroll>
    </div>
  );
}
