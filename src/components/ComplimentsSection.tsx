import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

interface ComplimentsSectionProps {
  onComplete: () => void;
}

const compliments = [
  "You look adorable",
  "You have the sweetest vibe",
  "You make things feel lighter",
  "You are naturally charming",
  "You make everything feel more special",
];

const ComplimentsSection = ({ onComplete }: ComplimentsSectionProps) => {
  const [revealed, setRevealed] = useState<number[]>([]);

  const handleReveal = (index: number) => {
    if (!revealed.includes(index)) {
      setRevealed([...revealed, index]);
    }
  };

  const allRevealed = revealed.length === compliments.length;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center py-12 px-6"
    >
      {/* Heart icon with glow */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="relative mb-6"
      >
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl" />
        <div className="w-32 h-32 rounded-full bg-rose-dark flex items-center justify-center glow-rose">
          <Heart className="w-16 h-16 text-primary fill-primary animate-heartbeat" />
        </div>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl md:text-5xl font-script text-foreground mb-2"
      >
        Just for you
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-muted-foreground mb-8"
      >
        Tap each one to reveal
      </motion.p>

      {/* Compliment Cards */}
      <div className="w-full max-w-md space-y-3 mb-8">
        {compliments.map((compliment, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            onClick={() => handleReveal(index)}
            className="w-full card-love rounded-2xl py-4 px-6 text-center transition-all duration-300 hover:border-primary/50"
          >
            {revealed.includes(index) ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-foreground"
              >
                {compliment}
              </motion.span>
            ) : (
              <Heart className="w-6 h-6 mx-auto text-primary/50" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: allRevealed ? 1 : 0.5, 
          y: 0 
        }}
        whileHover={allRevealed ? { scale: 1.05 } : {}}
        whileTap={allRevealed ? { scale: 0.95 } : {}}
        onClick={allRevealed ? onComplete : undefined}
        disabled={!allRevealed}
        className="btn-love px-10 py-4 rounded-full text-primary-foreground font-medium text-lg flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        See more
        <ArrowRight className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
};

export default ComplimentsSection;
