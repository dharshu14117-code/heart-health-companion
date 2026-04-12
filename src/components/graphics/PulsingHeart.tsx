import { motion } from 'framer-motion';

const PulsingHeart = ({ size = 120, className = '' }: { size?: number; className?: string }) => (
  <motion.svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    className={className}
    animate={{ scale: [1, 1.08, 1, 1.12, 1] }}
    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
  >
    <defs>
      <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.9" />
        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
      </linearGradient>
      <filter id="heartGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <motion.path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      fill="url(#heartGrad)"
      filter="url(#heartGlow)"
      animate={{ fillOpacity: [0.7, 1, 0.7] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
  </motion.svg>
);

export default PulsingHeart;
