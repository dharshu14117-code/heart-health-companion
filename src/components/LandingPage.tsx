import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  Heart, Activity, ShieldCheck, Users, ClipboardList, Stethoscope,
  Hospital, Zap, Download, MessageSquare, BarChart3, MapPin,
  Globe, AlertTriangle, ArrowRight, Phone, Sparkles
} from 'lucide-react';
import HeartbeatLine from './graphics/HeartbeatLine';
import FloatingParticles from './graphics/FloatingParticles';
import PulsingHeart from './graphics/PulsingHeart';
import AnimatedCounter from './graphics/AnimatedCounter';
import WaveBackground from './graphics/WaveBackground';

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

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const LandingPage = ({ onStartAssessment }: LandingPageProps) => {
  const { lang } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });

  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const blobY3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const blobX1 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const blobX2 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const particleY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section ref={heroRef} className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-background to-accent/50" />
        <motion.div style={{ y: particleY }}>
          <FloatingParticles />
        </motion.div>
        <motion.div
          className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          style={{ y: blobY1, x: blobX1 }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-48 h-48 bg-primary/5 rounded-full blur-2xl"
          style={{ y: blobY2, x: blobX2 }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          style={{ y: blobY3 }}
          animate={{ scale: [0.8, 1.1, 0.8], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div className="container mx-auto px-4 relative z-10" style={{ y: textY, opacity: heroOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-accent-foreground px-4 py-2 rounded-full mb-6"
            >
              <Heart className="h-4 w-4 text-primary fill-primary animate-pulse-gentle" />
              <span className="text-sm font-medium">{t('app.tagline', lang)}</span>
            </motion.div>

            <motion.h1
              className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              {t('landing.hero.title', lang)}
            </motion.h1>

            {/* Heartbeat line under title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-md mx-auto mb-4"
            >
              <HeartbeatLine className="h-10 opacity-60" />
            </motion.div>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {t('landing.hero.subtitle', lang)}
            </motion.p>

            <motion.div
              className="flex items-center justify-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -15px hsl(350 65% 55% / 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={onStartAssessment}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transition-shadow"
              >
                {t('landing.hero.cta', lang)}
              </motion.button>
              <PulsingHeart size={48} className="hidden md:block opacity-70" />
            </motion.div>
          </motion.div>
        </motion.div>

        <WaveBackground />
      </section>

      {/* Stats */}
      <section className="py-16 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <HeartbeatLine className="h-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat) => (
              <motion.div key={stat.key} variants={staggerItem} className="text-center">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                  transition={{ duration: 0.4 }}
                >
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                </motion.div>
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  <AnimatedCounter target={t(`landing.stat.${stat.key}.value`, lang)} />
                </div>
                <div className="text-sm text-muted-foreground">
                  {t(`landing.stat.${stat.key}.label`, lang)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative overflow-hidden">
        <FloatingParticles className="opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-4"
          >
            {t('landing.how.title', lang)}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center text-muted-foreground mb-14 max-w-xl mx-auto"
          >
            {lang === 'en' ? 'Four simple steps to understand your heart health' : 'உங்கள் இதய ஆரோக்கியத்தை புரிந்துகொள்ள நான்கு எளிய படிகள்'}
          </motion.p>
          <motion.div
            className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {howSteps.map((step, i) => (
              <motion.div
                key={step.key}
                variants={staggerItem}
                className="relative text-center group"
              >
                <motion.div
                  className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                >
                  <step.icon className="h-7 w-7" />
                </motion.div>
                {i < howSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%]">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <ArrowRight className="h-5 w-5 text-muted-foreground/40" />
                    </motion.div>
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
          </motion.div>
        </div>
      </section>

      {/* Why FemHeart */}
      <section className="py-20 bg-accent/30 relative overflow-hidden">
        <WaveBackground className="rotate-180 opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-12"
          >
            {t('landing.why.title', lang)}
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -8, boxShadow: '0 20px 40px -15px hsl(350 65% 55% / 0.15)' }}
                className="glass-card rounded-2xl p-6 transition-all"
              >
                <motion.div
                  className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center mb-4"
                  whileHover={{ rotate: 20 }}
                >
                  <Heart className="h-5 w-5 text-accent-foreground" />
                </motion.div>
                <p className="text-foreground leading-relaxed">
                  {t(`landing.why.${i}`, lang)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative overflow-hidden">
        <FloatingParticles className="opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.choose.title', lang)}
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {chooseUs.map((item) => (
              <motion.div
                key={item.key}
                variants={staggerItem}
                whileHover={{ y: -10, scale: 1.03 }}
                className="glass-card rounded-2xl p-6 text-center transition-all"
              >
                <motion.div
                  className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotate: [0, -15, 15, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <item.icon className="h-7 w-7 text-primary" />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {t(`landing.choose.${item.key}.title`, lang)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`landing.choose.${item.key}.desc`, lang)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full opacity-20">
          <HeartbeatLine className="h-16" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.features.title', lang)}
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feat) => (
              <motion.div
                key={feat.key}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all"
              >
                <motion.div
                  className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feat.icon className="h-6 w-6 text-accent-foreground group-hover:text-primary transition-colors" />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {t(`landing.feature.${feat.key}.title`, lang)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`landing.feature.${feat.key}.desc`, lang)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 relative overflow-hidden">
        <FloatingParticles className="opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-foreground mb-14"
          >
            {t('landing.impact.title', lang)}
          </motion.h2>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {impactStats.map((stat) => (
              <motion.div
                key={stat.key}
                variants={staggerItem}
                className="text-center"
              >
                <motion.div
                  className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  <stat.icon className="h-7 w-7 text-primary" />
                </motion.div>
                <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-1">
                  <AnimatedCounter target={t(`landing.impact.${stat.key}.value`, lang)} />
                </div>
                <div className="text-sm text-muted-foreground">
                  {t(`landing.impact.${stat.key}.label`, lang)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/40 to-primary/10" />
        <FloatingParticles />
        <motion.div
          className="absolute top-10 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.4, 1], y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-1/4 w-40 h-40 bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, 15, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <PulsingHeart size={64} className="mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('landing.cta.title', lang)}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {t('landing.cta.subtitle', lang)}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -15px hsl(350 65% 55% / 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartAssessment}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-semibold shadow-lg transition-shadow inline-flex items-center gap-3"
            >
              {t('landing.cta.button', lang)}
              <motion.div animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight className="h-5 w-5" />
              </motion.div>
            </motion.button>

            <div className="mt-10 max-w-sm mx-auto opacity-40">
              <HeartbeatLine className="h-8" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-muted-foreground leading-relaxed text-lg"
          >
            {t('app.description', lang)}
          </motion.p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
