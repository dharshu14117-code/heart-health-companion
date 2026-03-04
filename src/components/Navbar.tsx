import { useLanguage } from '@/contexts/LanguageContext';
import { t } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onNavigate: (page: 'home' | 'assess') => void;
  currentPage: string;
}

const Navbar = ({ onNavigate, currentPage }: NavbarProps) => {
  const { lang } = useLanguage();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 group"
        >
          <Heart className="h-6 w-6 text-primary fill-primary group-hover:scale-110 transition-transform" />
          <span className="font-display text-xl font-bold text-foreground">
            {t('app.name', lang)}
          </span>
        </button>

        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium transition-colors ${
              currentPage === 'home' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.home', lang)}
          </button>
          <button
            onClick={() => onNavigate('assess')}
            className={`text-sm font-medium transition-colors ${
              currentPage === 'assess' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.assess', lang)}
          </button>
          <LanguageSwitcher />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
