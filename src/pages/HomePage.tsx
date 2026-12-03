import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { Boxes, FileText, Play, Plus, Ship, Truck } from 'lucide-react';
import {
  DELIVERY_STEPS,
  EDI_AREAS,
  EDI_PLATFORMS,
  ENGAGEMENT_MODELS,
  LOGISTICS_FAQS,
  SERVICE_LINES,
} from '../data/logisticsData';
import { CountUp, FadeOnScroll } from '../components/FadeOnScroll';
import { MagneticButton } from '../components/MagneticButton';
import { ShowreelModal } from '../components/ShowreelModal';
import { HeroLogisticsScene } from '../components/HeroLogisticsScene';
import { asset } from '../utils/asset';
import './HomePage.css';

function LaurelWreath({
  top,
  middle,
  bottom,
}: {
  top: string;
  middle: string;
  bottom: string;
}) {
  return (
    <div className="rn-wreath-item">
      <svg
        width="172"
        height="76"
        viewBox="0 0 172 76"
        fill="none"
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, margin: 'auto', pointerEvents: 'none', opacity: 0.25 }}
      >
        <path d="M28 66C14 54 12 24 28 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M20 52L12 48M16 40L8 37M17 28L10 24M22 17L17 12M25 60L18 61"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M144 66C158 54 160 24 144 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M152 52L160 48M156 40L164 37M155 28L162 24M150 17L155 12M147 60L154 61"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'var(--font-display)', lineHeight: 1.15 }}>
        {top}
      </div>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--brand-secondary)', marginTop: 2 }}>
        {middle}
      </div>
      <div style={{ fontSize: 11, color: 'var(--color-muted)', marginTop: 3 }}>{bottom}</div>
    </div>
  );
}

const STANDARD_QUAD_ITEMS = [
  { id: 'truckload-ltl', code: '204 · 214', label: 'Truckload & LTL', icon: Truck },
  { id: 'ocean-intermodal', code: '300 · 315', label: 'Ocean & Intermodal', icon: Ship },
  { id: 'warehousing', code: '940 · 945', label: 'Warehousing (3PL)', icon: Boxes },
  { id: 'orders-retail', code: '850 · 856', label: 'Orders & Retail', icon: FileText },
];

const REASONS_LIST = [
  {
    text: 'Onboard trading partners cleanly across AS2, SFTP, VAN, or API',
    to: '/edi/trading-partner-onboarding/',
    icon: 'partner',
  },
  {
    text: 'Eliminate fragile EDI setups or migrate off ageing platforms without downtime',
    to: '/edi/migration-modernization/',
    icon: 'workflow',
  },
  {
    text: 'Connect EDI directly to your ERP, WMS, and TMS with a domain-native team',
    to: '/services/',
    icon: 'platform',
  },
] as const;

function ReasonVectorIcon({ kind }: { kind: 'partner' | 'workflow' | 'platform' }) {
  if (kind === 'partner') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M18 4C11.9249 4 7 8.92487 7 15C7 19.059 9.20165 22.6041 12.482 24.5105C13.1162 24.8791 13.5 25.5625 13.5 26.2959V27.5C13.5 28.6046 14.3954 29.5 15.5 29.5H20.5C21.6046 29.5 22.5 28.6046 22.5 27.5V26.2959C22.5 25.5625 22.8838 24.8791 23.518 24.5105C26.7984 22.6041 29 19.059 29 15C29 8.92487 24.0751 4 18 4Z"
          stroke="#1368f6"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14.5 32.5H21.5" stroke="#002ca0" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M18 11V17" stroke="#f2652f" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M15 14H21" stroke="#f2652f" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'workflow') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="13" y="5" width="10" height="7" rx="2" fill="#1368f6" />
        <rect x="4" y="23" width="10" height="7" rx="2" fill="#002ca0" />
        <rect x="22" y="23" width="10" height="7" rx="2" fill="#1368f6" />
        <path d="M18 12V17.5M18 17.5H9V23M18 17.5H27V23" stroke="#f2652f" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="9" y="4" width="18" height="28" rx="4" stroke="#1368f6" strokeWidth="2.4" />
      <rect x="13" y="9" width="10" height="12" rx="1.5" stroke="#002ca0" strokeWidth="2" />
      <circle cx="18" cy="26.5" r="1.6" fill="#f2652f" />
    </svg>
  );
}

const PILLAR_SECTIONS = [
  {
    number: '01',
    id: 'edi-onboarding',
    title: 'EDI Foundation & Integration',
    description:
      'Whether you trade with 40 partners or 400, we cover strategy, partner onboarding, mapping & translation, and direct ERP, WMS & TMS integration.',
    viewMoreHref: '/edi/',
    cards: [
      {
        title: EDI_AREAS[0].title,
        description:
          'A review of how your EDI works today, and a plan for where it should go. We audit every trading partner, document type, map, connection, error rate, and VAN fee so you know what to keep and fix first.',
        href: `/edi/${EDI_AREAS[0].slug}/`,
        image: asset('/images/edi-flow.jpg'),
      },
      {
        title: EDI_AREAS[1].title,
        description:
          'Connecting a new trading partner from first contact through testing, certification, and go-live. We collect specs, configure IDs, exchange AS2/SFTP keys, test edge cases, and monitor production traffic.',
        href: `/edi/${EDI_AREAS[1].slug}/`,
        image: asset('/images/warehouse-ops.jpg'),
      },
      {
        title: EDI_AREAS[2].title,
        description:
          'Building and maintaining maps in BizTalk Server, Cleo, IBM Sterling B2B Integrator, and CData. Every map is tested against partner guides for split shipments, partial receipts, and multi-stop loads.',
        href: `/edi/${EDI_AREAS[2].slug}/`,
        image: asset('/images/platforms-migration.jpg'),
      },
      {
        title: EDI_AREAS[3].title,
        description:
          'Connecting EDI directly to the systems running your operation via database, file, message queue, and API layers — including REST/JSON to X12 bridges so zero documents are re-keyed by hand.',
        href: `/edi/${EDI_AREAS[3].slug}/`,
        image: asset('/images/hero-logistics.jpg'),
      },
    ],
  },
  {
    number: '02',
    id: 'edi-operations',
    title: 'Connectivity, Support & Migration',
    description:
      'Keeping live transactions moving across AS2, SFTP, VAN, and APIs — from certification and 997/999 compliance to full Managed EDI and side-by-side platform upgrades.',
    viewMoreHref: '/edi/managed-edi-services/',
    cards: [
      {
        title: EDI_AREAS[4].title,
        description:
          'Setting up and maintaining AS2 with certificate tracking and MDN receipts, SFTP/FTPS, VAN mailboxes, direct partner migrations, HTTPS web services, and managed file transfer through Cleo.',
        href: `/edi/${EDI_AREAS[4].slug}/`,
        image: asset('/images/edi-flow.jpg'),
      },
      {
        title: EDI_AREAS[5].title,
        description:
          'Proving every document meets partner rules before production and staying compliant afterwards. We validate syntax, reconcile 997, 999, and TA1 acknowledgments, and prevent costly chargebacks.',
        href: `/edi/${EDI_AREAS[5].slug}/`,
        image: asset('/images/warehouse-ops.jpg'),
      },
      {
        title: 'Support & Managed EDI',
        description:
          'Day-to-day live transaction monitoring, exception handling, root cause analysis, and missing acknowledgment follow-ups — or full outsourced EDI ownership under one predictable agreement.',
        href: `/edi/${EDI_AREAS[7].slug}/`,
        image: asset('/images/hero-logistics.jpg'),
      },
      {
        title: EDI_AREAS[8].title,
        description:
          'Moving off older BizTalk Server versions, legacy Cleo or Sterling installs, or home-grown scripts in planned waves. We run old and new side by side so live trading is never disrupted.',
        href: `/edi/${EDI_AREAS[8].slug}/`,
        image: asset('/images/platforms-migration.jpg'),
      },
    ],
  },
  {
    number: '03',
    id: 'logistics-engineering',
    title: 'Logistics Engineering & AI',
    description:
      'Five complementary service lines built on 14 years of logistics-only experience — planned, built, and scaled by our 400-engineer team.',
    viewMoreHref: '/services/',
    cards: [
      {
        title: SERVICE_LINES[1].title,
        description:
          'Technology roadmaps, architecture, and custom logistics software built by one team in Java and Spring Boot, Python, Ruby on Rails, React, native iOS/Android, and Terraform.',
        href: `/services/${SERVICE_LINES[1].slug}/`,
        image: SERVICE_LINES[1].image,
      },
      {
        title: SERVICE_LINES[2].title,
        description:
          'Engineers from our 400-engineer bench built over 14 years in logistics. Specialists arrive fluent in load tenders, ASNs, and freight invoices — productive from the very first sprint.',
        href: `/services/${SERVICE_LINES[2].slug}/`,
        image: SERVICE_LINES[2].image,
      },
      {
        title: SERVICE_LINES[3].title,
        description:
          'Forecasting, exception pattern detection, and workflow automation built on operational telemetry from your EDI, TMS, and WMS — leveraging enterprise platforms such as IBM watsonx.',
        href: `/services/${SERVICE_LINES[3].slug}/`,
        image: SERVICE_LINES[3].image,
      },
      {
        title: SERVICE_LINES[5].title,
        description:
          'Phased modernization off ageing core applications paired with supply chain sustainability tooling for emissions reporting, route optimization, and partner EDI/telematics capture.',
        href: `/services/${SERVICE_LINES[5].slug}/`,
        image: SERVICE_LINES[5].image,
      },
    ],
  },
];

const PLATFORM_SHOWCASE = [
  {
    ...EDI_PLATFORMS[0],
    tags: ['Integration', 'Orchestration', 'Legacy Upgrades'],
    image: asset('/images/platforms-migration.jpg'),
  },
  {
    ...EDI_PLATFORMS[1],
    tags: ['B2B & EDI', 'Managed File Transfer', 'AS2 / SFTP'],
    image: asset('/images/edi-flow.jpg'),
  },
  {
    ...EDI_PLATFORMS[2],
    tags: ['High-Volume B2B', 'Trading Partners', 'X12'],
    image: asset('/images/hero-logistics.jpg'),
  },
  {
    ...EDI_PLATFORMS[3],
    tags: ['Data Connectivity', 'API-to-EDI', 'ERP / WMS'],
    image: asset('/images/ai-freight.jpg'),
  },
];

const HOW_WE_WORK_TABS = [
  {
    id: 'project',
    title: ENGAGEMENT_MODELS[0].model,
    subtitle: 'Fixed scope & timeline',
    initials: '01',
    badgeBg: '#002ca0',
    ratingLabel: 'Model 01',
    tag: 'Platform migration, partner onboardings & integrations',
    body: `${ENGAGEMENT_MODELS[0].howItWorks}. Ideal for a platform migration, a batch of partner onboardings, or a new integration with predictable milestones.`,
  },
  {
    id: 'dedicated',
    title: ENGAGEMENT_MODELS[1].model,
    subtitle: '400-engineer logistics bench',
    initials: '02',
    badgeBg: '#1368f6',
    ratingLabel: 'Model 02',
    tag: 'Ongoing development & long-term product work',
    body: `${ENGAGEMENT_MODELS[1].howItWorks}. Engineers arrive already fluent in load tenders, ASNs, and freight invoices—productive from sprint one.`,
  },
  {
    id: 'managed',
    title: ENGAGEMENT_MODELS[2].model,
    subtitle: 'Full EDI ownership',
    initials: '03',
    badgeBg: '#f2652f',
    ratingLabel: 'Model 03',
    tag: 'EDI support, monitoring & fully managed EDI',
    body: `${ENGAGEMENT_MODELS[2].howItWorks}. We run onboarding, mapping, connectivity, monitoring, and support with one named team and regular reporting.`,
  },
  {
    id: 'steps',
    title: '5-Step Process',
    subtitle: 'Discover → Support',
    initials: '04',
    badgeBg: '#081c54',
    ratingLabel: 'Step 04 · 5 Steps',
    tag: DELIVERY_STEPS.map((s) => s.title).join(' · '),
    body: 'Discover your operation and partners. Plan scope, timeline, and metrics. Build in short cycles. Test and go live with real data. Support and improve continuously.',
  },
];

export function HomePage() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [activePlatformIdx, setActivePlatformIdx] = useState(0);
  const [activeWorkTab, setActiveWorkTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const platformsTrackRef = useRef<HTMLElement>(null);
  const workTrackRef = useRef<HTMLElement>(null);

  const { scrollYProgress: platformsProgress } = useScroll({
    target: platformsTrackRef,
    offset: ['start 82px', 'end end'],
  });

  useMotionValueEvent(platformsProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 760) return;
    const idx = Math.min(
      PLATFORM_SHOWCASE.length - 1,
      Math.max(0, Math.floor(latest * PLATFORM_SHOWCASE.length))
    );
    setActivePlatformIdx((prev) => (prev !== idx ? idx : prev));
  });

  const { scrollYProgress } = useScroll({
    target: workTrackRef,
    offset: ['start 82px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 760) return;
    const idx = Math.min(
      HOW_WE_WORK_TABS.length - 1,
      Math.max(0, Math.floor(latest * HOW_WE_WORK_TABS.length))
    );
    setActiveWorkTab((prev) => (prev !== idx ? idx : prev));
  });

  const handleSelectWorkTab = (idx: number) => {
    setActiveWorkTab(idx);
    if (typeof window === 'undefined' || window.innerWidth <= 760 || !workTrackRef.current) return;
    const rect = workTrackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top - 82;
    const scrollableDistance = Math.max(
      1,
      workTrackRef.current.offsetHeight - window.innerHeight + 82
    );
    const targetProgress = (idx + 0.15) / HOW_WE_WORK_TABS.length;
    window.scrollTo({
      top: trackTop + scrollableDistance * targetProgress,
      behavior: 'smooth',
    });
  };

  const currentPlatform = PLATFORM_SHOWCASE[activePlatformIdx];
  const currentTab = HOW_WE_WORK_TABS[activeWorkTab];

  return (
    <div>
      {/* 1. HERO SECTION (centered editorial hero + multi-modal animated logistics scene) */}
      <section className="rn-hero">
        <HeroLogisticsScene />
        <div className="rn-hero-center">
          <motion.h1
            className="rn-hero-title"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to="/edi/" className="rn-underlined-link rn-underlined-zigzag">
              Automate the routine.
            </Link>
            <Link to="/services/ai-data-science/" className="rn-underlined-link rn-underlined-waved">
              Accelerate with AI
            </Link>
          </motion.h1>

          <motion.button
            type="button"
            className="rn-showreel-trigger"
            onClick={() => setShowreelOpen(true)}
            aria-label="Play capabilities overview"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg
              width="132"
              height="132"
              viewBox="0 0 132 132"
              className="rn-spin-slow"
              style={{ position: 'absolute', inset: 0 }}
              aria-hidden="true"
            >
              <defs>
                <path
                  id="showreelCirclePath"
                  d="M 66, 66 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                />
              </defs>
              <text fill="currentColor" fontSize="9.6" fontWeight="500" letterSpacing="1.4px">
                <textPath href="#showreelCirclePath" textLength="298" lengthAdjust="spacing">
                  INNOVATE • AUTOMATE • PREDICT •
                </textPath>
              </text>
            </svg>
            <span className="rn-showreel-center">
              <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} />
            </span>
          </motion.button>
        </div>

        {/* Bottom-right vertical scroll indicator (matching reference screenshot 1) */}
        <a href="#intro" className="rn-hero-scroll" aria-label="Scroll to introduction">
          <span className="rn-hero-scroll-dot" />
          <span className="rn-hero-scroll-track">
            <span className="rn-hero-scroll-thumb" />
          </span>
          <span className="rn-hero-scroll-ring" />
        </a>
      </section>

      {/* 2. INTRODUCTION / WHAT WE DO */}
      <section id="intro" className="rn-section">
        <div className="rn-container">
          <FadeOnScroll>
            <div className="rn-headline">Introduction</div>
            <div className="rn-row">
              <div className="rn-col-8">
                <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 1.24, marginBottom: 20 }}>
                  For 14 years, Logistics Studio has built technology for one industry only: logistics.
                </h2>
              </div>
              <div className="rn-col-4" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <p style={{ color: 'var(--color-muted)', fontSize: 15.5 }}>
                  We work with 3PLs, freight forwarders, warehouse operators and last mile carriers. Our 400 engineer team knows the code and also knows how a load tender, an ASN or a freight invoice moves through a business.
                </p>
                <div>
                  <MagneticButton to="/services/" variant="outline" size="md">
                    Services at a Glance
                  </MagneticButton>
                </div>
              </div>
            </div>
          </FadeOnScroll>
        </div>
      </section>

      {/* 3. YOU MAY NEED OUR SERVICES IF */}
      <section className="rn-section">
        <div className="rn-container">
          <FadeOnScroll>
            <div className="rn-row">
              <div className="rn-col-5">
                <h3 style={{ fontSize: 'clamp(20px, 2.1vw, 26px)', fontWeight: 400, lineHeight: 1.4, maxWidth: 280 }}>
                  You may need our services if you want to:
                </h3>
              </div>
              <div className="rn-col-7">
                <div className="rn-reasons-list">
                  {REASONS_LIST.map((reason) => (
                    <Link key={reason.text} to={reason.to} className="rn-reason-item">
                      <span className="rn-reason-icon">
                        <ReasonVectorIcon kind={reason.icon} />
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(20px, 2.2vw, 27px)',
                          fontWeight: 500,
                          lineHeight: 1.35,
                          letterSpacing: '-0.015em',
                        }}
                      >
                        {reason.text}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </FadeOnScroll>
        </div>
      </section>

      {/* 4, 5, 6. STICKY 01 / 02 / 03 SERVICE & EDI PILLARS (matching ref image 1 & 2 hover reveal) */}
      {PILLAR_SECTIONS.map((pillar) => (
        <section key={pillar.id} id={pillar.id} className="rn-section">
          <div className="rn-container">
            <div className="rn-row">
              <div className="rn-col-5 rn-sticky">
                <FadeOnScroll>
                  <div className="rn-pillar-num">{pillar.number}</div>
                  <h2 style={{ fontSize: 'var(--text-h2)', maxWidth: 360 }}>{pillar.title}</h2>
                </FadeOnScroll>
              </div>

              <div className="rn-col-7">
                <FadeOnScroll>
                  <p className="rn-pillar-lead">{pillar.description}</p>
                  <MagneticButton to={pillar.viewMoreHref} variant="outline" size="md">
                    View More
                  </MagneticButton>
                </FadeOnScroll>

                <div className="rn-cards-grid">
                  {pillar.cards.map((card, cIdx) => (
                    <FadeOnScroll key={card.title} delay={cIdx * 0.06}>
                      <Link to={card.href} className="rn-reveal-card">
                        <div className="rn-reveal-card-text">
                          <h3 className="rn-reveal-card-title">{card.title}</h3>
                          <p className="rn-reveal-card-desc">{card.description}</p>
                        </div>
                        <div className="rn-reveal-card-image">
                          <img src={card.image} alt={card.title} loading="lazy" />
                        </div>
                      </Link>
                    </FadeOnScroll>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* 7. PLATFORMS WE WORK WITH (Sticky 2-col scrollytelling matching ref image 1 & 2) */}
      <section className="rn-section" style={{ paddingBottom: 0 }}>
        <div className="rn-container">
          <FadeOnScroll>
            <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 1.22, maxWidth: 740, marginBottom: 14 }}>
              Platforms We Work With Across the Logistics Ecosystem
            </h2>
            <p style={{ color: 'var(--color-muted)', maxWidth: 640 }}>
              We have deep production experience on the platforms most logistics EDI runs on. Most of our clients run two or three of these side by side, often with older versions in the mix.
            </p>
          </FadeOnScroll>
        </div>
      </section>

      <section ref={platformsTrackRef} className="rn-platforms-scroll-track">
        {/* Desktop Sticky Pinned Showcase */}
        <div className="rn-platforms-sticky-frame">
          <div className="rn-container">
            <div className="rn-platform-showcase-grid">
              <motion.div
                key={`${currentPlatform.slug}-content`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.34, delay: 0, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="rn-platform-label">{currentPlatform.name}</div>
                <h3 className="rn-platform-headline">{currentPlatform.whatWeDo}</h3>
                <div className="rn-platform-tags-row">
                  {currentPlatform.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <MagneticButton to={`/platforms/#${currentPlatform.slug}`} variant="outline" size="md">
                  View More
                </MagneticButton>
              </motion.div>

              <motion.div
                key={`${currentPlatform.slug}-image`}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rn-platform-image-box"
              >
                <img src={currentPlatform.image} alt={currentPlatform.name} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Stacked View (content first, image second) */}
        <div className="rn-container rn-platform-mobile-list" style={{ paddingTop: 28, paddingBottom: 40 }}>
          {PLATFORM_SHOWCASE.map((item) => (
            <div key={item.slug} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <FadeOnScroll delay={0}>
                <div className="rn-platform-label" style={{ marginBottom: 10 }}>{item.name}</div>
                <h3 className="rn-platform-headline" style={{ fontSize: 22, marginBottom: 12 }}>{item.whatWeDo}</h3>
                <div className="rn-platform-tags-row" style={{ marginBottom: 18 }}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <MagneticButton to={`/platforms/#${item.slug}`} variant="outline" size="sm">
                  View More
                </MagneticButton>
              </FadeOnScroll>
              <FadeOnScroll delay={0.22}>
                <div className="rn-platform-image-box" style={{ height: 220 }}>
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
              </FadeOnScroll>
            </div>
          ))}
        </div>
      </section>

      {/* 8. HOW WE WORK STICKY SCROLLYTELLING SECTION (pins 01 -> 02 -> 03 -> 04 on scroll) */}
      <section ref={workTrackRef} className="rn-work-scroll-track">
        <div className="rn-work-sticky-frame">
          <div className="rn-container">
            <h2 style={{ fontSize: 'var(--text-h2)', fontWeight: 500, maxWidth: 740, lineHeight: 1.24, marginBottom: 44 }}>
              How we work — three engagement models and five delivery steps:
            </h2>

            <div className="rn-work-layout">
              <div className="rn-work-tabs" role="tablist" aria-label="Engagement models">
                {HOW_WE_WORK_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeWorkTab}
                    onClick={() => handleSelectWorkTab(idx)}
                    className={`rn-author-btn ${idx === activeWorkTab ? 'active' : ''}`}
                  >
                    <span className="rn-author-avatar" style={{ background: tab.badgeBg }}>
                      {tab.initials}
                    </span>
                    <span>
                      <span style={{ display: 'block', fontWeight: 600, fontSize: 13.5, color: 'var(--color-ink)' }}>
                        {tab.title}
                      </span>
                      <span style={{ display: 'block', fontSize: 12, color: 'var(--color-muted)', marginTop: 2 }}>
                        {tab.subtitle}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="rn-work-panel">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="rn-work-meta">
                    <span style={{ color: 'var(--brand-secondary)', fontSize: 14, letterSpacing: '2px' }}>
                      ★★★★★
                    </span>
                    <span style={{ width: 1, height: 16, background: 'var(--color-line)' }} />
                    <span style={{ fontWeight: 600 }}>{currentTab.ratingLabel}</span>
                    <span style={{ color: 'var(--color-muted)' }}>· {currentTab.tag}</span>
                  </div>

                  <blockquote className="rn-work-quote">{currentTab.body}</blockquote>

                  <Link
                    to="/how-we-work/"
                    style={{ fontSize: 14, fontWeight: 600, color: 'var(--brand-tertiary)' }}
                  >
                    Explore full delivery workflow →
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. NUMBERS (matching exact skeleton of reference image 1) */}
      <section className="rn-section">
        <div className="rn-container">
          <FadeOnScroll>
            <div className="rn-row">
              <div className="rn-col-3">
                <h2 style={{ fontSize: 'var(--text-h5)', fontWeight: 400 }}>Numbers</h2>
              </div>
              <div className="rn-col-9">
                <div className="rn-numbers-top">
                  <div>
                    <div className="rn-numbers-big">
                      <CountUp end={14} />
                    </div>
                    <div className="rn-numbers-sub">
                      <strong>years</strong>
                      <br />
                      logistics only
                    </div>
                  </div>
                  <div>
                    <div className="rn-numbers-big">
                      <CountUp end={400} suffix="+" />
                    </div>
                    <div className="rn-numbers-sub">
                      engineers who
                      <br />
                      know logistics
                    </div>
                  </div>
                </div>

                {/* 2x2 Borderless Circle-Badge Grid */}
                <div className="rn-platforms-grid">
                  {STANDARD_QUAD_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.id}
                        to={`/edi-standards/#${item.id}`}
                        className="rn-platform-card"
                      >
                        <span className="rn-platform-circle">
                          <Icon size={22} />
                        </span>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ color: 'var(--brand-secondary)', fontSize: 12, letterSpacing: '1px' }}>
                              ★★★★★
                            </span>
                            <span style={{ fontSize: 13.5, fontWeight: 600 }}>{item.code}</span>
                          </div>
                          <div style={{ fontSize: 13.5, color: 'var(--color-muted)', marginTop: 2 }}>
                            {item.label}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* 3 + 2 Laurel Wreath & Partner Badges (Why Logistics Studio concise pillars) */}
                <div className="rn-awards-grid">
                  <Link to="/why-logistics-studio/">
                    <LaurelWreath top="14 Years" middle="LOGISTICS ONLY" bottom="No banking or retail" />
                  </Link>
                  <Link to="/why-logistics-studio/">
                    <LaurelWreath top="400+" middle="ENGINEERS" bottom="Freight, WMS & EDI" />
                  </Link>
                  <Link to="/edi/">
                    <LaurelWreath top="Whole EDI" middle="LIFECYCLE" bottom="9 areas under one roof" />
                  </Link>
                  <Link to="/platforms/">
                    <LaurelWreath top="4 Platforms" middle="BIZTALK · CLEO" bottom="Sterling & CData" />
                  </Link>
                  <Link to="/services/legacy-migration/" className="rn-partner-badge">
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: 'var(--gradient-brand)',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: 13,
                        flexShrink: 0,
                      }}
                    >
                      LS
                    </span>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600, fontFamily: 'var(--font-display)', lineHeight: 1.15 }}>
                        Old &amp; New Together
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 3 }}>
                        Zero-downtime migration
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </FadeOnScroll>
        </div>
      </section>

      {/* 10. FAQ SECTION (matching reference screenshot 1 layout & size) */}
      <section className="rn-section">
        <div className="rn-container">
          <FadeOnScroll>
            <div className="rn-row">
              <div className="rn-col-4">
                <h2 style={{ fontSize: 'var(--text-h3)', fontWeight: 500 }}>FAQ</h2>
              </div>
              <div className="rn-col-8">
                <div className="rn-faq-list">
                  {LOGISTICS_FAQS.map((item) => {
                    const isOpen = openFaq === item.id;
                    return (
                      <div key={item.id} className="rn-faq-item">
                        <button
                          type="button"
                          className="rn-faq-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq((cur) => (cur === item.id ? null : item.id))}
                        >
                          <Plus
                            size={26}
                            strokeWidth={1.6}
                            style={{
                              flexShrink: 0,
                              marginTop: '0.16em',
                              color: 'var(--brand-secondary)',
                              transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                              transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                          />
                          <span>{item.question}</span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                              style={{ overflow: 'hidden' }}
                            >
                              <p className="rn-faq-answer">{item.answer}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </FadeOnScroll>
        </div>
      </section>

      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </div>
  );
}
