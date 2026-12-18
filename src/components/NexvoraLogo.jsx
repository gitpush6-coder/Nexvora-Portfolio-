import React from 'react';

/**
 * Official NEXVORA TECH INDIA Logo Component.
 * Uses the supplied /Nexvora.jpeg image preserving its original 1:1 proportions.
 */
export default function NexvoraLogo({
  size = 44,
  theme = 'dark',
  showWordmark = true,
  className = '',
  style = {},
}) {
  const isLight = theme === 'light';

  return (
    <span
      className={`select-none ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: showWordmark ? '10px' : '0px',
        ...style,
      }}
    >
      <span
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: showWordmark ? '10px' : '16px',
          backgroundColor: '#000000',
          border: isLight
            ? '1px solid rgba(15, 23, 42, 0.14)'
            : '1px solid rgba(255, 255, 255, 0.12)',
          overflow: 'hidden',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: showWordmark
            ? '0 4px 14px rgba(41, 150, 255, 0.16)'
            : '0 8px 28px rgba(161, 44, 255, 0.22)',
        }}
      >
        <img
          src="/Nexvora.jpeg"
          alt="NEXVORA TECH INDIA"
          width={size}
          height={size}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            transform: showWordmark ? 'scale(1.48)' : 'scale(1.12)',
            transformOrigin: 'center center',
          }}
        />
      </span>

      {showWordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: `${Math.max(15, Math.round(size * 0.41))}px`,
              letterSpacing: '0.1em',
              color: isLight ? '#0F172A' : '#FFFFFF',
            }}
          >
            NEXVORA
          </span>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: `${Math.max(9, Math.round(size * 0.21))}px`,
              letterSpacing: '0.28em',
              marginTop: '3px',
              background: 'var(--brand-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            TECH INDIA
          </span>
        </span>
      )}
    </span>
  );
}
