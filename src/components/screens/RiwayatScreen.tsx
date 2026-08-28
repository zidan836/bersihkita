import React, { useState } from 'react';
import { 
  ArrowDownLeft, 
  ArrowUpRight, 
  Package, 
  Banknote, 
  FileText, 
  Filter, 
  Calendar, 
  X, 
  CheckCircle2, 
  BarChart3, 
  Leaf, 
  Receipt
} from 'lucide-react';
import { TransactionItem, AppView } from '../../types';

interface RiwayatScreenProps {
  transactions: TransactionItem[];
  onNavigate: (view: AppView) => void;
}

export const RiwayatScreen: React.FC<RiwayatScreenProps> = ({ transactions, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'semua' | 'setor' | 'pencairan' | 'laporan'>('semua');
  const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);

  const filteredTransactions = transactions.filter((tx) => {
    if (activeTab === 'semua') return true;
    if (activeTab === 'setor') return tx.type === 'setor';
    if (activeTab === 'pencairan') return tx.type === 'pencairan';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* Title */}
      <div>
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1b1c1c]">
          Riwayat Aktivitas
        </h2>
        <p className="text-sm text-[#707a6c] mt-1">
          Daftar lengkap setoran sampah, perolehan poin, dan riwayat pencairan saldo Anda.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-[#e5e2e1] pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('semua')}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'semua'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f6f3f2]'
          }`}
        >
          Semua ({transactions.length})
        </button>

        <button
          onClick={() => setActiveTab('setor')}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'setor'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f6f3f2]'
          }`}
        >
          Setoran Sampah
        </button>

        <button
          onClick={() => setActiveTab('pencairan')}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'pencairan'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f6f3f2]'
          }`}
        >
          Pencairan Saldo
        </button>

        <button
          onClick={() => setActiveTab('laporan')}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
            activeTab === 'laporan'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f6f3f2]'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Laporan Saya</span>
        </button>
      </div>

      {/* VIEW: LAPORAN ANALYTICS TAB */}
      {activeTab === 'laporan' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-[#e5e2e1] shadow-xs">
              <span className="text-xs text-[#707a6c] font-semibold">Total Sampah Didaur Ulang</span>
              <p className="font-heading font-extrabold text-2xl text-[#0d631b] mt-1">12,5 Kg</p>
              <p className="text-[11px] text-[#707a6c] mt-1">🌿 Mencegah 31,2 kg emisi CO2</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#e5e2e1] shadow-xs">
              <span className="text-xs text-[#707a6c] font-semibold">Kategori Terbanyak</span>
              <p className="font-heading font-extrabold text-2xl text-[#1b1c1c] mt-1">Plastik (6,5 kg)</p>
              <p className="text-[11px] text-[#707a6c] mt-1">52% dari total setoran Anda</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-[#e5e2e1] shadow-xs">
              <span className="text-xs text-[#707a6c] font-semibold">Total Pendapatan</span>
              <p className="font-heading font-extrabold text-2xl text-[#0d631b] mt-1">Rp12.500</p>
              <p className="text-[11px] text-[#707a6c] mt-1">Dari 4x setoran sukses</p>
            </div>
          </div>

          {/* Simple breakdown bar */}
          <div className="bg-white rounded-2xl p-6 border border-[#e5e2e1] shadow-xs space-y-4">
            <h3 className="font-heading font-bold text-base text-[#1b1c1c]">Komposisi Sampah Anda</h3>
            <div className="w-full h-4 bg-[#f0eded] rounded-full overflow-hidden flex">
              <div style={{ width: '52%' }} className="bg-[#0d631b]" title="Plastik 52%" />
              <div style={{ width: '28%' }} className="bg-[#2e7d32]" title="Kertas 28%" />
              <div style={{ width: '12%' }} className="bg-[#88d982]" title="Logam 12%" />
              <div style={{ width: '8%' }} className="bg-[#c9e7ca]" title="Lainnya 8%" />
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-[#0d631b] rounded-full" />
                <span>Plastik (52%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-[#2e7d32] rounded-full" />
                <span>Kertas (28%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-[#88d982] rounded-full" />
                <span>Logam (12%)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 bg-[#c9e7ca] rounded-full" />
                <span>Lainnya (8%)</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TRANSACTIONS LIST */
        <div className="space-y-3">
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] divide-y divide-[#f0eded] overflow-hidden">
            {filteredTransactions.map((tx) => (
              <div
                key={tx.id}
                onClick={() => setSelectedTx(tx)}
                className="p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 ${
                      tx.points > 0 ? 'bg-[#c9e7ca] text-[#0d631b]' : 'bg-[#ffdad6] text-[#ba1a1a]'
                    }`}
                  >
                    {tx.type === 'setor' ? (
                      <Package className="w-5 h-5" />
                    ) : tx.type === 'pencairan' ? (
                      <Banknote className="w-5 h-5" />
                    ) : (
                      <ArrowDownLeft className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b] transition-colors">
                      {tx.title}
                    </h4>
                    <p className="text-[11px] text-[#707a6c]">
                      {tx.weightKg ? `${tx.weightKg} kg • ` : ''}{tx.date}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span
                    className={`font-heading font-extrabold text-xs sm:text-sm block ${
                      tx.points > 0 ? 'text-[#0d631b]' : 'text-[#ba1a1a]'
                    }`}
                  >
                    {tx.points > 0 ? `+${tx.points.toLocaleString('id-ID')} Poin` : `${tx.points.toLocaleString('id-ID')} Poin`}
                  </span>
                  <span className="text-[11px] text-[#707a6c] block">
                    {tx.valueRp > 0 ? `Rp${tx.valueRp.toLocaleString('id-ID')}` : `-Rp${Math.abs(tx.valueRp).toLocaleString('id-ID')}`}
                  </span>
                </div>
              </div>
            ))}

            {filteredTransactions.length === 0 && (
              <div className="p-8 text-center text-[#707a6c]">
                Belum ada data riwayat untuk kategori ini.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TRANSACTION RECEIPT MODAL */}
      {selectedTx && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#0d631b]" />
                <h3 className="font-heading font-bold text-base text-[#1b1c1c]">Bukti Transaksi</h3>
              </div>
              <button
                onClick={() => setSelectedTx(null)}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center space-y-1">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 ${
                selectedTx.points > 0 ? 'bg-[#c9e7ca] text-[#0d631b]' : 'bg-[#ffdad6] text-[#ba1a1a]'
              }`}>
                {selectedTx.points > 0 ? <CheckCircle2 className="w-7 h-7" /> : <Banknote className="w-7 h-7" />}
              </div>
              <h4 className={`font-heading font-extrabold text-2xl ${
                selectedTx.points > 0 ? 'text-[#0d631b]' : 'text-[#ba1a1a]'
              }`}>
                {selectedTx.points > 0 ? `+${selectedTx.points.toLocaleString('id-ID')} Poin` : `${selectedTx.points.toLocaleString('id-ID')} Poin`}
              </h4>
              <p className="text-xs text-[#707a6c] font-medium">{selectedTx.status.toUpperCase()}</p>
            </div>

            <div className="bg-[#f6f3f2] rounded-2xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#707a6c]">Deskripsi</span>
                <span className="font-bold text-[#1b1c1c] text-right">{selectedTx.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#707a6c]">ID Transaksi</span>
                <span className="font-mono text-[#1b1c1c]">{selectedTx.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#707a6c]">Waktu</span>
                <span className="text-[#1b1c1c] font-medium">{selectedTx.date}</span>
              </div>
              {selectedTx.weightKg && (
                <div className="flex justify-between">
                  <span className="text-[#707a6c]">Berat Sampah</span>
                  <span className="text-[#1b1c1c] font-bold">{selectedTx.weightKg} kg</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#e5e2e1]">
                <span className="text-[#707a6c]">Nilai Konversi</span>
                <span className="font-bold text-[#0d631b]">Rp{Math.abs(selectedTx.valueRp).toLocaleString('id-ID')}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedTx(null)}
              className="w-full bg-[#0d631b] text-white font-bold text-xs py-3 rounded-full hover:bg-[#2e7d32] transition-colors cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
