import { Check } from 'lucide-react';

const steps = [
  { id: 1, name: 'Event Details' },
  { id: 2, name: 'Tickets' },
  { id: 3, name: 'Media' },
  { id: 4, name: 'Publish' },
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const isLast = index === steps.length - 1;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                    transition-smooth
                    ${isCompleted ? 'bg-primary-500 text-white' : ''}
                    ${isCurrent ? 'bg-primary-500 text-white ring-4 ring-primary-100' : ''}
                    ${!isCompleted && !isCurrent ? 'bg-slate-200 text-slate-500' : ''}
                  `}
                >
                  {isCompleted ? <Check size={20} /> : step.id}
                </div>
                <span
                  className={`
                    mt-2 text-xs font-medium hidden sm:block
                    ${isCurrent ? 'text-primary-600' : isCompleted ? 'text-slate-600' : 'text-slate-400'}
                  `}
                >
                  {step.name}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`
                    flex-1 h-1 mx-2 rounded transition-smooth
                    ${isCompleted ? 'bg-primary-500' : 'bg-slate-200'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
      {/* Progress bar */}
      <div className="mt-4 h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

