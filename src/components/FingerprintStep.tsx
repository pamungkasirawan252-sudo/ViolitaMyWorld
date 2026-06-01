import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Fingerprint } from 'lucide-react';

export function FingerprintStep({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const isPressing = useRef(false);
  const animationRef = useRef<number>();
  const hasCompletedRefs = useRef(false);

  useEffect(() => {
    if (progress >= 100 && !hasCompletedRefs.current) {
      hasCompletedRefs.current = true;
      if ('vibrate' in navigator) navigator.vibrate([100, 50, 100]); // Celebration buzz 
      onComplete();
    }
  }, [progress, onComplete]);

  const startPress = () => {
    isPressing.current = true;
    let lastTime = performance.now();
    
    // Support haptic feedback on mobile if available
    if ('vibrate' in navigator) navigator.vibrate(50);
    
    const animate = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      
      setProgress(p => {
        const next = Math.min(p + (delta / 25), 100); // approx 2.5 seconds to 100
        if (next >= 100) {
          isPressing.current = false;
        }
        return next;
      });
      
      if (isPressing.current) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };

  const stopPress = () => {
    isPressing.current = false;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      
      setProgress(p => {
        const next = Math.max(p - (delta / 5), 0); // Deplete fast
        if (next <= 0) return 0;
        if (!isPressing.current) animationRef.current = requestAnimationFrame(animate);
        return next;
      });
    };
    if (progress > 0 && progress < 100) {
       animationRef.current = requestAnimationFrame(animate);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
      className="flex flex-col items-center justify-center z-10 w-full h-full"
    >
      <motion.p 
        animate={{ opacity: progress > 0 ? 0.2 : 0.8 }}
        className="text-white/80 mb-12 tracking-[0.3em] uppercase text-xs md:text-sm font-light transition-opacity"
      >
        Tekan & Tahan
      </motion.p>
      
      <div 
        className="relative flex items-center justify-center cursor-pointer select-none touch-none"
        onPointerDown={startPress}
        onPointerUp={stopPress}
        onPointerLeave={stopPress}
      >
        {/* Glow behind */}
        <motion.div 
          className="absolute inset-0 bg-blue-500 rounded-full blur-3xl"
          animate={{ 
            scale: 1 + progress / 50, 
            opacity: progress > 0 ? 0.3 + (progress/100) * 0.5 : 0 
          }}
        />
        
        {/* Progress Ring */}
        <svg width="200" height="200" className="absolute -rotate-90 pointer-events-none">
          <circle 
            cx="100" cy="100" r="80" 
            stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="none" 
          />
          <circle 
            cx="100" cy="100" r="80" 
            stroke="white" strokeWidth="3" fill="none" 
            strokeLinecap="round"
            strokeDasharray="502.6"
            strokeDashoffset={502.6 - (progress / 100) * 502.6}
            className="transition-all duration-75 ease-out"
          />
        </svg>

        {/* Icon */}
        <motion.div 
          animate={{ 
            scale: isPressing.current ? 0.9 : 1,
            color: progress > 0 ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.5)'
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative z-10"
        >
           <Fingerprint size={100} strokeWidth={1} className="drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
        </motion.div>
      </div>
    </motion.div>
  );
}
