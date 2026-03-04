import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { MedicalHistory, defaultMedicalHistory } from '@/lib/riskCalculation';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface MedicalHistoryFormProps {
  onSubmit: (data: MedicalHistory) => void;
}

const MedicalHistoryForm = ({ onSubmit }: MedicalHistoryFormProps) => {
  const { lang } = useLanguage();
  const [data, setData] = useState<MedicalHistory>(defaultMedicalHistory);

  const update = <K extends keyof MedicalHistory>(key: K, value: MedicalHistory[K]) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const Toggle = ({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) => (
    <div className="flex items-center justify-between py-3 border-b border-border/50">
      <span className="text-foreground text-sm">{label}</span>
      <div className="flex gap-2">
        <button
          onClick={() => onChange(true)}
          className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
            value ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {t('form.yes', lang)}
        </button>
        <button
          onClick={() => onChange(false)}
          className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
            !value ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {t('form.no', lang)}
        </button>
      </div>
    </div>
  );

  const Select = ({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) => (
    <div className="flex items-center justify-between py-3 border-b border-border/50">
      <span className="text-foreground text-sm">{label}</span>
      <div className="flex gap-1">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              value === opt.value ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <h2 className="font-display text-2xl font-bold text-foreground">{t('step.1', lang)}</h2>

      {/* Personal Details */}
      <div className="glass-card rounded-2xl p-6 space-y-1">
        <h3 className="font-semibold text-foreground mb-3">{lang === 'en' ? 'Personal Details' : 'தனிப்பட்ட விவரங்கள்'}</h3>
        <div className="flex items-center justify-between py-3 border-b border-border/50">
          <span className="text-foreground text-sm">{t('form.age', lang)}</span>
          <input
            type="number"
            value={data.age}
            onChange={(e) => update('age', parseInt(e.target.value) || 0)}
            className="w-20 bg-muted text-foreground rounded-md px-3 py-1 text-sm text-center border-0 focus:ring-2 focus:ring-ring"
            min={1}
            max={120}
          />
        </div>
        <Select
          label={t('form.gender', lang)}
          value={data.gender}
          options={[
            { value: 'female', label: t('form.gender.female', lang) },
            { value: 'male', label: t('form.gender.male', lang) },
            { value: 'other', label: t('form.gender.other', lang) },
          ]}
          onChange={(v) => update('gender', v as MedicalHistory['gender'])}
        />
      </div>

      {/* Medical Conditions */}
      <div className="glass-card rounded-2xl p-6 space-y-1">
        <h3 className="font-semibold text-foreground mb-3">{lang === 'en' ? 'Medical Conditions' : 'மருத்துவ நிலைகள்'}</h3>
        <Toggle label={t('form.diabetes', lang)} value={data.diabetes} onChange={(v) => update('diabetes', v)} />
        <Toggle label={t('form.highBP', lang)} value={data.highBP} onChange={(v) => update('highBP', v)} />
        <Toggle label={t('form.highCholesterol', lang)} value={data.highCholesterol} onChange={(v) => update('highCholesterol', v)} />
        <Toggle label={t('form.thyroid', lang)} value={data.thyroid} onChange={(v) => update('thyroid', v)} />
        {data.gender === 'female' && (
          <Toggle label={t('form.pcos', lang)} value={data.pcos} onChange={(v) => update('pcos', v)} />
        )}
      </div>

      {/* Lifestyle */}
      <div className="glass-card rounded-2xl p-6 space-y-1">
        <h3 className="font-semibold text-foreground mb-3">{lang === 'en' ? 'Lifestyle Factors' : 'வாழ்க்கை முறை காரணிகள்'}</h3>
        <Select
          label={t('form.smoking', lang)}
          value={data.smoking}
          options={[
            { value: 'never', label: t('form.smoking.never', lang) },
            { value: 'former', label: t('form.smoking.former', lang) },
            { value: 'current', label: t('form.smoking.current', lang) },
          ]}
          onChange={(v) => update('smoking', v as MedicalHistory['smoking'])}
        />
        <Select
          label={t('form.alcohol', lang)}
          value={data.alcohol}
          options={[
            { value: 'none', label: t('form.alcohol.none', lang) },
            { value: 'occasional', label: t('form.alcohol.occasional', lang) },
            { value: 'regular', label: t('form.alcohol.regular', lang) },
          ]}
          onChange={(v) => update('alcohol', v as MedicalHistory['alcohol'])}
        />
        <Select
          label={t('form.activity', lang)}
          value={data.activity}
          options={[
            { value: 'low', label: t('form.activity.low', lang) },
            { value: 'moderate', label: t('form.activity.moderate', lang) },
            { value: 'high', label: t('form.activity.high', lang) },
          ]}
          onChange={(v) => update('activity', v as MedicalHistory['activity'])}
        />
        <Select
          label={t('form.stress', lang)}
          value={data.stress}
          options={[
            { value: 'low', label: t('form.stress.low', lang) },
            { value: 'moderate', label: t('form.stress.moderate', lang) },
            { value: 'high', label: t('form.stress.high', lang) },
          ]}
          onChange={(v) => update('stress', v as MedicalHistory['stress'])}
        />
      </div>

      {/* Family History */}
      <div className="glass-card rounded-2xl p-6 space-y-1">
        <h3 className="font-semibold text-foreground mb-3">{lang === 'en' ? 'Family History' : 'குடும்ப வரலாறு'}</h3>
        <Toggle label={t('form.familyHistory', lang)} value={data.familyHistory} onChange={(v) => update('familyHistory', v)} />
        <Toggle label={t('form.earlyHeartAttack', lang)} value={data.earlyHeartAttack} onChange={(v) => update('earlyHeartAttack', v)} />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSubmit(data)}
        className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold text-lg shadow-lg"
      >
        {t('form.next', lang)} →
      </motion.button>
    </motion.div>
  );
};

export default MedicalHistoryForm;
