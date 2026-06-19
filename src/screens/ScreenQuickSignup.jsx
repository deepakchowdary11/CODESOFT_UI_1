import React, { useState } from 'react';
import SocialLoginCard from '../components/SocialLoginCard';

/**
 * Screen 2 - Quick Signup Options.
 * Prioritizes one-tap social authentication with a live mock loading state.
 */
export default function ScreenQuickSignup({ onSelectEmail, onSocialSignupMock, onBack }) {
  const [loadingProvider, setLoadingProvider] = useState(null);

  const handleSocialClick = (provider) => {
    setLoadingProvider(provider);
    
    // Simulate smart social authentication and detail fetching
    setTimeout(() => {
      setLoadingProvider(null);
      // Pass prefilled data to simulate Google/Apple sign-in
      const mockPrefilledData = {
        fullName: provider === 'google' ? 'Deepak Chowdary' : 'Deepak Apple',
        email: provider === 'google' ? 'deepak.chowdary@gmail.com' : 'deepak.apple@icloud.com',
        isSocial: true
      };
      onSocialSignupMock(mockPrefilledData);
    }, 1500); // 1.5 seconds loading experience
  };

  if (loadingProvider) {
    return (
      <div className="screen-wrapper justify-center flex-grow-1" style={{ gap: '24px' }}>
        <div className="text-center">
          <div className="skeleton-item" style={{ width: '48px', height: '48px', borderRadius: '50%', margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '18px', fontWeight: '700' }}>Connecting to {loadingProvider === 'google' ? 'Google' : 'Apple'}...</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px' }}>Setting up your secure channel</p>
        </div>

        <div className="skeleton-loader spacer-y-6">
          <div className="skeleton-item" style={{ height: '56px', width: '100%', borderRadius: '16px' }} />
          <div className="skeleton-item" style={{ height: '48px', width: '100%', borderRadius: '16px' }} />
          <div className="skeleton-item" style={{ height: '48px', width: '100%', borderRadius: '16px' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="screen-wrapper">
      {/* Top Action Bar */}
      <div className="top-action-bar">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Go back">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
      </div>

      <div className="screen-header text-center" style={{ marginBottom: '32px' }}>
        <h2 className="screen-title">Join Apex</h2>
        <p className="screen-subtitle">Create an account in under 60 seconds.</p>
      </div>

      {/* Social login grid */}
      <div className="social-login-grid">
        <SocialLoginCard provider="google" onClick={() => handleSocialClick('google')} />
        <SocialLoginCard provider="apple" onClick={() => handleSocialClick('apple')} />
        
        <div style={{ display: 'flex', alignItems: 'center', margin: '8px 0', width: '100%' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
          <span style={{ padding: '0 12px', fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
        </div>

        <SocialLoginCard provider="email" onClick={onSelectEmail} />
      </div>

      {/* Trust Badge Indicators */}
      <div className="trust-badges-container" style={{ marginTop: 'auto' }}>
        <div className="trust-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--success)' }}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Bank-Grade Security
        </div>
        <div className="trust-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          GDPR Compliant
        </div>
      </div>
      
      <div className="text-center" style={{ marginTop: '20px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>
        "Join 500,000+ users already using the platform"
      </div>
    </div>
  );
}
