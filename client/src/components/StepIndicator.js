import React from 'react';
import { Check } from 'lucide-react';

function StepIndicator({ currentStep, totalSteps = 3 }) {
  const steps = [
    { number: 1, title: 'Input', description: 'Enter Details' },
    { number: 2, title: 'Preview', description: 'Review Resume' },
    { number: 3, title: 'Download', description: 'Get PDF & QR' }
  ];

  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <div className="flex flex-col items-center">
            <div
              className={`step-indicator ${
                step.number < currentStep
                  ? 'step-completed'
                  : step.number === currentStep
                  ? 'step-active'
                  : 'step-inactive'
              }`}
            >
              {step.number < currentStep ? (
                <Check className="h-5 w-5" />
              ) : (
                step.number
              )}
            </div>
            <div className="mt-2 text-center">
              <div className="text-sm font-medium text-gray-900">
                {step.title}
              </div>
              <div className="text-xs text-gray-500">
                {step.description}
              </div>
            </div>
          </div>
          
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-1 mx-4 rounded ${
                step.number < currentStep
                  ? 'bg-success-600'
                  : 'bg-gray-300'
              }`}
              style={{ minWidth: '60px' }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default StepIndicator;