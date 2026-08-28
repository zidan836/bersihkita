import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Filter, 
  Bell, 
  CheckCircle, 
  X, 
  Sparkles, 
  ArrowRight,
  Truck,
  Leaf,
  Layers,
  Check
} from 'lucide-react';
import { ScheduleItem, AppView } from '../../types';
import { INITIAL_SCHEDULES } from '../../data/mockData';

interface JadwalScreenProps {
  onNavigate: (view: AppView) => void;
}

export const JadwalScreen: React.FC<JadwalScreenProps> = ({ onNavigate }) => {
  const [schedules, setSchedules] = useState<ScheduleItem[]>(INITIAL_SCHEDULES);
  const [filterWilayah, setFilterWilayah] = useState('Semua');
  const [filterRtRw, setFilterRtRw] = useState('RT 03 / RW 02');
  const [filterHari, setFilterHari] = useState('Semua');

  // Modals & toast states
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleItem | null>(null);
  const [confirmingSchedule, setConfirmingSchedule] = useState<ScheduleItem | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('Pengingat berhasil diaktifkan');

  // Apply filters
  const filteredSchedules = schedules.filter((sch) => {
    const matchWilayah = filterWilayah === 'Semua' ? true : sch.district === filterWilayah;
    const matchRtRw = filterRtRw === 'Semua' ? true : sch.rtrw === filterRtRw;
    const matchHari = filterHari === 'Semua' ? true : sch.day === filterHari;
    return matchWilayah && matchRtRw && matchHari;
  });

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleToggleReminder = (id: string, newStatus: boolean) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isReminderActive: newStatus } : s))
    );
    if (selectedSchedule && selectedSchedule.id === id) {
      setSelectedSchedule({ ...selectedSchedule, isReminderActive: newStatus });
    }
    triggerToast(newStatus ? 'Pengingat berhasil diaktifkan' : 'Pengingat dinonaktifkan');
  };

  const handleConfirmActivate = () => {
    if (confirmingSchedule) {
      handleToggleReminder(confirmingSchedule.id, true);
      setConfirmingSchedule(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* Page Title */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1b1c1c]">
          Jadwal Pengangkutan
        </h2>
        <p className="text-sm text-[#707a6c] mt-1">
          Pantau jadwal pengangkutan sampah di wilayah Anda dan aktifkan pengingat agar tidak terlewat.
        </p>
      </div>

      {/* Filter Section */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-[#707a6c] mb-1.5">
              Wilayah
            </label>
            <select
              value={filterWilayah}
              onChange={(e) => setFilterWilayah(e.target.value)}
              className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-2.5 px-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b] transition-all cursor-pointer"
            >
              <option value="Semua">Semua Wilayah</option>
              <option value="Kec. Sukasari">Kec. Sukasari</option>
              <option value="Kec. Andir">Kec. Andir</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#707a6c] mb-1.5">
              RT / RW
            </label>
            <select
              value={filterRtRw}
              onChange={(e) => setFilterRtRw(e.target.value)}
              className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-2.5 px-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b] transition-all cursor-pointer"
            >
              <option value="Semua">Semua RT/RW</option>
              <option value="RT 03 / RW 02">RT 03 / RW 02</option>
              <option value="RT 01 / RW 04">RT 01 / RW 04</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#707a6c] mb-1.5">
              Hari
            </label>
            <select
              value={filterHari}
              onChange={(e) => setFilterHari(e.target.value)}
              className="w-full bg-[#f6f3f2] border border-transparent rounded-xl py-2.5 px-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b] transition-all cursor-pointer"
            >
              <option value="Semua">Semua Hari</option>
              <option value="Senin">Senin</option>
              <option value="Rabu">Rabu</option>
              <option value="Jumat">Jumat</option>
            </select>
          </div>

          <div>
            <button
              onClick={() => triggerToast('Filter jadwal berhasil diterapkan')}
              className="w-full bg-[#0d631b] hover:bg-[#2e7d32] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Filter className="w-4 h-4" />
              <span>Terapkan</span>
            </button>
          </div>
        </div>
      </section>

      {/* Grid: Timeline Left, Tips Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Timeline List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative pl-6 border-l-2 border-[#c9e7ca] ml-3 space-y-6">
            {filteredSchedules.map((sch) => (
              <div key={sch.id} className="relative">
                {/* Timeline dot node */}
                <div
                  className={`absolute -left-[31px] top-4 w-4 h-4 rounded-full border-4 border-white ${
                    sch.isReminderActive ? 'bg-[#0d631b] ring-2 ring-[#0d631b]' : 'bg-[#0d631b]'
                  }`}
                />

                <div className="bg-white rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] hover:border-[#0d631b]/30 transition-all space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-[#1b1c1c]">
                        {sch.date}
                      </h3>
                      <div className="flex items-center gap-1.5 text-[#0d631b] text-xs font-semibold mt-0.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{sch.time}</span>
                      </div>
                    </div>
                    <span className="bg-[#fff9c4] text-[#f57f17] px-3 py-1 rounded-full text-[11px] font-bold">
                      {sch.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#f6f3f2] text-[#40493d] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border border-[#e5e2e1]">
                      <Layers className="w-3.5 h-3.5 text-[#0d631b]" />
                      <span>{sch.category}</span>
                    </span>
                    <span className="bg-[#f6f3f2] text-[#40493d] px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 border border-[#e5e2e1]">
                      <MapPin className="w-3.5 h-3.5 text-[#0d631b]" />
                      <span>{sch.rtrw}</span>
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-[#f0eded]">
                    <button
                      onClick={() => setSelectedSchedule(sch)}
                      className="text-xs font-bold text-[#0d631b] hover:underline cursor-pointer"
                    >
                      Lihat Detail
                    </button>

                    {sch.isReminderActive ? (
                      <button
                        onClick={() => handleToggleReminder(sch.id, false)}
                        className="bg-[#c9e7ca] text-[#002204] px-4 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer hover:bg-[#a3f69c]"
                      >
                        <Check className="w-3.5 h-3.5 text-[#0d631b]" />
                        <span>Pengingat Aktif</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setConfirmingSchedule(sch)}
                        className="bg-white border border-[#0d631b] text-[#0d631b] hover:bg-[#c9e7ca]/20 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>Aktifkan Pengingat</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredSchedules.length === 0 && (
              <div className="bg-white rounded-2xl p-8 text-center text-[#707a6c] border border-[#e5e2e1]">
                Tidak ada jadwal yang cocok dengan filter yang dipilih.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Tips Card (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#c9e7ca]/50 rounded-2xl p-6 shadow-xs border border-[#c9e7ca] relative overflow-hidden space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#0d631b] text-white flex items-center justify-center shadow-xs">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-[#002204]">
              Pilah Sampahmu!
            </h3>
            <p className="text-xs sm:text-sm text-[#334d37] leading-relaxed">
              Pastikan sampah sudah terpilah rapi sesuai kategori sebelum jadwal pengangkutan tiba untuk mempermudah petugas dan mendapatkan poin maksimal.
            </p>
            <button
              onClick={() => onNavigate('edukasi')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0d631b] hover:underline pt-1 cursor-pointer"
            >
              <span>Panduan Pemilahan Lengkap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedSchedule && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">Detail Jadwal</h3>
              <button
                onClick={() => setSelectedSchedule(null)}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center space-y-1">
              <div className="w-14 h-14 bg-[#c9e7ca] text-[#0d631b] rounded-full flex items-center justify-center mx-auto mb-2 shadow-xs">
                <Truck className="w-7 h-7" />
              </div>
              <h4 className="font-heading font-extrabold text-xl text-[#1b1c1c]">
                {selectedSchedule.date}
              </h4>
              <p className="text-xs font-semibold text-[#0d631b]">{selectedSchedule.time}</p>
            </div>

            <div className="bg-[#f6f3f2] rounded-2xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#707a6c]">Kategori Sampah</span>
                <span className="font-bold text-[#1b1c1c]">{selectedSchedule.category}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#707a6c]">Lokasi Wilayah</span>
                <span className="font-bold text-[#1b1c1c]">{selectedSchedule.rtrw}, {selectedSchedule.district}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#707a6c]">Petugas Pengangkut</span>
                <span className="font-bold text-[#1b1c1c]">{selectedSchedule.officer}</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-white border border-[#e5e2e1] rounded-2xl">
              <div>
                <h5 className="text-xs font-bold text-[#1b1c1c]">Pengingat Jadwal</h5>
                <p className="text-[11px] text-[#707a6c]">Notifikasi 30 menit sebelum pengangkutan.</p>
              </div>
              <input
                type="checkbox"
                checked={selectedSchedule.isReminderActive || false}
                onChange={(e) => handleToggleReminder(selectedSchedule.id, e.target.checked)}
                className="w-5 h-5 text-[#0d631b] rounded focus:ring-[#0d631b] cursor-pointer"
              />
            </div>

            <button
              onClick={() => setSelectedSchedule(null)}
              className="w-full bg-[#0d631b] text-white font-bold text-sm py-3 rounded-full hover:bg-[#2e7d32] transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmingSchedule && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-[#e5e2e1] text-center space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-16 h-16 bg-[#fff9c4] text-[#f57f17] rounded-full flex items-center justify-center mx-auto shadow-xs">
              <Bell className="w-8 h-8" />
            </div>

            <h3 className="font-heading font-extrabold text-xl text-[#1b1c1c]">
              Aktifkan Pengingat?
            </h3>
            <p className="text-xs text-[#707a6c] leading-relaxed">
              Anda akan menerima notifikasi pengingat 30 menit sebelum jadwal pengangkutan{' '}
              <span className="font-semibold text-[#1b1c1c]">{confirmingSchedule.date} ({confirmingSchedule.time})</span>.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setConfirmingSchedule(null)}
                className="flex-1 bg-white border border-[#e5e2e1] text-[#1b1c1c] hover:bg-[#f0eded] py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmActivate}
                className="flex-1 bg-[#0d631b] text-white hover:bg-[#2e7d32] py-2.5 rounded-xl font-bold text-xs transition-colors shadow-xs cursor-pointer"
              >
                Aktifkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {showToast && (
        <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 bg-[#002204] text-[#a3f69c] px-5 py-2.5 rounded-full shadow-2xl font-semibold text-xs flex items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle className="w-4 h-4 text-[#a3f69c]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
