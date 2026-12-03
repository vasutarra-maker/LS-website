import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'circle' | 'brand' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = 'outline',
  size = 'md',
  className = '',
  style,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripple, setRipple] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const dx = (relX - rect.width / 2) * 0.22;
    const dy = (relY - rect.height / 2) * 0.22;
    setOffset({ x: dx, y: dy });
    setRipple({
      x: (relX / rect.width) * 100,
      y: (relY / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    setRipple((r) => ({ ...r, active: false }));
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { padding: '10px 22px', fontSize: '14px', minHeight: '42px' },
    md: { padding: '13px 28px', fontSize: '15px', minHeight: '46px' },
    lg: { padding: '16px 36px', fontSize: '16px', minHeight: '52px' },
  };

  const isCircle = variant === 'circle';
  const isBrand = variant === 'brand' || variant === 'primary';
  const isSecondary = variant === 'secondary';

  const bgColor = isBrand
    ? 'var(--brand-secondary)'
    : isSecondary
      ? 'var(--brand-primary)'
      : 'transparent';

  const borderColor = isBrand
    ? 'var(--brand-secondary)'
    : isSecondary
      ? 'var(--brand-primary)'
      : 'var(--color-line)';

  const rippleColor = isBrand ? '#081c54' : 'var(--brand-secondary)';

  const innerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    borderRadius: isCircle ? '50%' : 'var(--radius-button)',
    border: `1.5px solid ${borderColor}`,
    backgroundColor: bgColor,
    color: isBrand || isSecondary ? '#ffffff' : 'var(--color-ink)',
    fontWeight: 500,
    overflow: 'hidden',
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, color 0.25s ease'
        : 'transform 0.08s linear, border-color 0.25s ease, color 0.25s ease',
    ...(isCircle
      ? {
          width: '106px',
          height: '106px',
          textAlign: 'center',
          lineHeight: 1.2,
          padding: '12px',
          fontSize: '14px',
          backgroundColor: 'var(--color-surface)',
          boxShadow: '0 10px 28px rgba(8, 28, 84, 0.14)',
        }
      : sizeStyles[size]),
    ...style,
  };

  const fillStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${ripple.x}%`,
    top: `${ripple.y}%`,
    width: ripple.active ? '260%' : '0%',
    paddingBottom: ripple.active ? '260%' : '0%',
    borderRadius: '50%',
    backgroundColor: rippleColor,
    transform: 'translate(-50%, -50%)',
    transition:
      'width 0.45s cubic-bezier(0.16, 1, 0.3, 1), padding-bottom 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
    pointerEvents: 'none',
    zIndex: 0,
  };

  const content = (
    <span
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ display: 'inline-block' }}
    >
      <span style={innerStyle}>
        <span style={fillStyle} />
        <span
          style={{
            position: 'relative',
            zIndex: 1,
            color: ripple.active ? '#ffffff' : undefined,
            transition: 'color 0.22s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          {children}
        </span>
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} aria-label={ariaLabel} style={{ display: 'inline-block' }}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} style={{ display: 'inline-block' }}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} style={{ padding: 0, display: 'inline-block' }}>
      {content}
    </button>
  );
}
