import React, { useState, useEffect } from 'react';
import OfflineBanner from './components/OfflineBanner';
import ProgressStepper from './components/ProgressStepper';

// Screens
import ScreenWelcome from './screens/ScreenWelcome';
import ScreenQuickSignup from './screens/ScreenQuickSignup';
import ScreenBasicDetails from './screens/ScreenBasicDetails';
import ScreenPersonalization from './screens/ScreenPersonalization';
import ScreenSecurityVerification from './screens/ScreenSecurityVerification';
import ScreenSuccess from './screens/ScreenSuccess';

const LOCAL_STORAGE_KEY = 'apex_signup_progress';

export default function App() {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState('dark'); // Default to sleek dark mode
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    interests: [],
    goals: [],
    location: '',
    biometricsEnabled: false,
    isSocial: false
  });
  
  // Simulated device clock state
  const [time, setTime] = useState('');
  // Resume notification state
  const [showResumeToast, setShowResumeToast] = useState(false);
  // Face ID mock scanning overlay state
  const [showBiometricScan, setShowBiometricScan] = useState(false);

  // Update simulated status bar clock to reflect actual local time
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      let hours = date.getHours();
      let minutes = date.getMinutes();
      // Format to HH:MM
      const formattedTime = `${hours < 10 ? '0' + hours : hours}:${minutes < 10 ? '0' + minutes : minutes}`;
      setTime(formattedTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 30); // update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  // Sync theme class to document body
  useEffect(() => {
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
  }, [theme]);

  // Load progress on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.step > 1 && parsed.step < 6) {
          setStep(parsed.step);
          setFormData(parsed.formData);
          setShowResumeToast(true);
          // Dismiss resume notice after 4 seconds
          setTimeout(() => setShowResumeToast(false), 4500);
        }
      } catch (e) {
        console.error('Error loading saved signup progress', e);
      }
    }
  }, []);

  // Save progress automatically when state changes (conversion optimization)
  const saveProgress = (nextStep, nextData) => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ step: nextStep, formData: nextData })
    );
  };

  const handleNextStep = (newData = {}) => {
    const nextData = { ...formData, ...newData };
    setFormData(nextData);
    
    const nextStep = step + 1;
    
    // If transitioning from Security Verification (5) to Success (6) and biometrics is enabled, trigger Face ID Scan
    if (step === 5) {
      if (nextData.biometricsEnabled) {
        setShowBiometricScan(true);
        setTimeout(() => {
          setShowBiometricScan(false);
          setStep(nextStep);
          // Clear progress since account is fully created
          localStorage.removeItem(LOCAL_STORAGE_KEY);
        }, 2200); // scan animation duration
      } else {
        setStep(nextStep);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    } else {
      setStep(nextStep);
      saveProgress(nextStep, nextData);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      const prevStep = step - 1;
      setStep(prevStep);
      saveProgress(prevStep, formData);
    }
  };

  // Mock social sign-in (Google/Apple) pre-populates details and skips basic details form
  const handleSocialSignupMock = (socialPrefill) => {
    const nextData = {
      ...formData,
      fullName: socialPrefill.fullName,
      email: socialPrefill.email,
      isSocial: true
    };
    setFormData(nextData);
    
    // Social sign-up skips email/password screen (friction reduction) and jumps to personalization
    const nextStep = 4;
    setStep(nextStep);
    saveProgress(nextStep, nextData);
  };

  const handleResetProgress = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setFormData({
      fullName: '',
      email: '',
      password: '',
      interests: [],
      goals: [],
      location: '',
      biometricsEnabled: false,
      isSocial: false
    });
    setStep(1);
    setShowResumeToast(false);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Stepper indicator shows on screens 2, 3, 4, 5
  // mapping step 2 => segment 1, step 3 => segment 2, step 4 => segment 3, step 5 => segment 4
  const showStepper = step >= 2 && step <= 5;
  const stepperCurrentStep = step - 1;

  return (
    <div className="showcase-container">
      {/* Background Floating Glass spheres */}
      <div className="bg-gradient-spheres">
        <div className="sphere sphere-1" />
        <div className="sphere sphere-2" />
        <div className="sphere sphere-3" />
      </div>

      {/* Main container card */}
      <div className="device-frame">

        {/* Saved Session Auto-Resume Banner */}
        {showResumeToast && (
          <div 
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              right: '16px',
              background: 'rgba(79, 70, 229, 0.9)',
              color: '#FFFFFF',
              borderRadius: '12px',
              padding: '10px 14px',
              fontSize: '12px',
              fontWeight: '600',
              zIndex: 900,
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              animation: 'slide-in 0.3s ease forwards'
            }}
          >
            <span>Resumed your registration.</span>
            <button
              type="button"
              onClick={handleResetProgress}
              style={{
                background: '#FFFFFF',
                color: 'var(--primary)',
                border: 'none',
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '10px',
                fontWeight: '800',
                cursor: 'pointer'
              }}
            >
              Start Over
            </button>
          </div>
        )}

        {/* Biometrics mock Scanning overlay */}
        {showBiometricScan && (
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(15, 23, 42, 0.95)',
              zIndex: 2000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF'
            }}
          >
            <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Outer scanning border */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  border: '3px solid var(--primary)',
                  borderRadius: '50%',
                  animation: 'pulse-glow 1.5s infinite alternate ease-in-out'
                }}
              />
              {/* Face ID icon */}
              <svg viewBox="0 0 24 24" width="70" height="70" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ margin: 'auto' }}>
                <path d="M9 10a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
                <path d="M5 8v-3a2 2 0 0 1 2 -2h3" />
                <path d="M14 3h3a2 2 0 0 1 2 2v3" />
                <path d="M5 16v3a2 2 0 0 0 2 2h3" />
                <path d="M14 21h3a2 2 0 0 0 2 -2v-3" />
              </svg>
              {/* Scanning red laser line */}
              <div 
                style={{
                  position: 'absolute',
                  left: '10px',
                  right: '10px',
                  height: '3px',
                  backgroundColor: 'var(--accent)',
                  boxShadow: '0 0 8px var(--accent)',
                  animation: 'laser-scan 2s infinite ease-in-out'
                }}
              />
            </div>
            <h3 style={{ marginTop: '24px', fontSize: '18px', fontWeight: '800', letterSpacing: '-0.3px' }}>Scanning Face ID</h3>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '6px' }}>Biometric key authorization</p>
            
            <style>{`
              @keyframes laser-scan {
                0% { top: 15px; }
                50% { top: 105px; }
                100% { top: 15px; }
              }
            `}</style>
          </div>
        )}

        {/* Outer content boundaries */}
        <div className="device-content">
          {/* Connection offline banner */}
          <OfflineBanner />

          {/* Steppers & Theme toggle layout */}
          {showStepper && (
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <ProgressStepper steps={4} currentStep={stepperCurrentStep} />
            </div>
          )}

          {/* Floated Theme Toggle for design testing */}
          {step < 6 && (
            <div style={{ position: 'absolute', right: '16px', top: showStepper ? '36px' : '16px', zIndex: 100 }}>
              <button 
                type="button" 
                className="theme-toggle-btn" 
                onClick={toggleTheme} 
                aria-label="Toggle Light/Dark Theme"
                title="Toggle Theme"
              >
                {theme === 'dark' ? (
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#f59e0b' }}>
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.22" x2="5.64" y2="17.78" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#4F46E5' }}>
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            </div>
          )}

          {/* Active Screen Selection */}
          {step === 1 && (
            <ScreenWelcome 
              onNext={handleNextStep}
              onLoginMock={() => alert('Mock Login action triggered! In a production app, this would route to standard log-in.')}
            />
          )}

          {step === 2 && (
            <ScreenQuickSignup
              onSelectEmail={handleNextStep}
              onSocialSignupMock={handleSocialSignupMock}
              onBack={handlePrevStep}
            />
          )}

          {step === 3 && (
            <ScreenBasicDetails
              initialData={formData}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}

          {step === 4 && (
            <ScreenPersonalization
              initialData={formData}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}

          {step === 5 && (
            <ScreenSecurityVerification
              email={formData.email || 'your email'}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}

          {step === 6 && (
            <ScreenSuccess
              name={formData.fullName}
              selectedGoals={formData.goals}
              onReset={handleResetProgress}
            />
          )}
        </div>
      </div>
    </div>
  );
}
