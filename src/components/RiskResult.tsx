import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { getRiskLevel } from '@/lib/riskCalculation';
import { sampleHospitals } from '@/lib/hospitals';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, AlertTriangle, ShieldCheck, Phone, MapPin, Video, Star, Download, MessageSquare, Activity } from 'lucide-react';
import { useState } from 'react';

interface RiskResultProps {
  medicalScore: number;
  symptomScore: number;
  onBack: () => void;
  onRestart: () => void;
}

const RiskResult = ({ medicalScore, symptomScore, onBack, onRestart }: RiskResultProps) => {
  const { lang } = useLanguage();
  const totalScore = medicalScore + symptomScore;
  const riskLevel = getRiskLevel(totalScore);
  const [smsSent, setSmsSent] = useState(false);

  const riskConfig = {
    low: { color: 'risk-low', icon: ShieldCheck, gradient: 'from-green-400 to-emerald-500' },
    moderate: { color: 'risk-moderate', icon: Activity, gradient: 'from-yellow-400 to-amber-500' },
    high: { color: 'risk-high', icon: AlertTriangle, gradient: 'from-orange-400 to-red-400' },
    critical: { color: 'risk-critical', icon: AlertTriangle, gradient: 'from-red-500 to-red-700' },
  };

  const config = riskConfig[riskLevel];
  const Icon = config.icon;
  const showHospitals = totalScore > 50;

  const handleDownload = () => {
    const report = `
FemHeart - Heart Risk Assessment Report
========================================
Date: ${new Date().toLocaleDateString()}

Medical History Score: ${medicalScore}%
Symptom Score: ${symptomScore}%
Total Risk: ${totalScore}%
Risk Level: ${t(`result.${riskLevel}`, lang)}

Recommendation: ${t(`result.${riskLevel}.desc`, lang)}

${showHospitals ? 'URGENT: Please visit the nearest hospital immediately.' : ''}
========================================
Disclaimer: This is a screening tool, not a medical diagnosis.
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'femheart-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSMS = () => {
    setSmsSent(true);
    setTimeout(() => setSmsSent(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      <h2 className="font-display text-2xl font-bold text-foreground">{t('result.title', lang)}</h2>

      {/* Risk Score */}
      <div className={`${config.color} rounded-2xl p-8 border text-center`}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          <Icon className="h-16 w-16 mx-auto mb-4" />
        </motion.div>
        <div className="text-5xl font-display font-bold mb-2">{totalScore}%</div>
        <div className="text-xl font-semibold mb-3">{t(`result.${riskLevel}`, lang)}</div>
        <p className="text-sm opacity-80 max-w-md mx-auto">{t(`result.${riskLevel}.desc`, lang)}</p>
      </div>

      {/* Score Breakdown */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t('result.medical.score', lang)}</span>
          <span className="font-semibold text-foreground">{medicalScore}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(medicalScore / 50) * 100}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className={`h-3 rounded-full bg-gradient-to-r ${config.gradient}`}
          />
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{t('result.symptom.score', lang)}</span>
          <span className="font-semibold text-foreground">{symptomScore}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(symptomScore / 50) * 100}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-3 rounded-full bg-gradient-to-r ${config.gradient}`}
          />
        </div>
      </div>

      {/* Emergency Actions */}
      {riskLevel === 'critical' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 text-center"
        >
          <AlertTriangle className="h-8 w-8 text-destructive mx-auto mb-3 animate-pulse-gentle" />
          <p className="text-destructive font-bold text-lg mb-4">
            {lang === 'en' ? '🚨 Call Emergency Services Immediately!' : '🚨 உடனடியாக அவசர சேவைகளை அழைக்கவும்!'}
          </p>
          <a
            href="tel:108"
            className="inline-flex items-center gap-2 bg-destructive text-destructive-foreground px-6 py-3 rounded-xl font-semibold"
          >
            <Phone className="h-5 w-5" /> Call 108
          </a>
        </motion.div>
      )}

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSMS}
          className="flex-1 bg-accent text-accent-foreground py-3 rounded-xl font-medium flex items-center justify-center gap-2"
        >
          <MessageSquare className="h-4 w-4" />
          {smsSent ? (lang === 'en' ? '✓ SMS Sent!' : '✓ SMS அனுப்பப்பட்டது!') : t('emergency.sms', lang)}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          className="flex-1 bg-secondary text-secondary-foreground py-3 rounded-xl font-medium flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          {t('emergency.download', lang)}
        </motion.button>
      </div>

      {/* Hospitals */}
      {showHospitals && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            {t('hospital.title', lang)}
          </h3>
          {sampleHospitals.map((hospital, i) => (
            <motion.div
              key={hospital.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-foreground">{hospital.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{hospital.address}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 text-warning fill-warning" />
                    <span className="text-xs text-muted-foreground">{hospital.rating}</span>
                    <span className="text-xs text-muted-foreground ml-2">• {hospital.distance}</span>
                  </div>
                </div>
                {hospital.emergency && (
                  <span className="bg-destructive/10 text-destructive text-xs px-2 py-1 rounded-full font-medium">
                    {t('hospital.emergency', lang)}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {hospital.departments.map(dept => (
                  <span key={dept} className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full">
                    {dept}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <a
                  href={`tel:${hospital.phone}`}
                  className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1"
                >
                  <Phone className="h-3 w-3" /> {t('hospital.call', lang)}
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${hospital.lat},${hospital.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-secondary text-secondary-foreground py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1"
                >
                  <MapPin className="h-3 w-3" /> {t('hospital.directions', lang)}
                </a>
                {hospital.onlineConsultation && (
                  <button className="flex-1 bg-accent text-accent-foreground py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1">
                    <Video className="h-3 w-3" /> {t('hospital.online', lang)}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* General advice for low risk */}
      {!showHospitals && (
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-semibold text-foreground mb-3">
            {lang === 'en' ? 'Health Advice' : 'ஆரோக்கிய ஆலோசனை'}
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• {lang === 'en' ? 'Maintain a balanced diet rich in fruits and vegetables' : 'பழங்கள் மற்றும் காய்கறிகள் நிறைந்த சமச்சீர் உணவை பராமரிக்கவும்'}</li>
            <li>• {lang === 'en' ? 'Exercise for at least 30 minutes daily' : 'தினமும் குறைந்தது 30 நிமிடங்கள் உடற்பயிற்சி செய்யுங்கள்'}</li>
            <li>• {lang === 'en' ? 'Monitor blood pressure and cholesterol regularly' : 'இரத்த அழுத்தம் மற்றும் கொழுப்பை தொடர்ந்து கண்காணிக்கவும்'}</li>
            <li>• {lang === 'en' ? 'Manage stress through meditation or yoga' : 'தியானம் அல்லது யோகா மூலம் மன அழுத்தத்தை நிர்வகிக்கவும்'}</li>
            <li>• {lang === 'en' ? 'Schedule regular cardiac check-ups' : 'வழக்கமான இதய பரிசோதனைகளை திட்டமிடுங்கள்'}</li>
          </ul>
        </div>
      )}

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
          onClick={onRestart}
          className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold"
        >
          {lang === 'en' ? 'New Assessment' : 'புதிய மதிப்பீடு'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default RiskResult;
