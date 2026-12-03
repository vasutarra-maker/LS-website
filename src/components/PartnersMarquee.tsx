import React from 'react';
import { FadeOnScroll } from './FadeOnScroll';
import './PartnersMarquee.css';

interface PartnerLogoItem {
  id: string;
  name: string;
  render: () => React.ReactNode;
}

const PARTNER_LOGOS: PartnerLogoItem[] = [
  {
    id: 'becker',
    name: 'Becker Logistics',
    render: () => (
      <svg width="154" height="44" viewBox="0 0 154 44" fill="none" aria-label="Becker Logistics">
        <text
          x="4"
          y="25"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="600"
          fontSize="21"
          letterSpacing="0.5"
        >
          BECKER
        </text>
        <text
          x="22"
          y="35"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="500"
          fontSize="6.5"
          letterSpacing="2.4"
        >
          LOGISTICS
        </text>
        <path
          d="M114 5L135 22L114 39"
          stroke="currentColor"
          strokeWidth="3.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    ),
  },
  {
    id: 'pgt',
    name: 'PGT Services',
    render: () => (
      <svg width="160" height="44" viewBox="0 0 160 44" fill="none" aria-label="PGT Services">
        <path d="M8 7H22L36 22L22 37H8L22 22L8 7Z" fill="currentColor" />
        <text
          x="43"
          y="21"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="16.5"
          letterSpacing="0.6"
        >
          PGT
        </text>
        <text
          x="42"
          y="37"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="15.5"
          letterSpacing="0.5"
        >
          SERVICES
        </text>
      </svg>
    ),
  },
  {
    id: 'echo',
    name: 'Echo Global Logistics',
    render: () => (
      <svg width="124" height="44" viewBox="0 0 124 44" fill="none" aria-label="Echo Global Logistics">
        <text
          x="10"
          y="29"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="0.4"
        >
          ECHO
        </text>
        <circle cx="88" cy="22" r="9.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M84 18a5.5 5.5 0 0 1 0 8M89 15.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'jb-hunt',
    name: 'J.B. Hunt',
    render: () => (
      <svg width="166" height="44" viewBox="0 0 166 44" fill="none" aria-label="J.B. Hunt">
        <rect x="4" y="6" width="158" height="32" stroke="currentColor" strokeWidth="2.4" />
        <path d="M12 13L38 30H24L12 22V13Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M154 13L128 30H142L154 22V13Z" stroke="currentColor" strokeWidth="1.5" />
        <line x1="22" y1="14" x2="144" y2="14" stroke="currentColor" strokeWidth="1.5" />
        <line x1="22" y1="30" x2="144" y2="30" stroke="currentColor" strokeWidth="1.5" />
        <text
          x="83"
          y="26.5"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontSize="13.5"
          letterSpacing="0.6"
        >
          J.B. HUNT
        </text>
      </svg>
    ),
  },
  {
    id: 'transplace',
    name: 'Transplace',
    render: () => (
      <svg width="212" height="44" viewBox="0 0 212 44" fill="none" aria-label="Transplace">
        <text
          x="6"
          y="30"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="800"
          fontStyle="italic"
          fontSize="22"
          letterSpacing="1.2"
        >
          TRANSPLACE
        </text>
      </svg>
    ),
  },
  {
    id: 'tank',
    name: 'Tank Logistics',
    render: () => (
      <svg width="108" height="44" viewBox="0 0 108 44" fill="none" aria-label="Tank">
        <text
          x="10"
          y="30"
          fill="currentColor"
          fontFamily="Poppins, sans-serif"
          fontWeight="600"
          fontSize="23"
          letterSpacing="2"
        >
          TANK
        </text>
      </svg>
    ),
  },
];

export function PartnersMarquee() {
  return (
    <section id="partners" className="ls-partners-section" aria-label="Our Trusted Clients">
      <div className="rn-container">
        <FadeOnScroll>
          <div className="ls-partners-head">
            <h2 className="ls-partners-title">
              Our <span>Trusted Clients</span>
            </h2>
          </div>
        </FadeOnScroll>
      </div>

      <div className="ls-partners-marquee">
        <div className="ls-partners-track">
          <div className="ls-partners-group">
            {PARTNER_LOGOS.map((partner) => (
              <div key={partner.id} className="ls-partner-logo" title={partner.name}>
                {partner.render()}
              </div>
            ))}
          </div>
          <div className="ls-partners-group" aria-hidden="true">
            {PARTNER_LOGOS.map((partner) => (
              <div key={`${partner.id}-dup`} className="ls-partner-logo">
                {partner.render()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
