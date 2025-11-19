import React from 'react';
import { STEPS } from '../constants';

interface StepIndicatorProps {
  currentStep: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="flex items-center justify-center w-full mb-12">
      <div className="flex items-center gap-4">
        {STEPS.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;
          
          return (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center gap-3 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${isActive ? 'bg-indigo-500 text-white scale-110 shadow-glow' : 
                    isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}
                `}>
                  {isCompleted ? '✓' : step.id}
                </div>
                <div className="hidden sm:block">
                  <div className={`text-sm font-medium ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {step.title}
                  </div>
                  <div className="text-xs text-slate-500">{step.description}</div>
                </div>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`w-12 h-0.5 mx-4 ${isCompleted ? 'bg-emerald-500' : 'bg-slate-700'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};