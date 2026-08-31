import React from 'react';
import { Bell } from 'lucide-react';
import { AppView, UserProfile } from '../types';
import { BersihLogo } from './BersihLogo';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  user: UserProfile;
  unreadNotifications?: number;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  user,
  unreadNotifications = 0,
  onOpenNotifications
}) => {
  // Do not show on splash, onboarding, login, register, otp
  if (['splash', 'onboarding', 'login', 'register', 'otp'].includes(currentView)) {
    return null;
  }

  // Certain screens like Schedule (Jadwal) and Reports (Riwayat) in the photos show Logo + Bell without the left avatar
  const isLogoOnlyHeader = currentView === 'jadwal' || currentView === 'riwayat';

  return (
    <header className="sticky top-0 z-40 bg-[#fcf9f8]/95 backdrop-blur-md border-b border-[#e5e2e1]/40">
      <div className="max-w-md md:max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left Side: Avatar + BersihLogo as shown in screenshots */}
        <div className="flex items-center gap-2.5">
          {!isLogoOnlyHeader && (
            <button 
              onClick={() => onNavigate('profil')}
              className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-xs hover:ring-[#0d631b] transition-all cursor-pointer relative group flex-shrink-0 bg-[#e8eaed]"
              title={`Profil ${user.name}`}
            >
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                />
              ) : (
                <div className="w-full h-full bg-[#e8eaed] text-[#5f6368] flex items-center justify-center font-bold text-sm select-none">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </button>
          )}

          <button
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-transform active:scale-95 flex items-center gap-2"
            title="Ke Beranda BersihKita"
          >
            <BersihLogo size="md" />
          </button>
        </div>

        {/* Desktop Navigation Links (for wider screens) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#f0eded] p-1 rounded-full">
          <button 
            onClick={() => onNavigate('home')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'home' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('bank-sampah')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'bank-sampah' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Bank Sampah
          </button>
          <button 
            onClick={() => onNavigate('edukasi')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'edukasi' || currentView === 'setor-flow'
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Edukasi
          </button>
          <button 
            onClick={() => onNavigate('jadwal')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'jadwal' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Jadwal
          </button>
          <button 
            onClick={() => onNavigate('riwayat')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'riwayat' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Riwayat
          </button>
          <button 
            onClick={() => onNavigate('profil')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'profil' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Profil
          </button>
        </nav>

        {/* Right Side: Notification Bell button with soft round background */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenNotifications || (() => onNavigate('poin-saldo'))}
            className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-700 hover:text-[#0d631b] hover:bg-[#c9e7ca]/20 transition-colors relative cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.04)] active:scale-95"
            title="Notifikasi"
          >
            <Bell className="w-5 h-5 text-[#2b312a]" />
            {unreadNotifications > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ba1a1a] rounded-full ring-2 ring-white animate-pulse" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
