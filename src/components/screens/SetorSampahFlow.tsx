import React, { useState } from 'react';
import { 
  Store, 
  Truck, 
  ChevronRight, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText, 
  CheckCircle2, 
  Info, 
  Sparkles,
  ArrowRight,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WasteCategoryType, AppView, BankSampah } from '../../types';
import { WASTE_CATEGORIES, INITIAL_BANK_SAMPAH } from '../../data/mockData';

interface SetorSampahFlowProps {
  initialCategory: WasteCategoryType;
  initialWeight: number;
  onNavigate: (view: AppView) => void;
  onCompleteDeposit: (points: number, weightKg: number, category: string, method: string) => void;
  currentBalance: number;
}

type SetorStep = 'selection' | 'form' | 'confirmation' | 'status' | 'success';

export const SetorSampahFlow: React.FC<SetorSampahFlowProps> = ({
  initialCategory,
  initialWeight,
  onNavigate,
  onCompleteDeposit,
  currentBalance
}) => {
  const [step, setStep] = useState<SetorStep>('selection');
  const [method, setMethod] = useState<'bank' | 'pickup'>('bank');
  
  // Form fields
  const [selectedCategory, setSelectedCategory] = useState<string>(
    WASTE_CATEGORIES.find((c) => c.id === initialCategory)?.name || 'Plastik'
  );
  const [weightKg, setWeightKg] = useState<number>(initialWeight || 2.5);
  const [address, setAddress] = useState<string>('Jl. Terusan Gegerkalong No. 18, RT 03/RW 02, Kec. Sukasari');
  const [pickupDate, setPickupDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState<string>('09:00');
  const [notes, setNotes] = useState<string>('Titip di pos satpam depan');
  const [selectedBankSampah, setSelectedBankSampah] = useState<string>('Bank Sampah Gedawang Asri');

  // Calculate points
  const matchedCat = WASTE_CATEGORIES.find((c) => c.name.toLowerCase() === selectedCategory.toLowerCase()) || WASTE_CATEGORIES[2];
  const pointsEarned = Math.round((matchedCat.pointsPerKg || 100) * weightKg);

  const handleSelectMethod = (chosenMethod: 'bank' | 'pickup') => {
    setMethod(chosenMethod);
    setStep('form');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmation');
  };

  const handleConfirm = () => {
    setStep('status');
  };

  const handleSimulateFinish = () => {
    onCompleteDeposit(pointsEarned, weightKg, selectedCategory, method === 'pickup' ? 'Jemput Sampah' : 'Setor Bank Sampah');
    setStep('success');
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* STEP 1: METHOD SELECTION */}
      {step === 'selection' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('edukasi')}
              className="p-2 rounded-full hover:bg-[#f0eded] text-[#1b1c1c] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
                Pilih Metode Setor
              </h2>
              <p className="text-sm text-[#707a6c]">
                Bagaimana Anda ingin menyetorkan sampah?
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Option 1: Setor ke Bank Sampah */}
            <button
              onClick={() => handleSelectMethod('bank')}
              className="w-full text-left bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-all border border-[#e5e2e1] hover:border-[#0d631b] group cursor-pointer active:scale-98"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#c9e7ca] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d631b] transition-colors">
                  <Store className="w-7 h-7 text-[#002204] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-lg text-[#0d631b] mb-1">
                    Setor ke Bank Sampah
                  </h3>
                  <p className="text-xs sm:text-sm text-[#707a6c] leading-relaxed">
                    Bawa langsung sampah Anda ke bank sampah terdekat untuk ditimbang dan dicairkan.
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#707a6c] self-center group-hover:text-[#0d631b]" />
              </div>
            </button>

            {/* Option 2: Jemput Sampah */}
            <button
              onClick={() => handleSelectMethod('pickup')}
              className="w-full text-left bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-md transition-all border border-[#e5e2e1] hover:border-[#0d631b] group cursor-pointer active:scale-98"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#c9e7ca] flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d631b] transition-colors">
                  <Truck className="w-7 h-7 text-[#002204] group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-lg text-[#0d631b] mb-1">
                    Jemput Sampah (Pick-up)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#707a6c] leading-relaxed">
                    Petugas kami akan datang langsung menjemput sampah ke alamat lokasi Anda sesuai jadwal.
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#707a6c] self-center group-hover:text-[#0d631b]" />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: FORM DETAIL */}
      {step === 'form' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setStep('selection')}
              className="p-2 rounded-full hover:bg-[#f0eded] text-[#1b1c1c] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
              {method === 'pickup' ? 'Detail Penjemputan' : 'Detail Setor Mandiri'}
            </h2>
          </div>

          <form onSubmit={handleFormSubmit} className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] space-y-4">
            {method === 'pickup' ? (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1b1c1c]">
                  Alamat Penjemputan
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Masukkan alamat lengkap penjemputan..."
                  className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
                />
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1b1c1c]">
                  Pilih Bank Sampah Tujuan
                </label>
                <select
                  value={selectedBankSampah}
                  onChange={(e) => setSelectedBankSampah(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
                >
                  {INITIAL_BANK_SAMPAH.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name} ({b.distance}) - {b.address}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1b1c1c]">
                  Tanggal
                </label>
                <input
                  type="date"
                  required
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#1b1c1c]">
                  Waktu
                </label>
                <input
                  type="time"
                  required
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1b1c1c]">
                Jenis Sampah Dominan
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
              >
                {WASTE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name} ({c.contoh})
                  </option>
                ))}
                <option value="Campuran">Campuran Terpilah</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1b1c1c]">
                Estimasi Berat (Kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.5"
                max="100"
                required
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value) || 1)}
                className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1b1c1c]">
                Catatan (Opsional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Titip di pos satpam / pagar hijau"
                className="w-full bg-[#f5f5f5] border border-transparent focus:border-[#0d631b] focus:bg-white rounded-xl p-3 text-sm text-[#1b1c1c] outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0d631b] hover:bg-[#2e7d32] text-white rounded-full py-3.5 mt-4 font-bold text-sm transition-all shadow-[0_4px_16px_rgba(13,99,27,0.2)] active:scale-98 cursor-pointer"
            >
              Lanjutkan
            </button>
          </form>
        </div>
      )}

      {/* STEP 3: CONFIRMATION */}
      {step === 'confirmation' && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setStep('form')}
              className="p-2 rounded-full hover:bg-[#f0eded] text-[#1b1c1c] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
              Konfirmasi Setoran
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] space-y-4">
            <div className="pb-4 border-b border-[#e5e2e1]">
              <p className="text-xs text-[#707a6c] mb-0.5">Tujuan / Metode</p>
              <p className="font-heading font-bold text-lg text-[#1b1c1c]">
                {method === 'pickup' ? 'Jemput ke Alamat Rumah' : selectedBankSampah}
              </p>
              {method === 'pickup' && (
                <p className="text-xs text-[#707a6c] mt-1">{address}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#e5e2e1]">
              <div>
                <p className="text-xs text-[#707a6c] mb-0.5">Jenis Sampah</p>
                <p className="font-bold text-sm text-[#1b1c1c]">{selectedCategory}</p>
              </div>
              <div>
                <p className="text-xs text-[#707a6c] mb-0.5">Estimasi Berat</p>
                <p className="font-bold text-sm text-[#1b1c1c]">~ {weightKg.toFixed(1)} Kg</p>
              </div>
            </div>

            <div className="bg-[#f5f5f5] rounded-xl p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#707a6c]">Estimasi Poin</span>
                <span className="font-heading font-extrabold text-base text-[#0d631b]">
                  +{pointsEarned.toLocaleString('id-ID')} Poin
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#707a6c]">Estimasi Nilai</span>
                <span className="font-bold text-sm text-[#1b1c1c]">
                  Rp{pointsEarned.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="mt-2 pt-2 border-t border-[#e5e2e1] flex items-center gap-1.5 text-[11px] text-[#707a6c]">
                <Info className="w-3.5 h-3.5 text-[#0d631b]" />
                <span>Aturan: 1 Poin = Rp1</span>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              className="w-full bg-[#0d631b] hover:bg-[#2e7d32] text-white rounded-full py-3.5 mt-2 font-bold text-sm transition-all shadow-[0_4px_16px_rgba(13,99,27,0.2)] active:scale-98 cursor-pointer"
            >
              Konfirmasi Setoran
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: STATUS (TIMELINE) */}
      {step === 'status' && (
        <div className="space-y-6">
          <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
            Status Setoran
          </h2>

          <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1]">
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#fff9c4] flex items-center justify-center text-[#f57f17]">
                <Clock className="w-6 h-6 animate-spin" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">
                  Setoran Diproses
                </h3>
                <span className="inline-block mt-0.5 bg-[#fff9c4] text-[#f57f17] px-3 py-0.5 rounded-full text-xs font-bold">
                  Menunggu penimbangan
                </span>
              </div>
            </div>

            {/* Stepper Timeline */}
            <div className="relative pl-6 border-l-2 border-[#c9e7ca] ml-4 space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] bg-[#0d631b] w-4 h-4 rounded-full border-4 border-white"></div>
                <p className="text-xs font-bold text-[#1b1c1c]">Request dibuat</p>
                <p className="text-[11px] text-[#707a6c]">Hari ini, 10:00 WIB</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-[#0d631b] w-4 h-4 rounded-full border-4 border-white"></div>
                <p className="text-xs font-bold text-[#1b1c1c]">Sampah diterima petugas</p>
                <p className="text-[11px] text-[#707a6c]">Proses verifikasi fisik</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-[#e5e2e1] w-4 h-4 rounded-full border-4 border-white"></div>
                <p className="text-xs font-medium text-[#707a6c]">Proses penimbangan</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] bg-[#e5e2e1] w-4 h-4 rounded-full border-4 border-white"></div>
                <p className="text-xs font-medium text-[#707a6c]">Poin ditambahkan ke saldo</p>
              </div>
            </div>

            {/* Simulated instant completion trigger */}
            <div className="mt-8 pt-4 border-t border-[#e5e2e1]">
              <button
                onClick={handleSimulateFinish}
                className="w-full bg-[#c9e7ca] text-[#002204] hover:bg-[#a3f69c] font-bold text-xs sm:text-sm py-3 rounded-full transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Simulasi Selesai Penimbangan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: SUCCESS */}
      {step === 'success' && (
        <div className="text-center pt-4 space-y-6">
          <div className="w-24 h-24 mx-auto bg-[#c9e7ca] text-[#0d631b] rounded-full flex items-center justify-center shadow-lg ring-8 ring-[#c9e7ca]/40 animate-bounce">
            <CheckCircle2 className="w-14 h-14" />
          </div>

          <div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-[#0d631b] mb-1.5">
              Setoran Berhasil!
            </h2>
            <p className="text-sm text-[#707a6c] max-w-sm mx-auto leading-relaxed">
              Terima kasih telah berkontribusi untuk lingkungan yang lebih bersih dan berkelanjutan.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] text-left max-w-sm mx-auto space-y-4">
            <p className="text-xs text-[#707a6c] text-center font-semibold uppercase tracking-wider">
              Poin Didapatkan
            </p>
            <p className="font-heading font-black text-4xl text-[#0d631b] text-center">
              +{pointsEarned.toLocaleString('id-ID')}
            </p>
            <div className="flex justify-between items-center pt-4 border-t border-[#e5e2e1] text-xs sm:text-sm">
              <span className="text-[#707a6c]">Total Saldo Sekarang</span>
              <span className="font-heading font-bold text-[#1b1c1c]">
                {(currentBalance + pointsEarned).toLocaleString('id-ID')} Poin
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 max-w-sm mx-auto">
            <button
              onClick={() => onNavigate('poin-saldo')}
              className="w-full bg-[#0d631b] text-white hover:bg-[#2e7d32] font-bold text-sm py-3.5 rounded-full transition-all shadow-md active:scale-98 cursor-pointer"
            >
              Lihat Saldo Saya
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="w-full bg-white border-2 border-[#0d631b] text-[#0d631b] hover:bg-[#f6f3f2] font-bold text-sm py-3 rounded-full transition-all active:scale-98 cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
