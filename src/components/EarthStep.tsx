import { useRef, useEffect, useState } from 'react';
import { motion, useAnimationFrame } from 'motion/react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { ALL_PICS } from '../data';

function OrbitingPhoto({ src, radius, speed, offset, sizeMultiplier }: { src: string, radius: number, speed: number, offset: number, sizeMultiplier: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  useAnimationFrame((t) => {
    if (!ref.current) return;
    const angle = t * speed + offset;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const tilt = Math.sin(t * 0.001 + offset) * 10; 
    
    ref.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${tilt}deg)`;
  });

  return (
    <div 
      ref={ref}
      className="absolute top-1/2 left-1/2 bg-white p-1 pb-3 md:p-2 md:pb-5 shadow-2xl flex flex-col pointer-events-none rounded-sm will-change-transform transition-opacity"
      style={{
        width: `${40 * sizeMultiplier}px`,
        height: `${52 * sizeMultiplier}px`,
        boxShadow: '0 5px 20px -5px rgba(0,0,0,0.8), 0 0 10px rgba(255,255,255,0.1)',
        zIndex: Math.floor(sizeMultiplier * 10)
      }}
    >
      <div className="flex-1 overflow-hidden relative shadow-inner">
         <img src={src} className="absolute inset-0 w-full h-full object-cover" alt="Kamu" />
      </div>
    </div>
  );
}


export function EarthStep({ onBanyuwangiClick, isFinal }: { onBanyuwangiClick?: () => void, isFinal?: boolean }) {
  const [zoomComplete, setZoomComplete] = useState(false);
  const [photos, setPhotos] = useState<any[]>([]);

  useEffect(() => {
    // Generate 150 random orbiting photos
    const generated = Array.from({ length: 150 }).map((_, i) => {
      const src = ALL_PICS[i % ALL_PICS.length];
      const minRadius = window.innerWidth < 768 ? 100 : 160;
      const maxRadius = window.innerWidth < 768 ? 1200 : 1600;
      
      // Pow(..., 1.5) biases distribution slightly towards center
      const radiusDist = Math.pow(Math.random(), 1.5); 
      const radius = minRadius + radiusDist * (maxRadius - minRadius);
      
      const baseSpeed = 0.0001;
      const speedDist = Math.random() * 0.0001;
      // Closer photos orbit faster
      const speed = (Math.random() > 0.5 ? 1 : -1) * (baseSpeed + speedDist) * (minRadius / radius);
      
      const offset = Math.random() * Math.PI * 2;
      const sizeMultiplier = 0.6 + Math.random() * 1.4; 

      return { id: i, src, radius, speed, offset, sizeMultiplier };
    });
    setPhotos(generated);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-20 cursor-grab active:cursor-grabbing">
      <TransformWrapper
        initialScale={1}
        minScale={0.15}
        maxScale={4}
        centerOnInit={true}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
          <motion.div 
            initial={{ scale: 30, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 4, ease: "easeOut" }}
            onAnimationComplete={() => setZoomComplete(true)}
            className="relative w-[3500px] h-[3500px] flex items-center justify-center transform-gpu"
          >
             {/* Earth Container */}
             <div className="relative z-30 flex items-center justify-center pointer-events-none">
               <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full relative shadow-[0_0_80px_rgba(79,172,254,0.6)] pointer-events-auto"
               >
                 <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,_#4facfe,_#00f2fe,_#001233)] blur-[1px]"></div>
                 <div className="absolute inset-0 rounded-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50 mix-blend-overlay"></div>
                 <div className="absolute inset-0 rounded-full border border-white/20 shadow-[inset_-15px_-15px_30px_rgba(0,0,0,0.5)]"></div>
                 
                 {/* Banyuwangi Floating Pin - placed pseudo-statically over the rotating background */}
                 {!isFinal && (
                 <div 
                    className="absolute top-[65%] left-[75%] flex items-center justify-center cursor-pointer pointer-events-auto group z-50 transform -translate-x-1/2 -translate-y-1/2"
                    onClick={(e) => { e.stopPropagation(); onBanyuwangiClick?.(); }}
                    onTouchEnd={(e) => { e.stopPropagation(); onBanyuwangiClick?.(); }}
                 >
                    <div className="relative flex items-center justify-center">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-3 w-3 md:h-4 md:w-4 bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,1)]"></span>
                    </div>
                    <span className="absolute left-6 text-[8px] md:text-xs font-semibold text-pink-100 bg-black/60 px-2 py-1 rounded drop-shadow-[0_0_5px_rgba(0,0,0,0.8)] whitespace-nowrap opacity-100 md:opacity-80 group-hover:opacity-100 transition-opacity backdrop-blur-md border border-pink-500/40 translate-x-1">
                       Banyuwangi
                    </span>
                 </div>
                 )}
               </motion.div>
               
               <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 3, duration: 2 }}
                  className="absolute -bottom-32 flex flex-col items-center"
               >
                  <p className="text-white/80 text-xs md:text-sm font-light tracking-[0.4em] uppercase drop-shadow-md">
                    Duniaku
                  </p>
                  {isFinal && (
                    <motion.p 
                       initial={{ opacity: 0, scale: 0.8 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ delay: 5, duration: 2 }}
                       className="mt-6 text-2xl md:text-5xl font-extralight tracking-widest text-[#ffb7c5] drop-shadow-[0_0_20px_rgba(255,183,197,0.8)] italic"
                    >
                      Violita
                    </motion.p>
                  )}
               </motion.div>
             </div>

             {/* Orbiting photos */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: zoomComplete ? 1 : 0 }}
               transition={{ duration: 2.5 }}
               className="absolute inset-0 pointer-events-none"
             >
               {photos.map(p => (
                 <OrbitingPhoto key={p.id} {...p} />
               ))}
             </motion.div>
          </motion.div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
