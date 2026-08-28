import React from 'react';
import { Bell, Sparkles } from 'lucide-react';
import { AppView, UserProfile } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  user: UserProfile;
  unreadNotifications: number;
  onOpenNotifications: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  user,
  unreadNotifications,
  onOpenNotifications
}) => {
  // Do not show on splash, onboarding, login, register, otp
  if (['splash', 'onboarding', 'login', 'register', 'otp'].includes(currentView)) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 bg-[#fcf9f8]/95 backdrop-blur-md border-b border-[#e5e2e1] shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
        {/* Left: User Avatar & BersihKita Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('profil')}
            className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#c9e7ca] hover:ring-[#0d631b] transition-all cursor-pointer relative group flex-shrink-0"
            title="Lihat Profil"
          >
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
            />
          </button>

          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer text-left group"
          >
            <div className="w-10 h-10 rounded-full bg-[#c9e7ca] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <span className="text-[#0d631b] font-bold text-xs tracking-tight font-heading">BERSIH</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-extrabold text-lg text-[#0d631b] tracking-tight block leading-tight">BersihKita</span>
              <span className="text-[11px] text-[#707a6c] block leading-none">Kelola Sampah, Dapatkan Manfaat</span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 bg-[#f0eded] p-1.5 rounded-full">
          <button 
            onClick={() => onNavigate('home')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'home' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('bank-sampah')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'bank-sampah' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Bank Sampah
          </button>
          <button 
            onClick={() => onNavigate('edukasi')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'edukasi' || currentView === 'setor-flow'
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Edukasi & Setor
          </button>
          <button 
            onClick={() => onNavigate('jadwal')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'jadwal' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Jadwal
          </button>
          <button 
            onClick={() => onNavigate('riwayat')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'riwayat' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Riwayat
          </button>
          <button 
            onClick={() => onNavigate('poin-saldo')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              currentView === 'poin-saldo' 
                ? 'bg-[#c9e7ca] text-[#07200e] shadow-xs' 
                : 'text-[#40493d] hover:text-[#0d631b]'
            }`}
          >
            Poin & Saldo
          </button>
        </nav>

        {/* Right: Notifications & Quick Poin badge */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => onNavigate('poin-saldo')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#c9e7ca]/60 hover:bg-[#c9e7ca] text-[#0d631b] rounded-full text-xs font-bold transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{user.points.toLocaleString('id-ID')} Poin</span>
          </button>

          <button
            onClick={onOpenNotifications}
            className="w-10 h-10 rounded-full bg-[#f0eded] hover:bg-[#eae7e7] flex items-center justify-center text-[#40493d] hover:text-[#0d631b] transition-all relative cursor-pointer active:scale-95"
            title="Notifikasi"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#ba1a1a] text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white animate-pulse">
                {unreadNotifications}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
