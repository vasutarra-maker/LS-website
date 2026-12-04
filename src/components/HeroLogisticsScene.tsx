import React from 'react';
import { motion } from 'framer-motion';
import { asset } from '../utils/asset';

const pillBaseStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.06em',
  padding: '2px 9px',
  borderRadius: 99,
  border: '1px solid var(--color-line)',
};

const vehicleImgStyle: React.CSSProperties = {
  display: 'block',
  width: 'auto',
  objectFit: 'contain',
  userSelect: 'none',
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
      {/* Upper Curved Air-Freight Telemetry Arc + Cargo Plane GIF */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(14px, 4vh, 42px)',
          left: 0,
          right: 0,
          height: 118,
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          opacity: 0.92,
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
            left: ['-10%', '106%'],
            top: [50, 10, 46],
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
          <img
            src={asset('/images/air-freight.gif')}
            alt=""
            style={{ ...vehicleImgStyle, height: 36 }}
          />
        </motion.div>
      </div>

      {/* Lower Multi-Modal Logistics Horizon (Ocean Ship, Rail Train, Truckload GIFs) */}
      <div
        style={{
          position: 'absolute',
          left: 'clamp(44px, 5vw, 84px)',
          right: 'clamp(44px, 5vw, 84px)',
          bottom: 'clamp(36px, 6vh, 64px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)',
        }}
      >
        {/* Track 1 (Ocean + Container Ship GIF) */}
        <div style={{ position: 'relative', height: 48, borderBottom: '1px dashed rgba(19, 104, 246, 0.25)' }}>
          <motion.div
            animate={{ left: ['-16%', '106%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear', delay: -16 }}
            style={{ position: 'absolute', bottom: 2, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
          >
            <img
              src={asset('/images/ocean-ship.gif')}
              alt=""
              style={{ ...vehicleImgStyle, height: 44 }}
            />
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

        {/* Track 2 (Rail + Freight Train GIF moving right-to-left) */}
        <div style={{ position: 'relative', height: 38, borderBottom: '1.5px dashed var(--color-line)' }}>
          <motion.div
            animate={{ left: ['106%', '-22%'] }}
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
            <img
              src={asset('/images/rail-train.gif')}
              alt=""
              style={{ ...vehicleImgStyle, height: 32 }}
            />
          </motion.div>
        </div>

        {/* Track 3 (Highway + Freight Semi-Truck GIF moving left-to-right) */}
        <div style={{ position: 'relative', height: 42, borderBottom: '1.5px solid var(--color-line)' }}>
          <motion.div
            animate={{ left: ['-16%', '106%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear', delay: -3 }}
            style={{ position: 'absolute', bottom: 1, display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}
          >
            <img
              src={asset('/images/truckload.gif')}
              alt=""
              style={{ ...vehicleImgStyle, height: 38 }}
            />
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
