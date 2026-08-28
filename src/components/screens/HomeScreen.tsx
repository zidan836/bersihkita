import React from 'react';
import { 
  Landmark, 
  Calendar, 
  Layers, 
  GraduationCap, 
  Trash2, 
  Coins, 
  Sparkles, 
  TreePine, 
  ArrowUpRight, 
  Info,
  ArrowRight,
  Package,
  FileText,
  Banknote
} from 'lucide-react';
import { AppView, UserProfile, TransactionItem } from '../../types';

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
      title: 'Bank Sampah',
      icon: <Landmark className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('bank-sampah')
    },
    {
      id: 'jadwal',
      title: 'Jadwal Angkut',
      icon: <Calendar className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('jadwal')
    },
    {
      id: 'pilihan',
      title: 'Pilihan Sampah',
      icon: <Layers className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('edukasi')
    },
    {
      id: 'edukasi',
      title: 'Edukasi',
      icon: <GraduationCap className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('edukasi')
    },
    {
      id: 'tempat-sampah',
      title: 'Tempat Sampah',
      icon: <Trash2 className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('bank-sampah')
    },
    {
      id: 'poin-saldo',
      title: 'Poin & Saldo',
      icon: <Coins className="w-6 h-6 text-[#40493d] group-hover:text-[#0d631b]" />,
      action: () => onNavigate('poin-saldo')
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-24 md:pb-12 pt-2 sm:pt-4">
      {/* 1. Main Balance Card */}
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#127f26] via-[#0d631b] to-[#004d13] text-white shadow-[0_12px_36px_rgba(13,99,27,0.18)] relative overflow-hidden">
        {/* Soft decorative ambient circles */}
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-[#88d982]/20 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-semibold text-[#caffc2] uppercase tracking-wider block mb-1">
                Poin Saya
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-black text-3xl sm:text-4xl tracking-tight">
                  {user.points.toLocaleString('id-ID')}
                </span>
                <span className="text-lg text-white/80 font-medium">Poin</span>
              </div>
              <p className="text-xs sm:text-sm text-[#cbffc2] mt-1 font-medium">
                Setara dengan Rp{user.points.toLocaleString('id-ID')}
              </p>
            </div>

            {/* Badge: 1 Poin = Rp1 */}
            <div className="bg-white/15 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1.5 border border-white/20 text-xs text-white">
              <Info className="w-3.5 h-3.5 text-[#cbffc2]" />
              <span className="font-semibold text-[11px]">1 Poin = Rp1</span>
            </div>
          </div>

          {/* Actions on Balance Card */}
          <div className="flex flex-wrap gap-3 items-center">
            <button
              onClick={onOpenWithdraw}
              className="bg-white text-[#0d631b] hover:bg-[#f6f3f2] font-bold text-xs sm:text-sm py-2.5 px-6 rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#0d631b]" />
              <span>Cairkan Poin</span>
            </button>
            <button
              onClick={() => onNavigate('poin-saldo')}
              className="text-white/90 hover:text-white text-xs sm:text-sm font-medium underline underline-offset-4 py-2 px-3 transition-colors cursor-pointer"
            >
              Lihat Detail Saldo
            </button>
          </div>
        </div>
      </section>

      {/* 2. Stats Bento Grid */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col justify-between">
          <div className="w-9 h-9 rounded-full bg-[#c9e7ca] flex items-center justify-center mb-3">
            <Package className="w-5 h-5 text-[#0d631b]" />
          </div>
          <div>
            <p className="text-xs text-[#707a6c] font-medium leading-tight">Sampah Disetorkan</p>
            <p className="font-heading font-extrabold text-xl text-[#1b1c1c] mt-1">
              {user.totalWeightKg.toLocaleString('id-ID', { minimumFractionDigits: 1 })}{' '}
              <span className="text-xs font-normal text-[#707a6c]">kg</span>
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col justify-between">
          <div className="w-9 h-9 rounded-full bg-[#94f990]/30 flex items-center justify-center mb-3">
            <Coins className="w-5 h-5 text-[#006419]" />
          </div>
          <div>
            <p className="text-xs text-[#707a6c] font-medium leading-tight">Poin Diperoleh</p>
            <p className="font-heading font-extrabold text-xl text-[#1b1c1c] mt-1">
              {user.totalPointsEarned.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col justify-between col-span-2 md:col-span-1">
          <div className="w-9 h-9 rounded-full bg-[#2e7d32]/15 flex items-center justify-center mb-3">
            <Banknote className="w-5 h-5 text-[#2e7d32]" />
          </div>
          <div>
            <p className="text-xs text-[#707a6c] font-medium leading-tight">Uang Dicairkan</p>
            <p className="font-heading font-extrabold text-xl text-[#1b1c1c] mt-1">
              Rp{user.totalPointsWithdrawn.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Quick Action Grid (6 Icons) */}
      <section className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1]">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {quickActions.map((item) => (
            <button
              key={item.id}
              onClick={item.action}
              className="flex flex-col items-center gap-2 p-2.5 rounded-xl hover:bg-[#f6f3f2] transition-all group cursor-pointer active:scale-95"
            >
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#f0eded] group-hover:bg-[#c9e7ca] flex items-center justify-center transition-colors shadow-xs">
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-[#1b1c1c] text-center leading-tight">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Environmental Impact Banner */}
      <section className="bg-[#c9e7ca]/40 rounded-2xl p-4 sm:p-5 flex items-center gap-4 border border-[#c9e7ca] shadow-xs">
        <div className="w-11 h-11 rounded-full bg-[#2e7d32] flex items-center justify-center flex-shrink-0 text-white shadow-xs">
          <TreePine className="w-6 h-6" />
        </div>
        <p className="text-xs sm:text-sm text-[#1b1c1c] leading-relaxed">
          Kamu telah membantu mengelola <span className="font-bold text-[#0d631b]">12,5 kg</span> sampah bulan ini. Terus tingkatkan untuk lingkungan yang lebih asri!
        </p>
      </section>

      {/* 5. Riwayat Terakhir (Recent Activity) */}
      <section className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-heading font-extrabold text-lg text-[#1b1c1c]">
            Riwayat Terakhir
          </h3>
          <button
            onClick={() => onNavigate('riwayat')}
            className="text-xs font-bold text-[#0d631b] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Semua</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] divide-y divide-[#f0eded] overflow-hidden">
          {transactions.slice(0, 3).map((tx) => (
            <div
              key={tx.id}
              className="p-4 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  tx.points > 0 ? 'bg-[#c9e7ca] text-[#0d631b]' : 'bg-[#ffdad6] text-[#ba1a1a]'
                }`}>
                  {tx.type === 'setor' ? (
                    <Package className="w-5 h-5" />
                  ) : tx.type === 'pencairan' ? (
                    <Banknote className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#1b1c1c]">
                    {tx.title}
                  </h4>
                  <p className="text-[11px] text-[#707a6c]">
                    {tx.weightKg ? `${tx.weightKg} kg • ` : ''}{tx.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-xs sm:text-sm font-bold ${
                  tx.points > 0 ? 'text-[#0d631b]' : 'text-[#ba1a1a]'
                }`}>
                  {tx.points > 0 ? `+${tx.points.toLocaleString('id-ID')} Poin` : `${tx.points.toLocaleString('id-ID')} Poin`}
                </p>
                <p className="text-[11px] text-[#707a6c]">
                  {tx.valueRp > 0 ? `Rp${tx.valueRp.toLocaleString('id-ID')}` : `-Rp${Math.abs(tx.valueRp).toLocaleString('id-ID')}`}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => onNavigate('riwayat')}
          className="w-full py-3 bg-white border border-[#2e7d32] text-[#2e7d32] hover:bg-[#c9e7ca]/20 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-xs cursor-pointer text-center active:scale-98"
        >
          Lihat Semua Riwayat
        </button>
      </section>
    </div>
  );
};
