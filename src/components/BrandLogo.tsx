import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface BrandLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function BrandLogo({ showTagline = false, size = 'md' }: BrandLogoProps) {
  const { theme } = useTheme();
  const markSize = size === 'sm' ? 32 : 38;
  const textColor = theme === 'dark' ? '#ffffff' : '#002ca0';
  const primaryMarkColor = theme === 'dark' ? '#ffffff' : '#002ca0';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
      {/* Exact Logistics Studio Geometric Mark: L-shaped navy bracket + #f2652f square */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M4 4H36V36H22.5V17.5H4V4Z"
          fill={primaryMarkColor}
        />
        <rect x="4" y="21.5" width="14.5" height="14.5" fill="#f2652f" />
      </svg>

      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.02 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: size === 'sm' ? 16 : 18,
            color: textColor,
            letterSpacing: '-0.02em',
          }}
        >
          Logistics
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 300,
            fontSize: size === 'sm' ? 16 : 18,
            color: textColor,
            letterSpacing: '-0.01em',
          }}
        >
          Studio
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: 10,
              fontWeight: 500,
              color: '#f2652f',
              letterSpacing: '0.03em',
              marginTop: 4,
            }}
          >
            Innovate, Automate &amp; Predict
          </span>
        )}
      </span>
    </span>
  );
}
