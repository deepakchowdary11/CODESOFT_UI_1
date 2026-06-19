import React, { useState, useEffect } from 'react';
import OTPInput from '../components/OTPInput';
import AuthButton from '../components/AuthButton';

/**
 * Screen 5 - Security Verification.
 * Collects OTP, simulates auto-detection SMS, resend timer, and biometric preferences.
 */
export default function ScreenSecurityVerification({ email = 'your email', onNext, onBack }) {
  const [otpValue, setOtpValue] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(59);
  const [enableBiometrics, setEnableBiometrics] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Auto OTP simulator banner state
  const [simulatedSMS, setSimulatedSMS] = useState(null);

  // Set up resend countdown
  useEffect(() => {
    let interval = null;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  // Simulate an incoming SMS/Email verification code banner after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setSimulatedSMS({
        code: '482931',
        message: 'Your Apex security code is 482931'
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleAutofillCode = () => {
    if (simulatedSMS) {
      setOtpValue(simulatedSMS.code.split(''));
      setSimulatedSMS(null); // Dismiss banner
      
      // Fake haptic pop simulation
      if (navigator.vibrate) {
        navigator.vibrate(20);
      }
    }
  };

  const handleResend = () => {
    setResendTimer(59);
    setOtpValue(['', '', '', '', '', '']);
    setSimulatedSMS(null);
    
    // Simulate new SMS after 2 seconds
    setTimeout(() => {
      setSimulatedSMS({
        code: '719304',
        message: 'Your new Apex security code is 719304'
      });
    }, 2000);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = otpValue.join('');
    if (code.length !== 6) return;

    setIsVerifying(true);
    // Simulate API authorization check
    setTimeout(() => {
      setIsVerifying(false);
      onNext({ biometricsEnabled: enableBiometrics });
    }, 1500);
  };

  const codeFilled = otpValue.join('').length === 6;

  return (
    <div className="screen-wrapper">
      {/* Simulated SMS Notification Banner */}
      {simulatedSMS && (
        <div 
          onClick={handleAutofillCode}
          style={{
            position: 'absolute',
            top: '16px',
            left: '12px',
            right: '12px',
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
            padding: '12px 16px',
            color: '#FFFFFF',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            cursor: 'pointer',
            animation: 'slide-down-banner 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '12px'
            }}>
              SMS
            </div>
            <div>
              <p style={{ fontSize: '11px', fontWeight: '700', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase' }}>Messages • Just Now</p>
              <p style={{ fontSize: '13px', fontWeight: '500' }}>Code: <strong style={{ color: 'var(--accent)' }}>{simulatedSMS.code}</strong>. Tap to autofill.</p>
            </div>
          </div>
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary)', background: '#FFFFFF', padding: '4px 8px', borderRadius: '8px' }}>
            Autofill
          </span>
        </div>
      )}

      {/* Top Action Bar */}
      <div className="top-action-bar">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Go back" disabled={isVerifying}>
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
      </div>

      <div className="screen-header">
        <h2 className="screen-title">Security verification</h2>
        <p className="screen-subtitle">We sent a 6-digit code to <strong style={{ color: 'var(--text-main)' }}>{email}</strong>.</p>
      </div>

      <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '20px' }}>
        {/* OTP Input Component */}
        <OTPInput
          length={6}
          value={otpValue}
          onChange={setOtpValue}
          disabled={isVerifying}
        />

        {/* Resend details */}
        <div className="text-center" style={{ fontSize: '13px', fontWeight: '500' }}>
          {resendTimer > 0 ? (
            <span style={{ color: 'var(--text-muted)' }}>
              Resend code in <strong style={{ color: 'var(--text-main)' }}>0:{resendTimer < 10 ? `0${resendTimer}` : resendTimer}</strong>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                fontWeight: '700',
                cursor: 'pointer',
                font: 'inherit'
              }}
            >
              Resend Code
            </button>
          )}
        </div>

        {/* Biometrics Toggle Card */}
        <div className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginTop: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
            <span style={{ color: 'var(--primary)' }}>
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 10a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                <path d="M5 8v-3a2 2 0 0 1 2 -2h3" />
                <path d="M14 3h3a2 2 0 0 1 2 2v3" />
                <path d="M5 16v3a2 2 0 0 0 2 2h3" />
                <path d="M14 21h3a2 2 0 0 0 2 -2v-3" />
              </svg>
            </span>
            <div>
              <h3 style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--text-main)' }}>Enable Biometrics</h3>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>Use Face ID for instant, secure access.</p>
            </div>
          </div>
          
          {/* Custom iOS Toggle Switch */}
          <button
            type="button"
            onClick={() => setEnableBiometrics(!enableBiometrics)}
            style={{
              width: '46px',
              height: '26px',
              borderRadius: '15px',
              backgroundColor: enableBiometrics ? 'var(--success)' : 'var(--border-color)',
              border: 'none',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.25s ease',
              padding: 0
            }}
            aria-checked={enableBiometrics}
            role="switch"
          >
            <div
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                position: 'absolute',
                top: '2px',
                left: enableBiometrics ? '22px' : '2px',
                transition: 'left 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}
            />
          </button>
        </div>

        {/* Security badges */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '11px', fontWeight: '600', marginTop: '12px' }}>
          <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--success)' }}>
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          Your credentials are fully encrypted (AES-256)
        </div>

        {/* Action Button */}
        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
          <AuthButton type="submit" disabled={!codeFilled} loading={isVerifying}>
            Verify & Create Account
          </AuthButton>
        </div>
      </form>
    </div>
  );
}
