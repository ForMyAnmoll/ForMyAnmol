import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import cuteCharacter from '@/assets/cute-character.png';

interface HeroSectionProps {
  onStart: () => void;
}

const HeroSection = ({ onStart }: HeroSectionProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 relative"
    >
      {/* Character with glow */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, bounce: 0.5 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary/50 relative glow-rose animate-float">
          <img 
            src={cuteCharacter} 
            alt="Cute character" 
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-5xl md:text-7xl font-script text-gradient-rose glow-text mb-4"
      >
        Hey Beautiful
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="text-lg md:text-xl text-muted-foreground text-center mb-12"
      >
        Do you even know how cute you are?
      </motion.p>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="btn-love px-10 py-4 rounded-full text-primary-foreground font-medium text-lg flex items-center gap-3"
      >
        Open My Heart
        <Heart className="w-5 h-5 fill-current animate-heartbeat" />
      </motion.button>
    </motion.div>
  );
};

export default HeroSection;
