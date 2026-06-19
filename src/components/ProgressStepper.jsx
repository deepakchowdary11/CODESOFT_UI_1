import React from 'react';

/**
 * Reusable ProgressStepper component.
 * Displays segmented progress bars at the top of the registration screens.
 */
export default function ProgressStepper({ steps = 5, currentStep = 1 }) {
  return (
    <div className="stepper-container" aria-label={`Step ${currentStep} of ${steps}`}>
      {Array.from({ length: steps }).map((_, index) => {
        const stepNum = index + 1;
        let statusClass = '';
        if (stepNum < currentStep) {
          statusClass = 'completed';
        } else if (stepNum === currentStep) {
          statusClass = 'active';
        }

        return (
          <div
            key={index}
            className={`step-segment ${statusClass}`}
            style={{
              transform: stepNum === currentStep ? 'scaleY(1.3)' : 'scaleY(1)',
            }}
          />
        );
      })}
    </div>
  );
}
