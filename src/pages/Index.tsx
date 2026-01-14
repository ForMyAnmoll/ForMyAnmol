import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import CutenessMeter from '@/components/CutenessMeter';
import ComplimentsSection from '@/components/ComplimentsSection';
import LoveLetter from '@/components/LoveLetter';
import FinalMessage from '@/components/FinalMessage';

type Step = 'hero' | 'meter' | 'compliments' | 'letter' | 'final';

const Index = () => {
  const [currentStep, setCurrentStep] = useState<Step>('hero');

  const handleNextStep = (nextStep: Step) => {
    setCurrentStep(nextStep);
  };

  return (
    <div className="min-h-screen overflow-x-hidden relative">
      {/* Fixed Header - From your hubby */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed top-6 left-6 text-sm text-muted-foreground/70 z-50"
      >
        from your hubby 💕
      </motion.p>

      {/* Fixed Footer - For my anmol */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-6 right-6 text-sm text-muted-foreground/50 z-50"
      >
        for my anmol ❤️
      </motion.p>

      <AnimatePresence mode="wait">
        {currentStep === 'hero' && (
          <HeroSection 
            key="hero"
            onStart={() => handleNextStep('meter')} 
          />
        )}
        {currentStep === 'meter' && (
          <CutenessMeter 
            key="meter"
            onComplete={() => handleNextStep('compliments')} 
          />
        )}
        {currentStep === 'compliments' && (
          <ComplimentsSection 
            key="compliments"
            onComplete={() => handleNextStep('letter')} 
          />
        )}
        {currentStep === 'letter' && (
          <LoveLetter 
            key="letter"
            onComplete={() => handleNextStep('final')} 
          />
        )}
        {currentStep === 'final' && (
          <FinalMessage key="final" />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
