import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers, Mail, Users } from 'lucide-react';
import { ENGAGEMENT_MODELS, SERVICE_LINES } from '../data/logisticsData';
import { FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyType, setCompanyType] = useState('3PL');
  const [serviceLine, setServiceLine] = useState('Freight Operations');
  const [platform, setPlatform] = useState('BizTalk Server');
  const [model, setModel] = useState('Project');
  const [details, setDetails] = useState('');
  const [acceptPolicy, setAcceptPolicy] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const prefill = searchParams.get('service');
    if (prefill) {
      setDetails(`Inquiry regarding: ${prefill}\n`);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid work email address.');
      return;
    }
    if (!acceptPolicy) {
      setError('Please accept the Privacy Policy to continue.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="rn-container ls-page-header">
      <FadeOnScroll>
        <div className="ls-breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-ink)', fontWeight: 500 }}>Contact</span>
        </div>

        <div className="rn-headline">Talk to Us · Innovate, Automate &amp; Predict</div>
        <h1 style={{ fontSize: 'var(--text-h1)', maxWidth: 860, marginBottom: 16 }}>
          Tell us how your operation actually works
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.8vw, 18px)', color: 'var(--color-muted)', maxWidth: 760, lineHeight: 1.65, marginBottom: 40 }}>
          If you have a trading partner waiting to go live, an EDI setup that keeps you up at night, or a platform you need to move off, talk to us. We’ll start by understanding how your operation actually works.
        </p>
      </FadeOnScroll>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'start' }}>
        <div
          style={{
            padding: 'clamp(22px, 4vw, 38px)',
            borderRadius: 24,
            background: 'var(--color-soft)',
            border: '1px solid var(--color-line)',
          }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: 'center', padding: '32px 12px' }}
            >
              <CheckCircle2 size={48} style={{ color: 'var(--brand-secondary)', margin: '0 auto 16px' }} />
              <h2 style={{ fontSize: 26, marginBottom: 10 }}>Operational Brief Received</h2>
              <p style={{ color: 'var(--color-muted)', marginBottom: 24, lineHeight: 1.6 }}>
                Thank you, {name}. A senior logistics architect specializing in <strong>{serviceLine}</strong> ({platform} · {model}) will follow up with {email} shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setDetails('');
                }}
                style={{ color: 'var(--brand-tertiary)', fontWeight: 600 }}
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Your name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Ellis"
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Work Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@company.com"
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Organization Type</label>
                  <select
                    value={companyType}
                    onChange={(e) => setCompanyType(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  >
                    <option>3PL</option>
                    <option>Freight Forwarder</option>
                    <option>Warehouse Operator</option>
                    <option>Last-Mile Carrier</option>
                    <option>Shipper / Enterprise</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Primary Service Line</label>
                  <select
                    value={serviceLine}
                    onChange={(e) => setServiceLine(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  >
                    {SERVICE_LINES.map((s) => (
                      <option key={s.slug}>{s.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>EDI / Integration Platform</label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  >
                    <option>BizTalk Server</option>
                    <option>Cleo</option>
                    <option>IBM Sterling B2B Integrator</option>
                    <option>CData</option>
                    <option>In-house / Multiple / Choosing</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Preferred Engagement Model</label>
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '13px 15px',
                      borderRadius: 14,
                      border: '1px solid var(--color-line)',
                      background: 'var(--color-surface)',
                      color: 'var(--color-ink)',
                      fontSize: 14.5,
                    }}
                  >
                    {ENGAGEMENT_MODELS.map((m) => (
                      <option key={m.id}>{m.model}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                  Trading partners, documents, or platform challenges
                </label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share trading partner count, WMS/TMS/ERP systems, or upcoming onboarding/migration deadlines..."
                  style={{
                    width: '100%',
                    padding: '13px 15px',
                    borderRadius: 14,
                    border: '1px solid var(--color-line)',
                    background: 'var(--color-surface)',
                    color: 'var(--color-ink)',
                    fontSize: 14.5,
                    resize: 'vertical',
                  }}
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
                <input type="checkbox" checked={acceptPolicy} onChange={(e) => setAcceptPolicy(e.target.checked)} />
                <span>
                  I accept the{' '}
                  <Link to="/privacy-policy/" style={{ color: 'var(--brand-tertiary)', textDecoration: 'underline' }}>
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {error && <div style={{ color: 'var(--color-danger)', fontSize: 14 }}>{error}</div>}

              <div style={{ marginTop: 6 }}>
                <MagneticButton type="submit" variant="brand" size="md">
                  Start Discovery Conversation
                </MagneticButton>
              </div>
            </form>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ padding: 26, borderRadius: 24, border: '1px solid var(--color-line)', background: 'var(--color-surface)' }}>
            <Mail size={22} style={{ color: 'var(--brand-secondary)', marginBottom: 10 }} />
            <div className="rn-headline" style={{ marginBottom: 4 }}>Email</div>
            <a href="mailto:hello@logisticsstudio.io" style={{ fontSize: 19, fontWeight: 600 }}>
              hello@logisticsstudio.io
            </a>
          </div>

          <div style={{ padding: 26, borderRadius: 24, border: '1px solid var(--color-line)', background: 'var(--color-surface)' }}>
            <Users size={22} style={{ color: 'var(--color-brand)', marginBottom: 10 }} />
            <div className="rn-headline" style={{ marginBottom: 4 }}>Engineering Scale</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>400+ Engineers · 14 Years Logistics Only</div>
            <p style={{ fontSize: 14, color: 'var(--color-muted)', marginTop: 6 }}>
              Serving 3PLs, freight forwarders, warehouse operators, and last-mile carriers.
            </p>
          </div>

          <div style={{ padding: 26, borderRadius: 24, border: '1px solid var(--color-line)', background: 'var(--color-surface)' }}>
            <Layers size={22} style={{ color: 'var(--brand-tertiary)', marginBottom: 10 }} />
            <div className="rn-headline" style={{ marginBottom: 4 }}>Core EDI Stack</div>
            <div style={{ fontSize: 14.5, color: 'var(--color-muted)' }}>
              BizTalk Server · Cleo · IBM Sterling B2B Integrator · CData · AS2 / SFTP / VAN / REST APIs
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
