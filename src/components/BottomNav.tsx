import React from 'react';
import { Home, Landmark, Calendar, History, User } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  // Do not show on splash, onboarding, login, register, otp
  if (['splash', 'onboarding', 'login', 'register', 'otp'].includes(currentView)) {
    return null;
  }

  const navItems: { id: AppView; label: string; icon: React.ReactNode; isMatch: (view: AppView) => boolean }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-5 h-5" />,
      isMatch: (v) => v === 'home'
    },
    {
      id: 'bank-sampah',
      label: 'Bank Sampah',
      icon: <Landmark className="w-5 h-5" />,
      isMatch: (v) => v === 'bank-sampah' || v === 'edukasi' || v === 'setor-flow'
    },
    {
      id: 'jadwal',
      label: 'Jadwal',
      icon: <Calendar className="w-5 h-5" />,
      isMatch: (v) => v === 'jadwal'
    },
    {
      id: 'riwayat',
      label: 'Riwayat',
      icon: <History className="w-5 h-5" />,
      isMatch: (v) => v === 'riwayat'
    },
    {
      id: 'profil',
      label: 'Profil',
      icon: <User className="w-5 h-5" />,
      isMatch: (v) => v === 'profil' || v === 'poin-saldo'
    }
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-[#fcf9f8]/95 backdrop-blur-lg border-t border-[#e5e2e1] rounded-t-2xl shadow-[0_-4px_24px_rgba(0,0,0,0.06)] px-4 py-2 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = item.isMatch(currentView);
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center transition-all cursor-pointer select-none ${
              isActive
                ? 'bg-[#c9e7ca] text-[#07200e] rounded-full px-4 py-1.5 shadow-xs scale-105'
                : 'text-[#40493d] p-1.5 hover:text-[#0d631b] active:scale-95'
            }`}
          >
            <div className="flex items-center justify-center mb-0.5">
              {item.icon}
            </div>
            <span className={`text-[11px] leading-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
