import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

interface LoveLetterProps {
  onComplete: () => void;
}

const LoveLetter = ({ onComplete }: LoveLetterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText1, setDisplayedText1] = useState('');
  const [displayedText2, setDisplayedText2] = useState('');
  const [showButton, setShowButton] = useState(false);

  const text1 = "There's a softness in the way you talk, a sweetness in the way you smile, and something genuine about you that just feels good to be around.";
  const text2 = "You don't try to be anything extra, you're just you, and that's what makes you so lovely.";

  useEffect(() => {
    if (!isOpen) return;

    let index1 = 0;
    const interval1 = setInterval(() => {
      if (index1 <= text1.length) {
        setDisplayedText1(text1.slice(0, index1));
        index1++;
      } else {
        clearInterval(interval1);
        // Start second paragraph
        let index2 = 0;
        const interval2 = setInterval(() => {
          if (index2 <= text2.length) {
            setDisplayedText2(text2.slice(0, index2));
            index2++;
          } else {
            clearInterval(interval2);
            setShowButton(true);
          }
        }, 30);
      }
    }, 30);

    return () => clearInterval(interval1);
  }, [isOpen]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-6"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-script text-foreground mb-12"
      >
        A little note for you
      </motion.h2>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* Envelope */
          <motion.button
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsOpen(true)}
            className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #f8a4c4 0%, #fcd5e5 50%, #fce4ec 100%)'
            }}
          >
            {/* Hearts on corners */}
            <Heart className="absolute top-4 left-4 w-6 h-6 text-primary fill-primary" />
            <Heart className="absolute top-4 right-4 w-6 h-6 text-primary fill-primary" />
            
            {/* Ribbon decoration */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <Heart className="w-20 h-20 text-primary fill-primary" />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-8">
                  <div className="absolute w-8 h-6 bg-rose-dark transform -rotate-45 -left-1 rounded-b-lg" />
                  <div className="absolute w-8 h-6 bg-rose-dark transform rotate-45 -right-1 rounded-b-lg" />
                </div>
              </div>
            </div>
            
            {/* Tap text */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-primary font-medium">
              Tap to open
            </p>
          </motion.button>
        ) : (
          /* Open letter */
          <motion.div
            key="letter"
            initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-full max-w-sm rounded-2xl p-6 text-secondary-foreground"
            style={{
              background: 'linear-gradient(180deg, #fcd5e5 0%, #fce4ec 100%)'
            }}
          >
            <Heart className="w-12 h-12 mx-auto mb-4 text-primary fill-primary animate-heartbeat" />
            
            <p className="text-lg leading-relaxed text-gray-700 mb-4 min-h-[100px]">
              {displayedText1}
              {displayedText1.length < text1.length && (
                <span className="inline-block w-0.5 h-5 bg-gray-700 ml-1 animate-pulse" />
              )}
            </p>
            
            <p className="text-lg leading-relaxed text-gray-700 mb-8 min-h-[80px]">
              {displayedText2}
              {displayedText1.length === text1.length && displayedText2.length < text2.length && (
                <span className="inline-block w-0.5 h-5 bg-gray-700 ml-1 animate-pulse" />
              )}
            </p>

            <AnimatePresence>
              {showButton && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onComplete}
                  className="btn-love mx-auto px-8 py-3 rounded-full text-primary-foreground font-medium flex items-center gap-2"
                >
                  One more thing
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default LoveLetter;
