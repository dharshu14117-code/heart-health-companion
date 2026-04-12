import { motion } from 'framer-motion';

const HeartbeatLine = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 600 100" className={`w-full ${className}`} preserveAspectRatio="none">
    <motion.path
      d="M0,50 L100,50 L120,50 L140,20 L160,80 L180,10 L200,90 L220,50 L240,50 L350,50 L370,50 L390,20 L410,80 L430,10 L450,90 L470,50 L600,50"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0.3 }}
      animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.3] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />
  </svg>
);

export default HeartbeatLine;
