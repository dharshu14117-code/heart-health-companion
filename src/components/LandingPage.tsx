import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { motion } from 'framer-motion';
import {
  Heart, Activity, ShieldCheck, Users, ClipboardList, Stethoscope,
  Hospital, Zap, Download, MessageSquare, BarChart3, MapPin,
  Globe, AlertTriangle, ArrowRight, Phone, Sparkles
} from 'lucide-react';

interface LandingPageProps {
  onStartAssessment: () => void;
}

const stats = [
  { key: '1', icon: Heart },
  { key: '2', icon: ShieldCheck },
  { key: '3', icon: Users },
  { key: '4', icon: Activity },
];

const howSteps = [
  { key: '1', icon: ClipboardList, color: 'bg-primary/10 text-primary' },
  { key: '2', icon: Stethoscope, color: 'bg-accent text-accent-foreground' },
  { key: '3', icon: BarChart3, color: 'bg-primary/10 text-primary' },
  { key: '4', icon: Hospital, color: 'bg-accent text-accent-foreground' },
];

const chooseUs = [
  { key: '1', icon: Heart },
  { key: '2', icon: ShieldCheck },
  { key: '3', icon: AlertTriangle },
  { key: '4', icon: Globe },
];

const features = [
  { key: '1', icon: Sparkles },
  { key: '2', icon: Phone },
  { key: '3', icon: Download },
  { key: '4', icon: MessageSquare },
  { key: '5', icon: BarChart3 },
  { key: '6', icon: MapPin },
];

const impactStats = [
  { key: '1', icon: Activity },
  { key: '2', icon: AlertTriangle },
  { key: '3', icon: Heart },
  { key: '4', icon: Hospital },
];

const LandingPage = ({ onStartAssessment }: LandingPageProps) => {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-accent/50" />
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-primary/10 text-accent-foreground px-4 py-2 rounded-full mb-6"
            >
              <Heart className="h-4 w-4 text-primary fill-primary animate-pulse-gentle" />
              <span className="text-sm font-medium">{t('app.tagline', lang)}</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              {t('landing.hero.title', lang)}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('landing.hero.subtitle', lang)}
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAssessment}
              className="bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              {t('landing.hero.cta', lang)}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  {t(`landing.stat.${stat.key}.value`, lang)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t(`landing.stat.${stat.key}.label`, lang)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4"
          >
            {t('landing.how.title', lang)}
          </motion.h2>
          <p className="text-center text-muted-foreground mb-14 max-w-xl mx-auto">
            {lang === 'en' ? 'Four simple steps to understand your heart health' : 'உங்கள் இதய ஆரோக்கியத்தை புரிந்துகொள்ள நான்கு எளிய படிகள்'}
          </p>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {howSteps.map((step, i) => (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <step.icon className="h-7 w-7" />
                </div>
                {i < howSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%]">
                    <ArrowRight className="h-5 w-5 text-muted-foreground/40" />
                  </div>
                )}
                <div className="text-xs font-bold text-primary mb-2">
                  {lang === 'en' ? `STEP ${step.key}` : `படி ${step.key}`}
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {t(`landing.how.${step.key}.title`, lang)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`landing.how.${step.key}.desc`, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why FemHeart */}
      <section className="py-20 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12"
          >
            {t('landing.why.title', lang)}
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center mb-4">
                  <Heart className="h-5 w-5 text-accent-foreground" />
                </div>
                <p className="text-foreground leading-relaxed">
                  {t(`landing.why.${i}`, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.choose.title', lang)}
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {chooseUs.map((item, i) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {t(`landing.choose.${item.key}.title`, lang)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`landing.choose.${item.key}.desc`, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.features.title', lang)}
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feat, i) => (
              <motion.div
                key={feat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <feat.icon className="h-6 w-6 text-accent-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {t(`landing.feature.${feat.key}.title`, lang)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`landing.feature.${feat.key}.desc`, lang)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.impact.title', lang)}
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.12, type: 'spring' }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">
                  {t(`landing.impact.${stat.key}.value`, lang)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {t(`landing.impact.${stat.key}.label`, lang)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/40 to-primary/10" />
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-1/4 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <Heart className="h-12 w-12 text-primary mx-auto mb-6 animate-pulse" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('landing.cta.title', lang)}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {t('landing.cta.subtitle', lang)}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAssessment}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow inline-flex items-center gap-3"
            >
              {t('landing.cta.button', lang)}
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <p className="text-muted-foreground leading-relaxed text-lg">
            {t('app.description', lang)}
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
