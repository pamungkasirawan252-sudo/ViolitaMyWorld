import { useEffect } from 'react';
import { motion } from 'motion/react';

export function ResponseStep({ response, onComplete }: { response: 'YA' | 'TIDAK'; onComplete: () => void }) {
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4500); 
    return () => clearTimeout(timer);
  }, [onComplete]);

  const text = response === 'TIDAK' 
    ? "Kamu ngga percaya? Nih aku kasih tau..." 
    : "Makasih sayang udah percaya. Emang bener kok, liat ya...";

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.1 }}
      transition={{ duration: 1.5 }}
      className="z-10 px-8 text-center max-w-xl"
    >
      <p className="text-2xl md:text-4xl font-light text-white/90 leading-relaxed italic">
        "{text}"
      </p>
    </motion.div>
  );
}
