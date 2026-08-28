import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Landmark, Coins, WalletCards, ArrowRight } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Mulai Pilah Sampah',
      desc: 'Pisahkan sampah sesuai jenisnya agar lebih mudah dikelola dan bernilai ekonomis.',
      icon: <Leaf className="w-16 h-16 text-[#0d631b]" />,
      badge: 'Langkah 1: Pemilahan',
      color: '#c9e7ca'
    },
    {
      title: 'Temukan Bank Sampah',
      desc: 'Temukan bank sampah terdekat dan lihat jenis sampah yang mereka terima beserta harga per kg.',
      icon: <Landmark className="w-16 h-16 text-[#0d631b]" />,
      badge: 'Langkah 2: Lokasi & Setor',
      color: '#c9e7ca'
    },
    {
      title: 'Dapatkan Poin dari Sampahmu',
      desc: 'Setiap setoran sampah dapat memberikan poin yang bisa dikumpulkan. 1 Poin = Rp1.',
      icon: <Coins className="w-16 h-16 text-[#0d631b]" />,
      badge: 'Langkah 3: Dapatkan Reward',
      color: '#c9e7ca'
    },
    {
      title: 'Kumpulkan dan Cairkan',
      desc: 'Kumpulkan poin Anda dan cairkan langsung ke rekening bank atau dompet digital (GoPay, OVO, DANA).',
      icon: <WalletCards className="w-16 h-16 text-[#0d631b]" />,
      badge: 'Langkah 4: Tarik Saldo',
      color: '#c9e7ca'
    }
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const isLast = currentSlide === slides.length - 1;

  return (
    <div className="min-h-screen bg-[#fcf9f8] flex flex-col justify-between p-6 max-w-md mx-auto relative overflow-hidden select-none">
      {/* Top Bar: Skip Button */}
      <div className="flex justify-end pt-2">
        {!isLast ? (
          <button
            onClick={handleSkip}
            className="text-xs font-semibold text-[#0d631b] px-4 py-2 rounded-full bg-[#f0eded] hover:bg-[#eae7e7] transition-all cursor-pointer"
          >
            Lewati
          </button>
        ) : (
          <div className="h-8" />
        )}
      </div>

      {/* Main Slide Carousel Area */}
      <div className="flex-1 flex flex-col items-center justify-center text-center my-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="flex flex-col items-center max-w-xs"
          >
            {/* Visual Icon Illustration Card */}
            <div className="w-48 h-48 rounded-full bg-[#c9e7ca]/60 border-4 border-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] flex items-center justify-center mb-8 relative">
              <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-xs">
                {slides[currentSlide].icon}
              </div>
              <span className="absolute -bottom-2 bg-white px-3 py-1 rounded-full text-[11px] font-bold text-[#0d631b] shadow-xs border border-[#e5e2e1]">
                {slides[currentSlide].badge}
              </span>
            </div>

            {/* Slide Title */}
            <h2 className="font-heading font-extrabold text-2xl text-[#0d631b] mb-3 leading-snug">
              {slides[currentSlide].title}
            </h2>

            {/* Slide Description */}
            <p className="text-sm text-[#40493d] leading-relaxed">
              {slides[currentSlide].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls: Indicators & Action Buttons */}
      <div className="flex flex-col items-center gap-6 pb-6">
        {/* Pagination Dots */}
        <div className="flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentSlide ? 'w-8 bg-[#0d631b]' : 'w-2 bg-[#dcd9d9] hover:bg-[#bfcaba]'
              }`}
              aria-label={`Ke slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className={`w-full py-3.5 px-6 rounded-full font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-98 ${
            isLast
              ? 'bg-[#0d631b] text-white hover:bg-[#2e7d32] shadow-[0_4px_16px_rgba(13,99,27,0.25)]'
              : 'bg-[#f0eded] text-[#0d631b] hover:bg-[#eae7e7] border border-[#bfcaba]'
          }`}
        >
          {isLast ? (
            <>
              <span>Mulai Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            'Selanjutnya'
          )}
        </button>
      </div>
    </div>
  );
};
