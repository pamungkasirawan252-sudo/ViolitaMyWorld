import { motion } from 'motion/react';

export function QuestionStep({ onSelect }: { onSelect: (ans: 'YA' | 'TIDAK') => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="flex flex-col items-center justify-center space-y-16 z-10 px-8 w-full max-w-2xl text-center"
    >
      <h2 className="text-3xl md:text-5xl font-extralight leading-relaxed tracking-wide text-white drop-shadow-lg">
        Dunia ku cuman ada kamu, <br/>kamu percaya atau ngga?
      </h2>
      
      <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
        <button 
          onClick={() => onSelect('TIDAK')}
          className="px-10 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all text-white/80 hover:text-white text-lg font-light backdrop-blur-md w-full sm:w-auto"
        >
          Ngga
        </button>
        <button 
          onClick={() => onSelect('YA')}
          className="px-10 py-4 rounded-full border border-transparent bg-white text-black hover:bg-gray-200 transition-all text-lg font-medium shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] w-full sm:w-auto"
        >
          Ya, percaya
        </button>
      </div>
    </motion.div>
  );
}
