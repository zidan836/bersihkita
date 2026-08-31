import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BersihLogo } from '../BersihLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div 
      onClick={onFinish}
      className="fixed inset-0 z-50 bg-[#fcf9f8] flex flex-col justify-between items-center py-16 px-6 select-none cursor-pointer"
    >
      {/* Top spacer */}
      <div className="w-full" />

      {/* Center Brand Identity with new logo */}
      <div className="flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-4"
        >
          <BersihLogo size="2xl" />
        </motion.div>

        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-base sm:text-lg text-[#333d30] font-normal leading-snug"
        >
          <p>Kelola Sampah, Dapatkan</p>
          <p>Manfaat</p>
        </motion.div>
      </div>

      {/* Bottom 3 Dots Indicator as seen in Splash Screen */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex items-center gap-2 pb-4"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#166527]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#166527]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#166527]" />
      </motion.div>
    </div>
  );
};
