import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Navigation, 
  Clock, 
  Phone, 
  Star, 
  Map, 
  List, 
  Check, 
  X, 
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Layers
} from 'lucide-react';
import { BankSampah, AppView } from '../../types';
import { INITIAL_BANK_SAMPAH } from '../../data/mockData';
import { SemarangBankSampahMap } from '../SemarangBankSampahMap';

interface BankSampahScreenProps {
  onSelectBankToDeposit: (bankName: string) => void;
  onNavigate: (view: AppView) => void;
}

export const BankSampahScreen: React.FC<BankSampahScreenProps> = ({
  onSelectBankToDeposit,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'terdekat' | 'buka' | 'semua'>('terdekat');
  const [selectedWasteTag, setSelectedWasteTag] = useState<string>('Semua');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('map');
  const [selectedBank, setSelectedBank] = useState<BankSampah | null>(null);

  // Filter banks
  const filteredBanks = INITIAL_BANK_SAMPAH.filter((bank) => {
    const matchesSearch =
      bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bank.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bank.district.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === 'semua' ? true : activeFilter === 'buka' ? bank.isOpen : true;

    const matchesCategory =
      selectedWasteTag === 'Semua' ? true : bank.categories.includes(selectedWasteTag);

    return matchesSearch && matchesFilter && matchesCategory;
  });

  const getGoogleMapsDirUrl = (bank: BankSampah) => {
    const lat = bank.lat || -7.05;
    const lng = bank.lng || 110.42;
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_name=${encodeURIComponent(bank.name + ', Semarang')}`;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* Title & Search Bar */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1b1c1c]">
              Bank Sampah di Semarang
            </h2>
            <p className="text-sm text-[#707a6c] mt-1">
              Temukan lokasi titik bank sampah terdekat di Kota Semarang dan dapatkan petunjuk rute Google Maps.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center p-1 bg-[#f0eded] rounded-2xl w-fit self-start sm:self-auto border border-[#e5e2e1]">
            <button
              onClick={() => setViewMode('map')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-white text-[#0d631b] shadow-sm'
                  : 'text-[#707a6c] hover:text-[#1b1c1c]'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Peta Semarang</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-[#0d631b] shadow-sm'
                  : 'text-[#707a6c] hover:text-[#1b1c1c]'
              }`}
            >
              <List className="w-4 h-4" />
              <span>Daftar ({filteredBanks.length})</span>
            </button>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707a6c]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama bank sampah atau kecamatan (Banyumanik, Gunungpati, Candisari, dsb)..."
              className="w-full bg-white border border-[#e5e2e1] rounded-full py-3 pl-11 pr-4 text-sm text-[#1b1c1c] placeholder:text-[#707a6c] focus:border-[#0d631b] focus:ring-2 focus:ring-[#0d631b]/20 transition-all outline-none shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#707a6c] hover:text-[#1b1c1c]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter Chips */}
      <section className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setActiveFilter('terdekat')}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
            activeFilter === 'terdekat'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f0eded] border border-[#e5e2e1]'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Terdekat</span>
        </button>

        <button
          onClick={() => setActiveFilter('buka')}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'buka'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f0eded] border border-[#e5e2e1]'
          }`}
        >
          Buka Sekarang
        </button>

        <button
          onClick={() => setActiveFilter('semua')}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'semua'
              ? 'bg-[#0d631b] text-white shadow-xs'
              : 'bg-white text-[#40493d] hover:bg-[#f0eded] border border-[#e5e2e1]'
          }`}
        >
          Semua Wilayah
        </button>

        {/* Waste type dropdown / filter */}
        <select
          value={selectedWasteTag}
          onChange={(e) => setSelectedWasteTag(e.target.value)}
          className="bg-white text-[#40493d] text-xs font-semibold px-3 py-2 rounded-full border border-[#e5e2e1] outline-none cursor-pointer"
        >
          <option value="Semua">Semua Jenis Sampah</option>
          <option value="Plastik">Plastik</option>
          <option value="Kertas">Kertas</option>
          <option value="Logam">Logam</option>
          <option value="Kaca">Kaca</option>
          <option value="Organik">Organik</option>
          <option value="Minyak Jelantah">Minyak Jelantah</option>
        </select>
      </section>

      {/* VIEW: INTERACTIVE GOOGLE MAPS-LIKE VIEW */}
      {viewMode === 'map' && (
        <section className="space-y-4">
          <SemarangBankSampahMap
            banks={filteredBanks}
            selectedBank={selectedBank}
            onSelectBank={setSelectedBank}
            onSelectBankToDeposit={onSelectBankToDeposit}
          />
        </section>
      )}

      {/* VIEW: LIST VIEW */}
      {viewMode === 'list' && (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBanks.map((bank) => (
            <div
              key={bank.id}
              onClick={() => setSelectedBank(bank)}
              className="bg-white rounded-2xl p-4 sm:p-5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] hover:shadow-md hover:border-[#0d631b]/40 transition-all cursor-pointer flex flex-col justify-between group active:scale-98"
            >
              <div>
                {/* Header inside card */}
                <div className="flex justify-between items-start mb-2.5">
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#1b1c1c] group-hover:text-[#0d631b] transition-colors line-clamp-1">
                      {bank.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#707a6c] mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0d631b] flex-shrink-0" />
                      <span>{bank.distance} • {bank.openingHours}</span>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wider ${
                      bank.isOpen
                        ? 'bg-[#c9e7ca] text-[#002204]'
                        : 'bg-[#e5e2e1] text-[#707a6c]'
                    }`}
                  >
                    {bank.isOpen ? 'Buka' : 'Tutup'}
                  </span>
                </div>

                {/* Photo */}
                <div className="h-36 w-full rounded-xl bg-[#f0eded] overflow-hidden mb-3.5 relative">
                  <img
                    src={bank.image}
                    alt={bank.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                      !bank.isOpen ? 'grayscale opacity-75' : ''
                    }`}
                  />
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-white px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#ffc107] fill-[#ffc107]" />
                    <span>{bank.rating}</span>
                  </div>
                </div>
              </div>

              {/* Waste Tag Badges & Action */}
              <div className="pt-2 border-t border-[#f0eded] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {bank.categories.slice(0, 3).map((cat, i) => (
                    <span
                      key={i}
                      className="bg-[#f6f3f2] text-[#40493d] px-2 py-0.5 rounded text-[10px] font-semibold border border-[#e5e2e1]"
                    >
                      {cat}
                    </span>
                  ))}
                  {bank.categories.length > 3 && (
                    <span className="text-[10px] text-[#707a6c] font-bold self-center">
                      +{bank.categories.length - 3}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={getGoogleMapsDirUrl(bank)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-[#0d631b] hover:bg-gray-100 transition-colors"
                    title="Buka Rute di Google Maps"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-xs font-bold text-[#0d631b] flex items-center gap-0.5 group-hover:underline">
                    <span>Detail</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* MODAL: BANK SAMPAH DETAIL */}
      {selectedBank && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e5e2e1] max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
            {/* Image banner */}
            <div className="h-44 sm:h-48 w-full relative">
              <img
                src={selectedBank.image}
                alt={selectedBank.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedBank(null)}
                className="absolute top-3 right-3 w-9 h-9 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span
                className={`absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${
                  selectedBank.isOpen
                    ? 'bg-[#0d631b] text-white shadow-xs'
                    : 'bg-[#707a6c] text-white shadow-xs'
                }`}
              >
                {selectedBank.isOpen ? 'Buka Sekarang' : 'Sedang Tutup'}
              </span>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 overflow-y-auto flex-1">
              <div>
                <h3 className="font-heading font-extrabold text-xl text-[#1b1c1c]">
                  {selectedBank.name}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#707a6c] mt-1">
                  <MapPin className="w-4 h-4 text-[#0d631b]" />
                  <span>{selectedBank.address} ({selectedBank.distance})</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#707a6c] mt-1">
                  <Clock className="w-4 h-4 text-[#0d631b]" />
                  <span>{selectedBank.openingHours}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#707a6c] mt-1">
                  <Phone className="w-4 h-4 text-[#0d631b]" />
                  <span>{selectedBank.phone}</span>
                </div>
              </div>

              {/* Price list per kg */}
              <div className="bg-[#f6f3f2] p-4 rounded-2xl border border-[#e5e2e1] space-y-2.5">
                <h4 className="text-xs font-bold text-[#1b1c1c] uppercase tracking-wider">
                  Daftar Harga & Poin Terima
                </h4>
                <div className="divide-y divide-[#e5e2e1]">
                  {selectedBank.priceList.map((item, idx) => (
                    <div key={idx} className="py-2 flex justify-between items-center text-xs">
                      <span className="font-medium text-[#40493d]">{item.name}</span>
                      <span className="font-bold text-[#0d631b]">
                        Rp{item.price.toLocaleString('id-ID')} / {item.unit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <a
                  href={getGoogleMapsDirUrl(selectedBank)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#f6f3f2] hover:bg-[#eae7e7] text-[#0d631b] font-bold text-sm py-3.5 rounded-full transition-all border border-[#e5e2e1] flex items-center justify-center gap-2 text-center"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Rute Google Maps</span>
                </a>

                <button
                  onClick={() => {
                    const bankName = selectedBank.name;
                    setSelectedBank(null);
                    onSelectBankToDeposit(bankName);
                  }}
                  className="flex-1 bg-[#0d631b] hover:bg-[#2e7d32] text-white font-bold text-sm py-3.5 rounded-full transition-all shadow-sm active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Setor ke Sini</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

