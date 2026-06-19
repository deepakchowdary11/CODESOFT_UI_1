import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';

/**
 * Reusable SuccessAnimation component.
 * Displays an animated checkmark circle and fires confetti.
 */
export default function SuccessAnimation() {
  useEffect(() => {
    // Fire confetti on mount
    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 1000 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 40 * (timeLeft / duration);
      // Confetti shooting from the sides
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 200);

    // Initial burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="success-checkmark-circle" aria-hidden="true">
      <svg className="checkmark-svg" viewBox="0 0 52 52">
        <path
          className="checkmark-path"
          d="M14.1 27.2l7.1 7.2 16.7-16.8"
        />
      </svg>
    </div>
  );
}
