import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/Button';

export interface OpeningAnimationProps {
  onComplete: () => void;
}

export const OpeningAnimation: React.FC<OpeningAnimationProps> = ({ onComplete }) => {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (skipped) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 bg-[#0B1020] flex flex-col items-center justify-center overflow-hidden grain-overlay"
    >
      <div className="absolute top-6 right-6 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSkipped(true)}
          className="text-xs bg-white/5 border-white/20 text-[#FFF4E0]"
        >
          Skip Intro
        </Button>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="absolute -inset-16 pointer-events-none flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
            className="w-40 h-40 relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#7C5CFF] shadow-lg shadow-[#7C5CFF]/50" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C6FF3D] shadow-lg shadow-[#C6FF3D]/50" />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FFB020] shadow-lg shadow-[#FFB020]/50" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#19D3C5] shadow-lg shadow-[#19D3C5]/50" />
          </motion.div>
        </div>

        <div className="w-24 h-24 mb-6 rounded-2xl glass-panel flex items-center justify-center relative border border-[#FF5A4E]/30 shadow-2xl shadow-[#FF5A4E]/20">
          <svg className="w-12 h-12 text-[#FF5A4E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
            />
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.8, ease: 'easeInOut' }}
              points="9 22 9 12 15 12 15 22"
            />
          </svg>
        </div>

        <div className="flex overflow-hidden">
          {Array.from("NestMate").map((letter, index) => (
            <motion.span
              key={index}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 0.5 + index * 0.08,
                type: 'spring',
                stiffness: 300,
                damping: 20,
              }}
              className="text-4xl sm:text-5xl font-extrabold font-heading text-[#FFF4E0] tracking-tight"
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="text-xs uppercase tracking-widest text-[#FFF4E0]/60 mt-3 font-medium"
        >
          Everything a hostel needs. One nest.
        </motion.p>
      </div>
    </motion.div>
  );
};
