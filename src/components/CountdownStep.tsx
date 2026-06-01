import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function CountdownStep({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count < 0) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => {
      setCount(c => c - 1);
    }, 1200); // slightly slower than 1s for dramatic effect
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="flex items-center justify-center z-10 w-full h-full relative">
      <AnimatePresence mode="wait">
        {count >= 0 && (
          <motion.div
            key={count}
            initial={{ opacity: 0, scale: 0.3, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 2, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute text-[150px] md:text-[250px] font-medium tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20"
          >
            {count}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
