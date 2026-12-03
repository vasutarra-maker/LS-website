import React from 'react';
import { motion } from 'framer-motion';

const pillBaseStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.06em',
  padding: '2px 9px',
  borderRadius: 99,
  border: '1px solid var(--color-line)',
};

export function HeroLogisticsScene() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {/* Upper Curved Air-Freight Telemetry Arc + Cargo Plane */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(14px, 4vh, 42px)',
          left: 0,
          right: 0,
          height: 110,
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          opacity: 0.85,
        }}
      >
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          preserveAspectRatio="none"
          style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
        >
          <path
            d="M0 78 Q 720 4 1440 74"
            stroke="var(--color-line)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        </svg>

        <motion.div
          animate={{
            left: ['-8%', '106%'],
            top: [54, 14, 50],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
            delay: -4,
          }}
          style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}
        >
          <span
            style={{
              ...pillBaseStyle,
              background: 'var(--color-field)',
              color: 'var(--brand-tertiary)',
            }}
          >
            Air Freight
          </span>
          <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
            <path
              d="M2 12H16L22 4H26L23 12H36L40 8H43L41 13L44 15L41 16H22L16 20H12L15 15H4L2 12Z"
              fill="var(--brand-tertiary)"
            />
            <path d="M18 12H30L27 14.5H18V12Z" fill="#f2652f" />
          </svg>
        </motion.div>
      </div>

      {/* Lower Multi-Modal Logistics Horizon (Ship, Train, Truck) */}
      <div
        style={{
          position: 'absolute',
          left: 'clamp(44px, 5vw, 84px)',
          right: 'clamp(44px, 5vw, 84px)',
          bottom: 'clamp(40px, 6.5vh, 68px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        }}
      >
        {/* Track 1 (Ocean Waves + Container Ship) */}
        <div style={{ position: 'relative', height: 42, borderBottom: '1px dashed rgba(19, 104, 246, 0.25)' }}>
          <motion.div
            animate={{ left: ['-14%', '106%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear', delay: -16 }}
            style={{ position: 'absolute', bottom: 4, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
          >
            <svg width="118" height="36" viewBox="0 0 118 36" fill="none">
              <rect x="26" y="10" width="16" height="9" rx="1.5" fill="#f2652f" />
              <rect x="44" y="10" width="16" height="9" rx="1.5" fill="#1368f6" />
              <rect x="62" y="10" width="16" height="9" rx="1.5" fill="#edad4f" />
              <rect x="34" y="2" width="15" height="7" rx="1.5" fill="#002ca0" />
              <rect x="51" y="2" width="15" height="7" rx="1.5" fill="#f2652f" />
              <path d="M82 5H94V19H82V5Z" fill="var(--color-ink)" />
              <rect x="85" y="8" width="6" height="4" rx="0.8" fill="#1368f6" />
              <path d="M6 19H110L100 31H14L6 19Z" fill="#002ca0" />
              <path d="M10 26H104" stroke="#f2652f" strokeWidth="2.2" />
              <path
                d="M2 34C10 31 18 31 26 34C34 37 42 37 50 34C58 31 66 31 74 34C82 37 90 37 98 34C106 31 112 31 116 34"
                stroke="#1368f6"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
            <span
              style={{
                ...pillBaseStyle,
                background: 'var(--color-field)',
                color: 'var(--brand-tertiary)',
              }}
            >
              Ocean
            </span>
          </motion.div>
        </div>

        {/* Track 2 (Rail + Freight Train moving right-to-left) */}
        <div style={{ position: 'relative', height: 36, borderBottom: '1.5px dashed var(--color-line)' }}>
          <motion.div
            animate={{ left: ['106%', '-20%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear', delay: -7 }}
            style={{ position: 'absolute', bottom: 2, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
          >
            <span
              style={{
                ...pillBaseStyle,
                background: 'var(--color-soft)',
                color: 'var(--color-ink)',
              }}
            >
              Rail
            </span>
            <svg width="164" height="30" viewBox="0 0 164 30" fill="none">
              <path d="M12 10L22 6H44V22H8V15L12 10Z" fill="#002ca0" />
              <rect x="15" y="10" width="9" height="5" rx="1" fill="#edad4f" />
              <rect x="8" y="19" width="36" height="3" fill="#f2652f" />
              <rect x="48" y="8" width="34" height="14" rx="2" fill="#1368f6" />
              <rect x="52" y="11" width="26" height="3" rx="1" fill="rgba(255,255,255,0.45)" />
              <rect x="86" y="8" width="34" height="14" rx="2" fill="#f2652f" />
              <rect x="90" y="11" width="26" height="3" rx="1" fill="rgba(255,255,255,0.45)" />
              <rect x="124" y="8" width="34" height="14" rx="2" fill="var(--color-ink)" />
              <line x1="44" y1="18" x2="48" y2="18" stroke="var(--color-muted)" strokeWidth="2" />
              <line x1="82" y1="18" x2="86" y2="18" stroke="var(--color-muted)" strokeWidth="2" />
              <line x1="120" y1="18" x2="124" y2="18" stroke="var(--color-muted)" strokeWidth="2" />
              {[15, 25, 37, 55, 75, 93, 113, 131, 151].map((cx) => (
                <circle key={cx} cx={cx} cy="25" r="3.2" fill="var(--color-ink)" />
              ))}
            </svg>
          </motion.div>
        </div>

        {/* Track 3 (Highway + Freight Semi-Truck moving left-to-right) */}
        <div style={{ position: 'relative', height: 38, borderBottom: '1.5px solid var(--color-line)' }}>
          <motion.div
            animate={{ left: ['-14%', '106%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: -3 }}
            style={{ position: 'absolute', bottom: 2, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
          >
            <svg width="106" height="32" viewBox="0 0 106 32" fill="none">
              <rect x="4" y="4" width="66" height="19" rx="2.5" fill="#002ca0" />
              <rect x="10" y="9" width="28" height="3" rx="1.5" fill="#1368f6" />
              <rect x="10" y="14" width="18" height="3" rx="1.5" fill="#f2652f" />
              <path d="M72 8H88L98 15V23H72V8Z" fill="#f2652f" />
              <path d="M77 11H86L93 16H77V11Z" fill="#ffffff" opacity="0.9" />
              <rect x="6" y="23" width="90" height="2.5" fill="var(--color-ink)" />
              {[16, 27, 60, 86].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy="26.5" r="4.2" fill="var(--color-ink)" />
                  <circle cx={cx} cy="26.5" r="1.6" fill="#ffffff" />
                </g>
              ))}
            </svg>
            <span
              style={{
                ...pillBaseStyle,
                background: 'var(--color-field-warm)',
                color: 'var(--brand-secondary)',
              }}
            >
              Truckload
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
