import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-[#fcf9f8] flex flex-col items-center justify-center relative overflow-hidden select-none">
      {/* Soft decorative background blurs */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#88d982]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#c9e7ca]/40 rounded-full blur-3xl pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-sm">
        {/* Animated Brand Logo Icon Badge */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-40 h-40 rounded-full bg-[#c9e7ca] shadow-[0_8px_32px_rgba(13,99,27,0.12)] flex flex-col items-center justify-center mb-6 relative overflow-hidden ring-8 ring-[#c9e7ca]/50"
        >
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-xs mb-2">
            <Leaf className="w-11 h-11 text-[#0d631b]" />
          </div>
          <span className="font-heading font-black text-xs text-[#0d631b] tracking-wider uppercase">BERSIH KITA</span>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-heading font-black text-3xl sm:text-4xl text-[#0d631b] mb-2 tracking-tight"
        >
          BersihKita
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base text-[#40493d] max-w-[260px] leading-relaxed"
        >
          Kelola Sampah, Dapatkan Manfaat
        </motion.p>
      </div>

      {/* Subtle bouncing loading dots & Skip touch */}
      <div className="absolute bottom-16 left-0 w-full flex flex-col items-center gap-4">
        <div className="flex space-x-2">
          <div className="w-2.5 h-2.5 bg-[#0d631b] rounded-full animate-bounce [animation-delay:0s]"></div>
          <div className="w-2.5 h-2.5 bg-[#0d631b] rounded-full animate-bounce [animation-delay:0.2s]"></div>
          <div className="w-2.5 h-2.5 bg-[#0d631b] rounded-full animate-bounce [animation-delay:0.4s]"></div>
        </div>
        <button
          onClick={onFinish}
          className="text-xs text-[#707a6c] hover:text-[#0d631b] underline cursor-pointer pt-2"
        >
          Ketuk untuk langsung mulai
        </button>
      </div>
    </div>
  );
};
