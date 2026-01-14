import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface CutenessMeterProps {
  onComplete: () => void;
}

const CutenessMeter = ({ onComplete }: CutenessMeterProps) => {
  const [progress, setProgress] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 120) {
          clearInterval(interval);
          setShowWarning(true);
          setTimeout(onComplete, 2000);
          return 120;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="card-love rounded-3xl p-8 w-full max-w-sm"
      >
        {/* Title */}
        <motion.p 
          className="text-lg text-foreground/80 text-center mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Measuring your cuteness...
        </motion.p>

        {/* Percentage */}
        <motion.div
          key={progress}
          className="text-5xl font-bold text-center mb-6 text-gradient-rose"
        >
          {progress}%
        </motion.div>

        {/* Progress Bar */}
        <div className="h-4 bg-secondary rounded-full overflow-hidden mb-6">
          <motion.div
            className="h-full progress-gradient-1 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Warning */}
        <AnimatePresence>
          {showWarning && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-2 text-yellow-400"
            >
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">WARNING: TOO CUTE TO HANDLE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default CutenessMeter;
