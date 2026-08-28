import React, { useState } from 'react';
import { 
  Sparkles, 
  Wallet, 
  TrendingUp, 
  Calendar, 
  Star, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft, 
  X, 
  CheckCircle2, 
  Building2, 
  Smartphone,
  ArrowRight,
  Gift
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile, TransactionItem, AppView } from '../../types';

interface PoinSaldoScreenProps {
  user: UserProfile;
  transactions: TransactionItem[];
  onNavigate: (view: AppView) => void;
  onWithdrawPoints: (amount: number, method: string, target: string) => void;
}

export const PoinSaldoScreen: React.FC<PoinSaldoScreenProps> = ({
  user,
  transactions,
  onNavigate,
  onWithdrawPoints
}) => {
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [withdrawStep, setWithdrawStep] = useState<'input' | 'confirm' | 'processing' | 'success'>('input');
  
  const [withdrawAmount, setWithdrawAmount] = useState<string>('5000');
  const [withdrawType, setWithdrawType] = useState<'ewallet' | 'bank'>('ewallet');
  const [provider, setProvider] = useState<string>('GoPay');
  const [targetNumber, setTargetNumber] = useState<string>('0812-3456-7890');

  const numAmount = parseInt(withdrawAmount, 10) || 0;
  const remainingPoints = user.points - numAmount;

  const handleOpenModal = () => {
    setWithdrawStep('input');
    setIsModalOpen(true);
  };

  const handleNextToConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (numAmount < 1000) {
      alert('Minimal penarikan adalah 1.000 Poin (Rp1.000).');
      return;
    }
    if (numAmount > user.points) {
      alert('Saldo poin Anda tidak mencukupi.');
      return;
    }
    setWithdrawStep('confirm');
  };

  const handleExecuteWithdraw = () => {
    setWithdrawStep('processing');
    setTimeout(() => {
      onWithdrawPoints(numAmount, `${provider} (${withdrawType === 'ewallet' ? 'E-Wallet' : 'Bank'})`, targetNumber);
      setWithdrawStep('success');
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // fallback
      }
    }, 1800);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setWithdrawStep('input');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* Title */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0d631b]">
          Poin & Saldo
        </h2>
        <p className="text-sm text-[#707a6c] mt-1">
          Kumpulkan poin dari setiap setoran sampah dan cairkan langsung menjadi saldo tunai.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Balance Hub (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-[#e5e2e1] text-center space-y-4">
            <span className="text-xs font-bold text-[#707a6c] uppercase tracking-wider block">
              TOTAL POIN AKTIF
            </span>

            <div className="flex items-baseline justify-center gap-2">
              <span className="font-heading font-black text-4xl sm:text-5xl text-[#0d631b]">
                {user.points.toLocaleString('id-ID')}
              </span>
            </div>

            <p className="text-sm text-[#707a6c] font-medium">
              Setara dengan <span className="font-bold text-[#1b1c1c]">Rp{user.points.toLocaleString('id-ID')}</span>
            </p>

            <button
              onClick={handleOpenModal}
              className="w-full sm:w-auto bg-[#0d631b] hover:bg-[#2e7d32] text-white font-bold text-sm py-3.5 px-8 rounded-full transition-all shadow-[0_4px_16px_rgba(13,99,27,0.2)] active:scale-98 cursor-pointer flex items-center justify-center gap-2 mx-auto"
            >
              <Wallet className="w-4 h-4" />
              <span>Cairkan Poin</span>
            </button>
          </div>

          {/* Stats Grid (4 items) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col items-center justify-center text-center">
              <TrendingUp className="w-5 h-5 text-[#0d631b] mb-2" />
              <span className="font-heading font-extrabold text-lg text-[#1b1c1c]">+250</span>
              <span className="text-[11px] text-[#707a6c] font-semibold mt-0.5">Hari Ini</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col items-center justify-center text-center">
              <Calendar className="w-5 h-5 text-[#0d631b] mb-2" />
              <span className="font-heading font-extrabold text-lg text-[#1b1c1c]">+1.400</span>
              <span className="text-[11px] text-[#707a6c] font-semibold mt-0.5">Minggu Ini</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col items-center justify-center text-center">
              <Star className="w-5 h-5 text-[#ffc107] mb-2 fill-[#ffc107]" />
              <span className="font-heading font-extrabold text-lg text-[#1b1c1c]">
                {user.totalPointsEarned.toLocaleString('id-ID')}
              </span>
              <span className="text-[11px] text-[#707a6c] font-semibold mt-0.5">Total Didapat</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col items-center justify-center text-center">
              <CreditCard className="w-5 h-5 text-[#ba1a1a] mb-2" />
              <span className="font-heading font-extrabold text-lg text-[#1b1c1c]">
                {user.totalPointsWithdrawn.toLocaleString('id-ID')}
              </span>
              <span className="text-[11px] text-[#707a6c] font-semibold mt-0.5">Total Dicairkan</span>
            </div>
          </div>

          {/* Riwayat Transaksi Box */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] space-y-4">
            <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">
              Riwayat Transaksi
            </h3>

            <div className="divide-y divide-[#f0eded]">
              {transactions.slice(0, 4).map((tx) => (
                <div key={tx.id} className="py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        tx.points > 0 ? 'bg-[#c9e7ca] text-[#0d631b]' : 'bg-[#ffdad6] text-[#ba1a1a]'
                      }`}
                    >
                      {tx.points > 0 ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#1b1c1c]">{tx.title}</p>
                      <p className="text-[11px] text-[#707a6c]">{tx.date}</p>
                    </div>
                  </div>

                  <span
                    className={`font-heading font-extrabold text-sm ${
                      tx.points > 0 ? 'text-[#0d631b]' : 'text-[#ba1a1a]'
                    }`}
                  >
                    {tx.points > 0 ? `+${tx.points.toLocaleString('id-ID')}` : tx.points.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('riwayat')}
              className="w-full py-2.5 text-xs font-bold text-[#0d631b] hover:bg-[#f6f3f2] rounded-xl transition-colors cursor-pointer text-center"
            >
              Lihat Semua Riwayat
            </button>
          </div>
        </div>

        {/* Right Column: Promo Banner (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-[#0d631b] to-[#004d13] text-white rounded-3xl p-6 shadow-md relative overflow-hidden space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Gift className="w-6 h-6 text-[#cbffc2]" />
            </div>
            <h3 className="font-heading font-black text-xl text-white">
              Tukar Poin Lebih Untung!
            </h3>
            <p className="text-xs sm:text-sm text-[#cbffc2] leading-relaxed">
              Dapatkan diskon khusus hingga 25% di supermarket dan merchant partner ramah lingkungan bulan ini dengan menukar poin saldo Anda.
            </p>
            <button
              onClick={() => alert('Voucher merchant partner akan segera aktif di versi promo mendatang!')}
              className="bg-white text-[#0d631b] hover:bg-[#f6f3f2] font-bold text-xs py-2.5 px-5 rounded-full transition-colors cursor-pointer"
            >
              Lihat Promo Voucher
            </button>
          </div>
        </div>
      </div>

      {/* WITHDRAWAL MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-5 animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">
                {withdrawStep === 'input' && 'Cairkan Poin'}
                {withdrawStep === 'confirm' && 'Konfirmasi Pencairan'}
                {withdrawStep === 'processing' && 'Memproses Pencairan'}
                {withdrawStep === 'success' && 'Pencairan Berhasil'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STEP 1: INPUT */}
            {withdrawStep === 'input' && (
              <form onSubmit={handleNextToConfirm} className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <label className="text-[#1b1c1c]">Jumlah Poin</label>
                    <span className="text-[#0d631b]">Saldo: {user.points.toLocaleString('id-ID')} Poin</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      min={1000}
                      max={user.points}
                      step={500}
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-3 pl-4 pr-16 text-base font-bold text-[#1b1c1c] outline-none focus:bg-white focus:border-[#0d631b]"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#707a6c]">
                      Poin
                    </span>
                  </div>
                </div>

                <div className="bg-[#f6f3f2] rounded-xl p-3.5 flex justify-between items-center text-xs">
                  <span className="text-[#707a6c]">Nilai Tukar (1:1)</span>
                  <span className="font-heading font-extrabold text-[#0d631b] text-base">
                    Rp{numAmount.toLocaleString('id-ID')}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1b1c1c] mb-2">
                    Metode Pencairan
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setWithdrawType('ewallet');
                        setProvider('GoPay');
                      }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        withdrawType === 'ewallet'
                          ? 'bg-[#c9e7ca]/40 border-[#0d631b] ring-1 ring-[#0d631b]'
                          : 'bg-white border-[#e5e2e1] hover:bg-[#f6f3f2]'
                      }`}
                    >
                      <Smartphone className="w-5 h-5 text-[#0d631b]" />
                      <span className="text-xs font-bold text-[#1b1c1c]">E-Wallet</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setWithdrawType('bank');
                        setProvider('Bank BCA');
                      }}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                        withdrawType === 'bank'
                          ? 'bg-[#c9e7ca]/40 border-[#0d631b] ring-1 ring-[#0d631b]'
                          : 'bg-white border-[#e5e2e1] hover:bg-[#f6f3f2]'
                      }`}
                    >
                      <Building2 className="w-5 h-5 text-[#0d631b]" />
                      <span className="text-xs font-bold text-[#1b1c1c]">Transfer Bank</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1b1c1c] mb-1.5">
                    Pilih Provider / Bank
                  </label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-2.5 px-3 text-xs sm:text-sm font-semibold text-[#1b1c1c] outline-none focus:bg-white focus:border-[#0d631b]"
                  >
                    {withdrawType === 'ewallet' ? (
                      <>
                        <option value="GoPay">GoPay</option>
                        <option value="OVO">OVO</option>
                        <option value="DANA">DANA</option>
                        <option value="ShopeePay">ShopeePay</option>
                      </>
                    ) : (
                      <>
                        <option value="Bank BCA">Bank BCA</option>
                        <option value="Bank Mandiri">Bank Mandiri</option>
                        <option value="Bank BRI">Bank BRI</option>
                        <option value="Bank BNI">Bank BNI</option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1b1c1c] mb-1.5">
                    Nomor Rekening / No. HP
                  </label>
                  <input
                    type="text"
                    required
                    value={targetNumber}
                    onChange={(e) => setTargetNumber(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-2.5 px-3 text-xs sm:text-sm font-semibold text-[#1b1c1c] outline-none focus:bg-white focus:border-[#0d631b]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0d631b] hover:bg-[#2e7d32] text-white font-bold text-sm py-3.5 rounded-full transition-all shadow-sm active:scale-98 cursor-pointer mt-4"
                >
                  Lanjut ke Konfirmasi
                </button>
              </form>
            )}

            {/* STEP 2: CONFIRM */}
            {withdrawStep === 'confirm' && (
              <div className="space-y-4">
                <div className="bg-[#f6f3f2] rounded-2xl p-4 space-y-2.5 text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
                    <span className="text-[#707a6c]">Jumlah Pencairan</span>
                    <span className="font-bold text-[#1b1c1c]">{numAmount.toLocaleString('id-ID')} Poin</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
                    <span className="text-[#707a6c]">Dana Diterima</span>
                    <span className="font-heading font-extrabold text-base text-[#0d631b]">
                      Rp{numAmount.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
                    <span className="text-[#707a6c]">Metode & Rekening</span>
                    <span className="font-bold text-[#1b1c1c]">{provider} • {targetNumber}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[#707a6c]">Sisa Poin Nanti</span>
                    <span className="font-bold text-[#1b1c1c]">{remainingPoints.toLocaleString('id-ID')} Poin</span>
                  </div>
                </div>

                <button
                  onClick={handleExecuteWithdraw}
                  className="w-full bg-[#0d631b] hover:bg-[#2e7d32] text-white font-bold text-sm py-3.5 rounded-full transition-all shadow-sm active:scale-98 cursor-pointer"
                >
                  Konfirmasi Pencairan
                </button>

                <button
                  onClick={() => setWithdrawStep('input')}
                  className="w-full bg-transparent text-[#0d631b] font-bold text-xs py-2 hover:underline cursor-pointer"
                >
                  Kembali & Edit
                </button>
              </div>
            )}

            {/* STEP 3: PROCESSING */}
            {withdrawStep === 'processing' && (
              <div className="py-8 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 border-4 border-[#c9e7ca] border-t-[#0d631b] rounded-full animate-spin"></div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-[#1b1c1c]">Pencairan Diproses</h4>
                  <p className="text-xs text-[#707a6c] mt-1">
                    Mohon tunggu sebentar, sistem sedang mentransfer dana ke {provider}...
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4: SUCCESS */}
            {withdrawStep === 'success' && (
              <div className="py-4 flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-[#c9e7ca] text-[#0d631b] rounded-full flex items-center justify-center shadow-lg ring-4 ring-[#c9e7ca]/40">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-2xl text-[#0d631b]">Pencairan Berhasil!</h4>
                  <p className="text-xs text-[#707a6c] mt-1">
                    {numAmount.toLocaleString('id-ID')} Poin → <span className="font-bold text-[#1b1c1c]">Rp{numAmount.toLocaleString('id-ID')}</span> berhasil dikirim ke {provider} ({targetNumber}).
                  </p>
                </div>

                <div className="w-full flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => {
                      handleCloseModal();
                      onNavigate('riwayat');
                    }}
                    className="w-full bg-[#0d631b] text-white font-bold text-sm py-3.5 rounded-full hover:bg-[#2e7d32] transition-colors cursor-pointer shadow-sm"
                  >
                    Lihat Riwayat Transaksi
                  </button>
                  <button
                    onClick={handleCloseModal}
                    className="w-full bg-white border border-[#0d631b] text-[#0d631b] font-bold text-xs py-2.5 rounded-full hover:bg-[#f6f3f2] transition-colors cursor-pointer"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
