import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { MedicalHistory, Symptoms, calculateMedicalScore, calculateSymptomScore } from '@/lib/riskCalculation';
import { motion, AnimatePresence } from 'framer-motion';
import MedicalHistoryForm from './MedicalHistoryForm';
import SymptomsForm from './SymptomsForm';
import RiskResult from './RiskResult';
import { Heart, ClipboardList, Calculator, Hospital } from 'lucide-react';

interface AssessmentWizardProps {
  onGoHome: () => void;
}

const steps = [
  { key: 1, icon: ClipboardList },
  { key: 2, icon: Heart },
  { key: 3, icon: Calculator },
  { key: 4, icon: Hospital },
];

const AssessmentWizard = ({ onGoHome }: AssessmentWizardProps) => {
  const { lang } = useLanguage();
  const [step, setStep] = useState(1);
  const [medicalHistory, setMedicalHistory] = useState<MedicalHistory | null>(null);
  const [medicalScore, setMedicalScore] = useState(0);
  const [symptomScore, setSymptomScore] = useState(0);

  const handleMedicalSubmit = (data: MedicalHistory) => {
    setMedicalHistory(data);
    const score = calculateMedicalScore(data);
    setMedicalScore(score);
    setStep(2);
  };

  const handleSymptomSubmit = (data: Symptoms) => {
    const score = calculateSymptomScore(data);
    setSymptomScore(score);
    setStep(4);
  };

  const handleRestart = () => {
    setStep(1);
    setMedicalHistory(null);
    setMedicalScore(0);
    setSymptomScore(0);
  };

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const active = step >= s.key;
            const current = step === s.key || (step === 4 && s.key === 4);
            return (
              <div key={s.key} className="flex items-center flex-1">
                <motion.div
                  animate={{ scale: current ? 1.1 : 1 }}
                  className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                    active ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors ${
                    step > s.key ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Step Labels */}
        <div className="flex justify-between mb-8 text-xs text-muted-foreground">
          {steps.map(s => (
            <span key={s.key} className={`text-center ${step === s.key || (step === 4 && s.key === 4) ? 'text-primary font-medium' : ''}`}>
              {t(`step.${s.key}`, lang)}
            </span>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <MedicalHistoryForm key="step1" onSubmit={handleMedicalSubmit} />
          )}
          {step === 2 && (
            <SymptomsForm key="step2" onSubmit={handleSymptomSubmit} onBack={() => setStep(1)} />
          )}
          {step === 4 && (
            <RiskResult
              key="step4"
              medicalScore={medicalScore}
              symptomScore={symptomScore}
              onBack={() => setStep(2)}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssessmentWizard;
