import React from 'react';

/**
 * Reusable ValidationMessage component.
 * Displays check or cross icons depending on current validity state.
 */
export default function ValidationMessage({ isValid, text }) {
  // Neutral: null/undefined (gray), Valid: true (emerald), Invalid: false (red)
  let statusColor = 'var(--text-muted)';
  let icon = (
    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );

  if (isValid === true) {
    statusColor = 'var(--success)';
    icon = (
      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scale(1.1)' }}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  } else if (isValid === false) {
    statusColor = 'var(--error)';
    icon = (
      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    );
  }

  return (
    <div
      className={`validation-item ${isValid === true ? 'valid' : isValid === false ? 'invalid' : ''}`}
      style={{ color: statusColor, display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s ease' }}
    >
      <span className="validation-icon" style={{ display: 'inline-flex', alignItems: 'center' }}>
        {icon}
      </span>
      <span>{text}</span>
    </div>
  );
}
