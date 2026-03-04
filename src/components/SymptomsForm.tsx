import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Symptoms, defaultSymptoms } from '@/lib/riskCalculation';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

interface SymptomsFormProps {
  onSubmit: (data: Symptoms) => void;
  onBack: () => void;
}

const SymptomsForm = ({ onSubmit, onBack }: SymptomsFormProps) => {
  const { lang } = useLanguage();
  const [data, setData] = useState<Symptoms>(defaultSymptoms);

  const toggle = (key: keyof Symptoms) => {
    setData(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const Checkbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`flex items-center gap-3 w-full py-3 px-4 rounded-xl text-left transition-all ${
        checked ? 'bg-accent border border-primary/30' : 'bg-muted/50 border border-transparent hover:border-border'
      }`}
    >
      {checked ? (
        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
      ) : (
        <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
      )}
      <span className={`text-sm ${checked ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>{label}</span>
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h2 className="font-display text-2xl font-bold text-foreground">{t('step.2', lang)}</h2>

      {/* Chest */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-semibold text-foreground mb-4">{t('symptoms.chest', lang)}</h3>
        <div className="grid gap-2">
          <Checkbox label={t('symptoms.chestPain', lang)} checked={data.chestPain} onChange={() => toggle('chestPain')} />
          <Checkbox label={t('symptoms.tightness', lang)} checked={data.tightness} onChange={() => toggle('tightness')} />
          <Checkbox label={t('symptoms.leftArm', lang)} checked={data.leftArm} onChange={() => toggle('leftArm')} />
          <Checkbox label={t('symptoms.rightArm', lang)} checked={data.rightArm} onChange={() => toggle('rightArm')} />
          <Checkbox label={t('symptoms.jaw', lang)} checked={data.jaw} onChange={() => toggle('jaw')} />
          <Checkbox label={t('symptoms.upperBack', lang)} checked={data.upperBack} onChange={() => toggle('upperBack')} />
          <Checkbox label={t('symptoms.shoulder', lang)} checked={data.shoulder} onChange={() => toggle('shoulder')} />
        </div>
      </div>

      {/* Breathing */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-semibold text-foreground mb-4">{t('symptoms.breathing', lang)}</h3>
        <div className="grid gap-2">
          <Checkbox label={t('symptoms.shortBreath', lang)} checked={data.shortBreath} onChange={() => toggle('shortBreath')} />
          <Checkbox label={t('symptoms.coldSweat', lang)} checked={data.coldSweat} onChange={() => toggle('coldSweat')} />
          <Checkbox label={t('symptoms.dizziness', lang)} checked={data.dizziness} onChange={() => toggle('dizziness')} />
          <Checkbox label={t('symptoms.fainting', lang)} checked={data.fainting} onChange={() => toggle('fainting')} />
        </div>
      </div>

      {/* Digestive */}
      <div className="glass-card rounded-2xl p-6">
        <h3 className="font-semibold text-foreground mb-4">{t('symptoms.digestive', lang)}</h3>
        <div className="grid gap-2">
          <Checkbox label={t('symptoms.nausea', lang)} checked={data.nausea} onChange={() => toggle('nausea')} />
          <Checkbox label={t('symptoms.indigestion', lang)} checked={data.indigestion} onChange={() => toggle('indigestion')} />
          <Checkbox label={t('symptoms.abdominal', lang)} checked={data.abdominal} onChange={() => toggle('abdominal')} />
          <Checkbox label={t('symptoms.fatigue', lang)} checked={data.fatigue} onChange={() => toggle('fatigue')} />
          <Checkbox label={t('symptoms.anxiety', lang)} checked={data.anxiety} onChange={() => toggle('anxiety')} />
        </div>
      </div>

      {/* Timing */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-foreground mb-2">{t('symptoms.timing', lang)}</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-foreground">{t('symptoms.sudden', lang)}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setData(prev => ({ ...prev, sudden: true }))}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                data.sudden ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {t('form.yes', lang)}
            </button>
            <button
              onClick={() => setData(prev => ({ ...prev, sudden: false }))}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                !data.sudden ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {t('form.no', lang)}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-foreground">{t('symptoms.restOrActivity', lang)}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setData(prev => ({ ...prev, restOrActivity: 'rest' }))}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                data.restOrActivity === 'rest' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {t('symptoms.rest', lang)}
            </button>
            <button
              onClick={() => setData(prev => ({ ...prev, restOrActivity: 'activity' }))}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                data.restOrActivity === 'activity' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}
            >
              {t('symptoms.activity', lang)}
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-foreground">{t('symptoms.duration', lang)}</span>
          <input
            type="number"
            value={data.duration}
            onChange={(e) => setData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
            className="w-20 bg-muted text-foreground rounded-md px-3 py-1 text-sm text-center border-0 focus:ring-2 focus:ring-ring"
            min={0}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="flex-1 bg-muted text-foreground py-3 rounded-xl font-semibold"
        >
          ← {t('form.back', lang)}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSubmit(data)}
          className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold shadow-lg"
        >
          {t('form.submit', lang)}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SymptomsForm;
