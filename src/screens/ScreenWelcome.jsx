import React from 'react';
import AuthButton from '../components/AuthButton';

/**
 * Screen 1 - Welcome Screen.
 * Builds emotional connection with premium styling and animated elements.
 */
export default function ScreenWelcome({ onNext, onLoginMock }) {
  return (
    <div className="screen-wrapper justify-center flex-grow-1" style={{ gap: '20px' }}>
      {/* App Logo & Branding */}
      <div className="text-center" style={{ marginTop: '20px' }}>
        <div 
          className="d-flex align-center justify-center"
          style={{ 
            width: '56px', 
            height: '56px', 
            borderRadius: '16px', 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
            margin: '0 auto 16px',
            color: '#FFFFFF',
            fontSize: '24px',
            fontWeight: '800'
          }}
        >
          A
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: '800', letterSpacing: '-0.8px', color: 'var(--text-main)' }}>
          Apex
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500', marginTop: '4px' }}>
          Minimum Effort. Maximum Confidence.
        </p>
      </div>

      {/* Animated Hero Graphic (Orbits, Floating Cards, Blur glows) */}
      <div className="welcome-hero">
        <div className="hero-vector">
          {/* Pulsing glow backdrops */}
          <div className="circle-glow" />
          <div className="floating-card-2" />
          
          {/* Main floating glassmorphism card */}
          <div className="floating-card">
            <div className="d-flex justify-between align-center">
              <div className="card-chip" />
              <svg viewBox="0 0 24 24" width="20" height="20" fill="rgba(255,255,255,0.7)">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
              </svg>
            </div>
            <div className="card-lines">
              <div className="card-line-1" />
              <div className="card-line-2" style={{ marginTop: '4px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="text-center" style={{ padding: '0 8px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-0.4px', marginBottom: '8px' }}>
          Your financial life, simplified.
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          Join 500,000+ people managing, investing, and growing their assets securely in under 60 seconds.
        </p>
      </div>

      {/* CTAs */}
      <div className="spacer-y-4" style={{ width: '100%' }}>
        <AuthButton onClick={onNext}>
          Get Started
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.2s ease' }}>
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </AuthButton>
        
        <div className="text-center" style={{ marginTop: '16px', fontSize: '14px' }}>
          <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
          <button 
            type="button" 
            className="link-highlight" 
            onClick={onLoginMock}
            style={{ background: 'none', border: 'none', font: 'inherit', padding: 0 }}
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );
}
