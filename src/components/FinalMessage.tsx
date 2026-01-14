import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import cuteFrogCharacter from '@/assets/cute-frog-character.png';

const FinalMessage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      {/* Character with glow */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
        className="relative mb-10"
      >
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="w-52 h-52 rounded-full overflow-hidden border-4 border-primary/50 relative glow-rose animate-float">
          <img 
            src={cuteFrogCharacter} 
            alt="Cute frog character" 
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Final message */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-4xl md:text-5xl font-script text-foreground text-center mb-6 glow-text"
      >
        You'll always be special to me
      </motion.h2>

      {/* Floating hearts */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex gap-4 mt-8"
      >
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-5, 5, -5],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            <Heart className="w-6 h-6 text-primary fill-primary" />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default FinalMessage;
