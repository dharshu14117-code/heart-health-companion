import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-2"
    >
      <Globe className="h-4 w-4 text-muted-foreground" />
      <button
        onClick={() => setLang('en')}
        className={`px-2 py-1 rounded-md text-sm font-medium transition-colors ${
          lang === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang('ta')}
        className={`px-2 py-1 rounded-md text-sm font-medium transition-colors ${
          lang === 'ta' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        தமிழ்
      </button>
    </motion.div>
  );
};

export default LanguageSwitcher;
