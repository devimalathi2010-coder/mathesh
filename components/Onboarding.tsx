import React, { useState } from 'react';
import { UserProfile, Gender, ActivityLevel, Goal } from '../types';
import { Button } from './Button';
import { Input, Select } from './Input';
import { ACTIVITY_LEVEL_DESCRIPTIONS, GOAL_DESCRIPTIONS } from '../constants';
import { Activity, Dumbbell, Ruler, Scale, User as UserIcon } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    gender: Gender.Male,
    activityLevel: ActivityLevel.ModeratelyActive,
    goal: Goal.BuildMuscle,
    height: 175,
    weight: 75,
    age: 25,
    name: '',
  });

  const handleNext = () => setStep(p => p + 1);
  const handleBack = () => setStep(p => p - 1);
  
  const handleSubmit = () => {
    if (formData.name && formData.age && formData.height && formData.weight) {
      onComplete({
        ...formData as UserProfile,
        onboardingComplete: true
      });
    }
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-zinc-950 to-zinc-950">
      <div className="w-full max-w-md space-y-8">
        
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
          ))}
        </div>

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">
            {step === 1 && "Welcome to FitGenius"}
            {step === 2 && "Body Stats"}
            {step === 3 && "Your Lifestyle"}
            {step === 4 && "Your Goals"}
          </h1>
          <p className="text-zinc-400">
            {step === 1 && "Let's get to know you better to personalize your plan."}
            {step === 2 && "We need this to calculate your metrics."}
            {step === 3 && "How active are you currently?"}
            {step === 4 && "What do you want to achieve?"}
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-6">
          
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <Input 
                label="Your Name" 
                placeholder="John Doe" 
                value={formData.name} 
                onChange={e => updateField('name', e.target.value)}
                autoFocus
              />
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-zinc-400">Gender</label>
                    <div className="flex flex-col gap-2">
                      {Object.values(Gender).map((g) => (
                        <button
                          key={g}
                          onClick={() => updateField('gender', g)}
                          className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                            formData.gender === g 
                              ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                              : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    <Input 
                        label="Age" 
                        type="number" 
                        value={formData.age} 
                        onChange={e => updateField('age', Number(e.target.value))}
                    />
                 </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-800 rounded-xl">
                    <Ruler className="w-6 h-6 text-emerald-500" />
                  </div>
                  <Input 
                    label="Height (cm)" 
                    type="number" 
                    value={formData.height} 
                    onChange={e => updateField('height', Number(e.target.value))}
                    className="flex-1"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-zinc-800 rounded-xl">
                    <Scale className="w-6 h-6 text-emerald-500" />
                  </div>
                  <Input 
                    label="Weight (kg)" 
                    type="number" 
                    value={formData.weight} 
                    onChange={e => updateField('weight', Number(e.target.value))}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              {Object.values(ActivityLevel).map((level) => (
                <button
                  key={level}
                  onClick={() => updateField('activityLevel', level)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    formData.activityLevel === level
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-zinc-800 hover:bg-zinc-800/50'
                  }`}
                >
                  <div className={`font-semibold ${formData.activityLevel === level ? 'text-emerald-400' : 'text-zinc-200'}`}>
                    {level}
                  </div>
                  <div className="text-sm text-zinc-500 mt-1">
                    {ACTIVITY_LEVEL_DESCRIPTIONS[level]}
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="grid grid-cols-1 gap-3">
                {Object.values(Goal).map((goal) => (
                  <button
                    key={goal}
                    onClick={() => updateField('goal', goal)}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      formData.goal === goal
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-zinc-800 hover:bg-zinc-800/50'
                    }`}
                  >
                    <div className={`font-semibold ${formData.goal === goal ? 'text-emerald-400' : 'text-zinc-200'}`}>
                        {goal}
                    </div>
                    <div className="text-sm text-zinc-500 mt-1">
                        {GOAL_DESCRIPTIONS[goal]}
                    </div>
                  </button>
                ))}
              </div>
              
              <Input 
                label="Any injuries or limitations? (Optional)"
                placeholder="e.g., weak knees, lower back pain"
                value={formData.limitations || ''}
                onChange={e => updateField('limitations', e.target.value)}
              />
            </div>
          )}

          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <Button variant="secondary" onClick={handleBack} className="flex-1">
                Back
              </Button>
            )}
            <Button 
              onClick={step === 4 ? handleSubmit : handleNext} 
              className="flex-1"
              disabled={step === 1 && !formData.name}
            >
              {step === 4 ? "Start Journey" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
