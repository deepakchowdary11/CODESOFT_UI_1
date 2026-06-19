import React from 'react';
import SuccessAnimation from '../components/SuccessAnimation';
import AuthButton from '../components/AuthButton';

/**
 * Screen 6 - Success Screen.
 * Renders the success checklist animation, personalized content, and the final CTA.
 */
export default function ScreenSuccess({ name = 'Deepak', selectedGoals = [], onReset }) {
  const firstName = name.split(' ')[0] || 'Deepak';

  return (
    <div className="screen-wrapper justify-center flex-grow-1" style={{ gap: '24px', paddingBottom: '20px' }}>
      
      {/* Animated Success Checkmark Check */}
      <div style={{ marginTop: '40px' }}>
        <SuccessAnimation />
      </div>

      <div className="text-center" style={{ padding: '0 12px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', letterSpacing: '-0.6px', color: 'var(--text-main)' }}>
          Welcome, {firstName}!
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginTop: '8px', lineHeight: '1.5' }}>
          Your Apex account is ready.
        </p>
      </div>

      {/* Tailored experience message */}
      <div 
        className="glass-card" 
        style={{ 
          textAlign: 'left', 
          padding: '16px', 
          borderLeft: '4px solid var(--primary)', 
          borderRadius: '16px',
          margin: '0 8px'
        }}
      >
        <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>AI Personalization Complete</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.45' }}>
          {selectedGoals.length > 0 ? (
            <>We've customized your experience to help you achieve your goals: <strong>{selectedGoals.join(', ')}</strong>.</>
          ) : (
            <>We've customized your feeds and asset panels for immediate productivity.</>
          )}
        </p>
      </div>

      <div style={{ marginTop: 'auto', width: '100%' }}>
        <AuthButton onClick={onReset}>
          Start Exploring
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 11 12 14 22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </AuthButton>
      </div>
    </div>
  );
}
