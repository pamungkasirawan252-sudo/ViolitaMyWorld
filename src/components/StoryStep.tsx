import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, BookHeart } from 'lucide-react';
import { ALL_PICS } from '../data';

export function StoryStep({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<'INTRO' | 'BOOK_COVER' | 'BOOK_OPEN' | 'HEART'>('INTRO');
  const [bookPage, setBookPage] = useState(0); 

  useEffect(() => {
    if (phase === 'INTRO') {
      const t = setTimeout(() => {
         setPhase('BOOK_COVER');
      }, 3500);
      return () => clearTimeout(t);
    }
  }, [phase]);

  useEffect(() => {
     if (phase === 'HEART') {
        const t = setTimeout(() => {
           onComplete();
        }, 8000); // Wait 8 seconds before returning to Earth
        return () => clearTimeout(t);
     }
  }, [phase, onComplete]);

  // Heart shape mathematical function to position photos
  const getHeartStyle = (index: number, total: number) => {
     const t = (index / total) * Math.PI * 2;
     const x = 16 * Math.pow(Math.sin(t), 3);
     const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
     
     // Responsive scaling factor mapped to screen size
     const S = window.innerWidth < 768 ? 9 : 18;
     return {
        x: x * S,
        y: -y * S
     };
  }

  return (
     <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
     >
        <AnimatePresence mode="wait">
           {phase === 'INTRO' && (
              <motion.div 
                 key="intro"
                 initial={{ scale: 0.5, opacity: 0, y: 50 }}
                 animate={{ scale: 1, opacity: 1, y: 0 }}
                 exit={{ scale: 1.2, opacity: 0, filter: 'blur(10px)' }}
                 transition={{ duration: 1.5, ease: 'easeOut' }}
                 className="flex flex-col items-center justify-center h-full w-full"
              >
                 <div className="w-64 h-80 md:w-80 md:h-96 bg-white p-3 md:p-4 pb-12 md:pb-16 shadow-[0_0_60px_rgba(255,255,255,0.2)] rounded-sm transform -rotate-2">
                    <img src={ALL_PICS[0]} className="w-full h-full object-cover rounded-sm border border-gray-200" alt="Beautiful memory" />
                    <p className="text-black text-center mt-4 font-light text-xl tracking-wider">Hi Violita 🤍</p>
                 </div>
              </motion.div>
           )}

           {phase === 'BOOK_COVER' && (
              <motion.div 
                 key="book_cover"
                 initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                 animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                 exit={{ scale: 0.8, opacity: 0, x: -100 }}
                 transition={{ duration: 1 }}
                 className="cursor-pointer group relative perspective-1000"
                 onClick={() => setPhase('BOOK_OPEN')}
              >
                 <div className="w-[280px] h-[360px] md:w-[320px] md:h-[420px] bg-[#ffb7c5] rounded-r-3xl rounded-l-md shadow-2xl flex flex-col items-center justify-center p-8 relative border-l-[12px] border-[#e890a2] transform transition-all duration-500 group-hover:scale-105 group-hover:-rotate-3">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-40 mix-blend-overlay rounded-r-3xl rounded-l-md pointer-events-none"></div>
                    <BookHeart size={72} strokeWidth={1} className="text-white drop-shadow-md mb-8" />
                    <h3 className="text-3xl font-light text-white text-center uppercase tracking-[0.2em] drop-shadow-md">Cerita Kita</h3>
                    <div className="w-12 h-[1px] bg-white mt-6 mb-8 opacity-60"></div>
                    <p className="text-white/90 font-medium text-sm border border-white/50 bg-white/10 px-5 py-2 rounded-full drop-shadow-sm backdrop-blur-sm group-hover:bg-white group-hover:text-[#ffb7c5] transition-colors">Buka Buku &rarr;</p>
                    <Sparkles className="absolute top-6 right-6 text-white/70" size={24} />
                    <Sparkles className="absolute bottom-6 left-8 text-white/70" size={20} />
                 </div>
              </motion.div>
           )}

           {phase === 'BOOK_OPEN' && (
              <motion.div 
                 key="book_open"
                 initial={{ x: 100, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 exit={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
                 className="w-[90vw] max-w-sm md:max-w-4xl h-[65vh] max-h-[500px] bg-[#fdfbf7] rounded-r-2xl md:rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)] flex flex-col md:flex-row relative overflow-hidden"
                 onClick={() => {
                    if (bookPage < ALL_PICS.length - 2) {
                       setBookPage(p => p + (window.innerWidth < 768 ? 1 : 2));
                    } else {
                       setPhase('HEART');
                    }
                 }}
              >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 mix-blend-multiply pointer-events-none z-10"></div>
                 {/* Left Page (Mobile Main Page) */}
                 <div className="flex-1 border-r border-gray-300/50 p-6 md:p-10 flex flex-col items-center justify-center relative cursor-e-resize">
                     <span className="absolute bottom-3 left-1/2 -localize -translate-x-1/2 text-gray-400 text-[10px] md:text-xs font-light tracking-wide uppercase">Tap to flip &rarr;</span>
                     <motion.div
                       key={`page-${bookPage}`}
                       initial={{ opacity: 0, rotateY: -90, scale: 0.9 }}
                       animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                       transition={{ type: 'spring', damping: 20 }}
                       className="w-full h-full bg-white p-3 shadow-lg rotate-[-1deg] max-w-xs flex flex-col"
                     >
                        <img src={ALL_PICS[bookPage]} className="flex-1 w-full object-cover rounded-sm border border-gray-100" />
                        <div className="h-4 md:h-6 mt-2 flex items-center justify-center text-gray-300 font-writing text-xs">{(bookPage + 1).toString().padStart(2, '0')}</div>
                     </motion.div>
                 </div>
                 {/* Right Page (Desktop Only) */}
                 <div className="flex-1 hidden md:flex p-10 flex-col items-center justify-center relative bg-gradient-to-l from-white to-[#f4f1ea] cursor-e-resize">
                     <motion.div
                       key={`page-${bookPage+1}`}
                       initial={{ opacity: 0, rotateY: 90, scale: 0.9 }}
                       animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                       transition={{ type: 'spring', damping: 20, delay: 0.1 }}
                       className="w-full h-full bg-white p-3 shadow-lg rotate-[2deg] max-w-xs flex flex-col"
                     >
                        {ALL_PICS[bookPage + 1] && (
                           <>
                              <img src={ALL_PICS[bookPage + 1]} className="flex-1 w-full object-cover rounded-sm border border-gray-100" />
                              <div className="h-4 md:h-6 mt-2 flex items-center justify-center text-gray-300 font-writing text-xs">{(bookPage + 2).toString().padStart(2, '0')}</div>
                           </>
                        )}
                     </motion.div>
                 </div>
                 {/* Book spine lighting */}
                 <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-gray-300/30 to-transparent pointer-events-none shadow-[inset_0_0_10px_rgba(0,0,0,0.05)] z-20"></div>
              </motion.div>
           )}

           {phase === 'HEART' && (
              <motion.div 
                 key="heart"
                 className="relative w-full h-full flex items-center justify-center"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ duration: 1.5 }}
              >
                 {Array.from({ length: 30 }).map((_, i) => {
                    const idx = i % ALL_PICS.length;
                    const pos = getHeartStyle(i, 30);
                    return (
                       <motion.div
                          key={i}
                          initial={{ x: 0, y: 0, scale: 0, rotate: Math.random() * 360 }}
                          animate={{ x: pos.x, y: pos.y, scale: 1, rotate: Math.random() * 20 - 10 }}
                          transition={{ 
                             duration: 2, 
                             delay: i * 0.1, 
                             type: "spring",
                             damping: 15,
                             stiffness: 100
                          }}
                          className="absolute w-10 h-14 md:w-16 md:h-20 bg-white p-1 md:p-[6px] shadow-2xl rounded-[2px]"
                       >
                          <img src={ALL_PICS[idx]} className="w-full h-full object-cover rounded-sm" />
                       </motion.div>
                    )
                 })}
                 {/* Giant Glowing Heart in the center */}
                 <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    transition={{ delay: 4, duration: 1.5, type: 'spring' }}
                    className="absolute flex items-center justify-center"
                 >
                    <Heart 
                       className="text-pink-500 w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_40px_rgba(236,72,153,1)]" 
                       fill="currentColor" 
                       stroke="rgba(255,255,255,0.5)"
                       strokeWidth={1}
                    />
                 </motion.div>
              </motion.div>
           )}
        </AnimatePresence>
     </motion.div>
  );
}
