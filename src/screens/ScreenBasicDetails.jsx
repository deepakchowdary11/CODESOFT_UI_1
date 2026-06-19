import React, { useState, useEffect, useRef } from 'react';
import AuthButton from '../components/AuthButton';
import ValidationMessage from '../components/ValidationMessage';

/**
 * Screen 3 - Basic Details Form.
 * Includes live password validation, strength meter, show/hide toggle, and autofocus transitions.
 */
export default function ScreenBasicDetails({ initialData, onNext, onBack }) {
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || '',
    email: initialData?.email || '',
    password: initialData?.password || ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Refs for auto-focus transition
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Auto-focus first empty field on mount
  useEffect(() => {
    if (!formData.fullName) {
      nameRef.current?.focus();
    } else if (!formData.email) {
      emailRef.current?.focus();
    } else {
      passwordRef.current?.focus();
    }
  }, []);

  // Password validation rules
  const rules = {
    length: formData.password.length >= 8,
    hasNumber: /\d/.test(formData.password),
    hasSpecial: /[@$!%*?&#]/.test(formData.password)
  };

  const isPasswordValid = rules.length && rules.hasNumber && rules.hasSpecial;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isNameValid = formData.fullName.trim().length >= 2;

  // Calculate password strength score (0 to 4)
  const getStrengthScore = () => {
    let score = 0;
    if (!formData.password) return score;
    if (formData.password.length >= 6) score += 1;
    if (rules.length) score += 1;
    if (rules.hasNumber) score += 1;
    if (rules.hasSpecial) score += 1;
    return score;
  };

  const strengthScore = getStrengthScore();

  const getStrengthColorAndLabel = () => {
    switch (strengthScore) {
      case 0: return { color: 'transparent', label: '' };
      case 1: return { color: 'var(--error)', label: 'Weak' };
      case 2: return { color: '#F59E0B', label: 'Fair' };
      case 3: return { color: '#3B82F6', label: 'Good' };
      case 4: return { color: 'var(--success)', label: 'Strong' };
      default: return { color: 'var(--success)', label: 'Strong' };
    }
  };

  const strengthDetails = getStrengthColorAndLabel();

  // Handle value inputs and trigger live validations
  const handleInputChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    // Save progress automatically to parent/localStorage through state updates
    // (We will handle parent save on change or in useEffect)
    
    // Live validation messages
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    validateField(field, formData[field]);
  };

  const validateField = (field, value) => {
    let err = { ...errors };

    if (field === 'email') {
      if (!value) {
        err.email = 'Email address is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        err.email = "That email doesn't look correct.";
      } else {
        delete err.email;
      }
    }

    if (field === 'fullName') {
      if (!value.trim()) {
        err.fullName = 'Full Name is required.';
      } else if (value.trim().length < 2) {
        err.fullName = 'Please enter your full name.';
      } else {
        delete err.fullName;
      }
    }

    setErrors(err);
  };

  // Keyboard navigation: Autofocus next field on pressing Enter
  const handleKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      nextRef?.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Final check before moving forward
    const finalErrors = {};
    if (!formData.fullName.trim()) finalErrors.fullName = 'Full Name is required.';
    if (!formData.email) finalErrors.email = 'Email address is required.';
    else if (!isEmailValid) finalErrors.email = "That email doesn't look correct.";
    if (!formData.password) finalErrors.password = 'Password is required.';

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      setTouched({ fullName: true, email: true, password: true });
      return;
    }

    if (isNameValid && isEmailValid && isPasswordValid) {
      onNext(formData);
    }
  };

  const isFormValid = isNameValid && isEmailValid && isPasswordValid;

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

      <div className="screen-header">
        <h2 className="screen-title">Create account</h2>
        <p className="screen-subtitle">Let's set up your profile credentials.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '16px' }}>
        {/* Full Name Input */}
        <div className="input-container">
          <label className="input-label" htmlFor="fullName">Full Name</label>
          <div className="input-wrapper">
            <input
              id="fullName"
              ref={nameRef}
              type="text"
              className="input-field"
              placeholder="e.g. Deepak Chowdary"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              onKeyDown={(e) => handleKeyDown(e, emailRef)}
              autoComplete="name"
              required
            />
          </div>
          {touched.fullName && errors.fullName && (
            <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px', fontWeight: '600' }}>
              {errors.fullName}
            </div>
          )}
        </div>

        {/* Email Input */}
        <div className="input-container">
          <label className="input-label" htmlFor="email">Email Address</label>
          <div className="input-wrapper">
            <input
              id="email"
              ref={emailRef}
              type="email"
              className="input-field"
              placeholder="e.g. deepak@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              onKeyDown={(e) => handleKeyDown(e, passwordRef)}
              autoComplete="email"
              required
            />
          </div>
          {touched.email && errors.email && (
            <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px', fontWeight: '600' }}>
              {errors.email}
            </div>
          )}
        </div>

        {/* Password Input */}
        <div className="input-container" style={{ marginBottom: '8px' }}>
          <label className="input-label" htmlFor="password">Password</label>
          <div className="input-wrapper">
            <input
              id="password"
              ref={passwordRef}
              type={showPassword ? 'text' : 'password'}
              className="input-field"
              placeholder="Min. 8 characters"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              onBlur={() => handleBlur('password')}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="input-icon-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Password Strength Meter & Label */}
          {formData.password && (
            <div style={{ marginTop: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                <span>Password Strength</span>
                <span style={{ color: strengthDetails.color }}>{strengthDetails.label}</span>
              </div>
              <div className="strength-meter">
                <div
                  className="strength-bar"
                  style={{
                    width: `${(strengthScore / 4) * 100}%`,
                    backgroundColor: strengthDetails.color
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Validation rules status checklist */}
        <div className="validation-list" style={{ marginBottom: '16px' }}>
          <ValidationMessage
            isValid={formData.password ? rules.length : null}
            text="At least 8 characters long"
          />
          <ValidationMessage
            isValid={formData.password ? rules.hasNumber : null}
            text="Contains at least one number"
          />
          <ValidationMessage
            isValid={formData.password ? rules.hasSpecial : null}
            text="Contains a special character (@$!%*?&#)"
          />
        </div>

        {/* Submit button */}
        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
          <AuthButton type="submit" disabled={!isFormValid}>
            Continue
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </AuthButton>
        </div>
      </form>
    </div>
  );
}
