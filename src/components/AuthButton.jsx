import React from 'react';

/**
 * Reusable AuthButton component.
 * Supports primary/secondary styles, loading state, and optional icons.
 */
export default function AuthButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  loading = false,
  icon = null,
  id
}) {
  return (
    <button
      id={id}
      type={type}
      className={variant === 'primary' ? 'btn-primary' : 'btn-secondary'}
      onClick={onClick}
      disabled={disabled || loading}
      style={{ opacity: disabled || loading ? 0.6 : 1 }}
    >
      {loading ? (
        <span className="d-flex align-center justify-center">
          <svg
            className="animate-spin"
            style={{
              animation: 'spin 1s linear infinite',
              width: '20px',
              height: '20px',
              marginRight: '8px'
            }}
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              style={{ opacity: 0.25 }}
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              style={{ opacity: 0.75 }}
            />
          </svg>
          Loading...
        </span>
      ) : (
        <span className="d-flex align-center justify-center" style={{ gap: '8px' }}>
          {icon && <span className="d-flex align-center">{icon}</span>}
          {children}
        </span>
      )}
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}
