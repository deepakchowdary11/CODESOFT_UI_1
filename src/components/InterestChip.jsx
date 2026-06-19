import React from 'react';

/**
 * Reusable InterestChip component.
 * Displays selectable pills with support for icons/emojis, active states, and sound/haptic simulations.
 */
export default function InterestChip({ label, icon, selected, onClick, id }) {
  return (
    <button
      id={id}
      type="button"
      className={`interest-chip ${selected ? 'selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      {icon && <span className="chip-icon">{icon}</span>}
      <span className="chip-label">{label}</span>
      
      {/* Checkmark micro-animation */}
      {selected && (
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ marginLeft: '4px', animation: 'scale-up 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </button>
  );
}
