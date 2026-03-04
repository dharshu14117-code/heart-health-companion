import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Heart, Activity, ShieldCheck, Users } from 'lucide-react';

interface LandingPageProps {
  onStartAssessment: () => void;
}

const stats = [
  { key: '1', icon: Heart },
  { key: '2', icon: ShieldCheck },
  { key: '3', icon: Users },
  { key: '4', icon: Activity },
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

      {/* Why FemHeart */}
      <section className="py-20">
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

      {/* About */}
      <section className="py-16 bg-accent/30">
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
