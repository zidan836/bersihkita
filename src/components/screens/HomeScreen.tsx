import React from 'react';
import { 
  Landmark, 
  Calendar, 
  Layers, 
  GraduationCap, 
  Trash2, 
  Coins, 
  TreePine, 
  Info,
  Package,
  RotateCw,
  Star,
  Wallet,
  FileText,
  Bot,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { AppView, UserProfile, TransactionItem } from '../../types';
import { PAK_IMRON_PHOTO } from '../../assets/imronAvatar';

interface HomeScreenProps {
  user: UserProfile;
  transactions: TransactionItem[];
  onNavigate: (view: AppView) => void;
  onOpenWithdraw: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  transactions,
  onNavigate,
  onOpenWithdraw
}) => {
  const quickActions = [
    {
      id: 'bank-sampah',
      title: 'Bank\nSampah',
      icon: <Landmark className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('bank-sampah')
    },
    {
      id: 'jadwal',
      title: 'Jadwal\nAngkut',
      icon: <Calendar className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('jadwal')
    },
    {
      id: 'pilihan',
      title: 'Pilihan\nSampah',
      icon: <Layers className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('edukasi')
    },
    {
      id: 'edukasi',
      title: 'Edukasi',
      icon: <GraduationCap className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('edukasi')
    },
    {
      id: 'tempat-sampah',
      title: 'Tempat\nSampah',
      icon: <Trash2 className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('bank-sampah')
    },
    {
      id: 'poin-saldo',
      title: 'Poin & Saldo',
      icon: <Coins className="w-6 h-6 text-[#40493d]" />,
      action: () => onNavigate('poin-saldo')
    }
  ];

  return (
    <div className="max-w-md md:max-w-xl mx-auto space-y-4 pb-24 md:pb-12 pt-1">
      {/* 1. Main Balance Card (Dark Green) as shown in Dashboard Screen.png */}
      <section className="rounded-3xl p-6 bg-[#166527] text-white shadow-[0_8px_24px_rgba(22,101,39,0.2)] relative overflow-hidden">
        <div className="flex justify-between items-start mb-1">
          <span className="text-xs font-semibold text-white/90">
            Poin Saya
          </span>

          {/* Badge: 1 Poin = Rp1 */}
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-0.5 flex items-center gap-1 text-[11px] font-medium text-white">
            <Info className="w-3 h-3 text-white" />
            <span>1 Poin = Rp1</span>
          </div>
        </div>

        {/* Big Balance Number */}
        <div className="flex items-baseline gap-1.5 my-1">
          <span className="font-heading font-extrabold text-3xl sm:text-4xl tracking-tight">
            {user.points.toLocaleString('id-ID')}
          </span>
          <span className="text-xl font-bold text-white">Poin</span>
        </div>

        <p className="text-xs text-white/80 font-normal mb-5">
          Setara dengan Rp{user.points.toLocaleString('id-ID')}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenWithdraw}
            className="bg-white text-[#166527] hover:bg-gray-100 font-bold text-xs py-2.5 px-5 rounded-full transition-all shadow-xs active:scale-95 cursor-pointer"
          >
            Cairkan Poin
          </button>
          <button
            onClick={() => onNavigate('poin-saldo')}
            className="text-white hover:text-white/80 text-xs font-medium underline underline-offset-2 transition-colors cursor-pointer"
          >
            Lihat Detail Saldo
          </button>
        </div>
      </section>

      {/* 2. Stats 3-Card Layout matching Dashboard Screen.png */}
      <section className="space-y-2.5">
        {/* Row 1: 2 Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Card 1: Sampah Disetorkan */}
          <div className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80 flex flex-col justify-between">
            <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center mb-2.5 text-[#166527]">
              <RotateCw className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] text-[#707a6c] font-medium leading-tight">Sampah Disetorkan</p>
              <p className="font-heading font-extrabold text-lg text-[#1b1c1c] mt-0.5">
                {user.totalWeightKg.toLocaleString('id-ID', { minimumFractionDigits: 1 })}{' '}
                <span className="text-xs font-medium text-[#707a6c]">kg</span>
              </p>
            </div>
          </div>

          {/* Card 2: Poin Diperoleh */}
          <div className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80 flex flex-col justify-between">
            <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center mb-2.5 text-[#166527]">
              <Star className="w-4 h-4 fill-[#166527]" />
            </div>
            <div>
              <p className="text-[11px] text-[#707a6c] font-medium leading-tight">Poin Diperoleh</p>
              <p className="font-heading font-extrabold text-lg text-[#1b1c1c] mt-0.5">
                {user.totalPointsEarned.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: 1 Wide Card for Uang Dicairkan */}
        <div className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80 flex flex-col justify-between">
          <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center mb-2.5 text-[#166527]">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] text-[#707a6c] font-medium leading-tight">Uang Dicairkan</p>
            <p className="font-heading font-extrabold text-lg text-[#1b1c1c] mt-0.5">
              Rp{user.totalPointsWithdrawn.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </section>

      {/* 2.5. Imron AI Chat Interactive Banner */}
      <section 
        onClick={() => onNavigate('chat-ai')}
        className="bg-gradient-to-r from-[#0d631b] via-[#166527] to-[#1e7e34] rounded-3xl p-4.5 text-white shadow-[0_6px_20px_rgba(13,99,27,0.25)] relative overflow-hidden cursor-pointer hover:shadow-lg transition-all group active:scale-98"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl overflow-hidden ring-2 ring-white/40 shadow-sm group-hover:scale-105 transition-transform flex-shrink-0 bg-[#c9e7ca]">
              <img
                src={PAK_IMRON_PHOTO}
                alt="Pak Imron AI"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-base tracking-tight text-white">
                  Tanya Pak Imron (AI)
                </span>
                <span className="bg-[#c9e7ca] text-[#07200e] text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  Pakar
                </span>
              </div>
              <p className="text-xs text-white/90 mt-0.5">
                Tanya waktu penguraian & tips pilah sampah
              </p>
            </div>
          </div>
          
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0d631b] transition-colors flex-shrink-0">
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* 3. Quick Action 6-Icon Grid (2 rows x 3 cols) */}
      <section className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80">
        <div className="grid grid-cols-3 gap-y-4 gap-x-2">
          {quickActions.map((item) => (
            <button
              key={item.id}
              onClick={item.action}
              className="flex flex-col items-center gap-1.5 p-1 rounded-xl hover:bg-gray-50 transition-all cursor-pointer active:scale-95 text-center"
            >
              <div className="w-13 h-13 rounded-full bg-[#ecebe9] flex items-center justify-center text-[#40493d] shadow-2xs">
                {item.icon}
              </div>
              <span className="text-[11px] font-bold text-[#1b1c1c] leading-tight whitespace-pre-line">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Environmental Impact Banner */}
      <section className="bg-[#e9f7ea] rounded-2xl p-4 flex items-center gap-3.5 border border-[#d1f0d3]">
        <div className="w-9 h-9 rounded-full bg-[#c9e7ca] flex items-center justify-center flex-shrink-0 text-[#166527]">
          <TreePine className="w-5 h-5" />
        </div>
        <p className="text-xs text-[#2b312a] leading-relaxed">
          Kamu telah membantu mengelola <span className="font-bold text-[#166527]">12,5 kg</span> sampah bulan ini. Terus tingkatkan!
        </p>
      </section>

      {/* 5. Riwayat Terakhir */}
      <section className="space-y-2.5 pt-1">
        <h3 className="font-heading font-extrabold text-base text-[#1b1c1c] px-1">
          Riwayat Terakhir
        </h3>

        <div className="bg-white rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80 divide-y divide-gray-100 overflow-hidden">
          {/* Static exact list matching Dashboard Screen.png */}
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 flex-shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1b1c1c]">
                  Setoran Plastik
                </h4>
                <p className="text-[11px] text-[#707a6c]">
                  2,5 kg • Hari ini
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-[#166527]">
                +150 Poin
              </p>
              <p className="text-[10px] text-[#707a6c]">
                Rp150
              </p>
            </div>
          </div>

          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 flex-shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1b1c1c]">
                  Setoran Kertas
                </h4>
                <p className="text-[11px] text-[#707a6c]">
                  3 kg • Kemarin
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-[#166527]">
                +200 Poin
              </p>
              <p className="text-[10px] text-[#707a6c]">
                Rp200
              </p>
            </div>
          </div>

          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 flex-shrink-0">
                <RotateCw className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#1b1c1c]">
                  Pencairan Poin
                </h4>
                <p className="text-[11px] text-[#707a6c]">
                  Berhasil
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-[#dc2626]">
                -1.000 Poin
              </p>
              <p className="text-[10px] text-[#707a6c]">
                -Rp1.000
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => onNavigate('riwayat')}
          className="w-full py-3 bg-white border border-[#2e7d32] text-[#2e7d32] hover:bg-[#c9e7ca]/20 font-bold text-xs rounded-xl transition-all cursor-pointer text-center active:scale-98"
        >
          Lihat Semua Riwayat
        </button>
      </section>
    </div>
  );
};
