import React, { useRef, useEffect } from 'react';

/**
 * Reusable OTPInput component.
 * Allows multi-digit entry (e.g., 6 digits), automatically shifting focus on type.
 */
export default function OTPInput({ length = 6, value = [], onChange, disabled = false }) {
  const inputsRef = useRef([]);

  // Initialize inputsRef array
  if (inputsRef.current.length !== length) {
    inputsRef.current = Array(length).fill(null).map((_, i) => inputsRef.current[i] || null);
  }

  // Handle single digit input change
  const handleChange = (e, index) => {
    const val = e.target.value;
    if (disabled) return;

    // We only want the last character typed
    const digit = val.substring(val.length - 1);
    
    // Validate if it is a number
    if (digit && !/^\d$/.test(digit)) return;

    const newValue = [...value];
    newValue[index] = digit;
    onChange(newValue);

    // Auto-focus next input if a number is typed
    if (digit && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  // Handle key presses (specifically backspace)
  const handleKeyDown = (e, index) => {
    if (disabled) return;

    if (e.key === 'Backspace') {
      if (!value[index] && index > 0) {
        // Input is empty, go to previous input and clear it
        const newValue = [...value];
        newValue[index - 1] = '';
        onChange(newValue);
        inputsRef.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newValue = [...value];
        newValue[index] = '';
        onChange(newValue);
      }
    }
  };

  // Handle paste events
  const handlePaste = (e) => {
    e.preventDefault();
    if (disabled) return;

    const pastedData = e.clipboardData.getData('text/plain').trim();
    if (!/^\d+$/.test(pastedData)) return; // Only numeric pastes allowed

    const digits = pastedData.split('').slice(0, length);
    const newValue = [...value];
    
    digits.forEach((digit, idx) => {
      newValue[idx] = digit;
    });

    onChange(newValue);

    // Focus the last filled input or the last input overall
    const focusIndex = Math.min(digits.length, length - 1);
    inputsRef.current[focusIndex]?.focus();
  };

  return (
    <div className="otp-container" onPaste={handlePaste}>
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={value[index] || ''}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          disabled={disabled}
          className="otp-digit"
          aria-label={`OTP Digit ${index + 1}`}
          autoComplete="one-time-code"
        />
      ))}
    </div>
  );
}
