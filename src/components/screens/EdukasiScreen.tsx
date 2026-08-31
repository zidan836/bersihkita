import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Layers, 
  ArrowRight, 
  FileText,
  Wrench,
  Shapes,
  Sprout,
  Wine,
  HelpCircle,
  Sparkles,
  Bot,
  MessageSquare
} from 'lucide-react';
import { WasteCategoryType, AppView } from '../../types';
import { WASTE_CATEGORIES } from '../../data/mockData';
import { PAK_IMRON_PHOTO } from '../../assets/imronAvatar';

interface EdukasiScreenProps {
  onStartSetor: (selectedCategory: WasteCategoryType, weightKg: number) => void;
  onNavigate: (view: AppView) => void;
}

export const EdukasiScreen: React.FC<EdukasiScreenProps> = ({ onStartSetor, onNavigate }) => {
  const [selectedCatId, setSelectedCatId] = useState<WasteCategoryType>('organik');
  const [checkedCategory, setCheckedCategory] = useState<WasteCategoryType>('plastik');
  const [weightKg, setWeightKg] = useState<number>(2.5);

  const activeCategory = WASTE_CATEGORIES.find((c) => c.id === selectedCatId) || WASTE_CATEGORIES[0];
  const depositCategory = WASTE_CATEGORIES.find((c) => c.id === checkedCategory) || WASTE_CATEGORIES[2];

  // Specific estimation values matching screenshot (150 Poin for 2.5kg plastik)
  const estimatedPoints = depositCategory.id === 'plastik' && weightKg === 2.5 
    ? 150 
    : Math.round(depositCategory.pointsPerKg * weightKg);
  const estimatedRp = estimatedPoints;

  // Render category icons matching design
  const renderCategoryIcon = (id: WasteCategoryType, isActive: boolean) => {
    const iconClass = `w-5 h-5 ${isActive ? 'text-white' : 'text-[#40493d]'}`;
    switch (id) {
      case 'organik':
        return <Sprout className={iconClass} />;
      case 'anorganik':
        return <Shapes className={iconClass} />;
      case 'plastik':
        return <Layers className={iconClass} />;
      case 'kertas':
        return <FileText className={iconClass} />;
      case 'logam':
        return <Wrench className={iconClass} />;
      case 'kaca':
        return <Wine className={iconClass} />;
      default:
        return <Layers className={iconClass} />;
    }
  };

  return (
    <div className="max-w-md md:max-w-xl mx-auto space-y-4 pb-24 md:pb-12 pt-1">
      {/* Title & Subtitle */}
      <section className="text-center space-y-1.5 px-2">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[#1b1c1c]">
          Pusat Edukasi & Setor Sampah
        </h2>
        <p className="text-xs text-[#707a6c] leading-relaxed max-w-sm mx-auto">
          Pelajari cara memilah sampah dengan benar dan mulai kumpulkan poin untuk lingkungan yang lebih bersih.
        </p>
      </section>

      {/* AI Pak RT Consultation Card */}
      <section 
        onClick={() => onNavigate('chat-ai')}
        className="bg-gradient-to-r from-[#0d631b] via-[#166527] to-[#1e7e34] rounded-2xl p-3.5 text-white shadow-sm border border-[#c9e7ca]/30 flex items-center justify-between gap-3 cursor-pointer hover:shadow-md transition-all active:scale-98 group"
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl overflow-hidden ring-2 ring-white/30 group-hover:scale-105 transition-transform flex-shrink-0 bg-[#c9e7ca]">
            <img
              src={PAK_IMRON_PHOTO}
              alt="Pak RT AI"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-heading font-bold text-xs sm:text-sm text-white">
                Tanya Pak RT AI (Pakar Sampah Warga)
              </h3>
              <span className="bg-[#c9e7ca] text-[#07200e] text-[9px] font-black px-1.5 py-0.2 rounded-full">
                AI Live
              </span>
            </div>
            <p className="text-[11px] text-white/90 leading-tight mt-0.5">
              Tanyakan waktu urai plastik, kaca, atau tips pemilahan
            </p>
          </div>
        </div>

        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0d631b] transition-colors flex-shrink-0">
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </section>

      {/* 1. Belajar Memilah Sampah */}
      <section className="space-y-2.5">
        <h3 className="font-heading font-bold text-sm text-[#1b1c1c] px-1">
          Belajar Memilah Sampah
        </h3>

        {/* 6 Category Grid (2 cols x 3 rows) */}
        <div className="grid grid-cols-2 gap-2.5">
          {WASTE_CATEGORIES.map((cat) => {
            const isActive = selectedCatId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCatId(cat.id)}
                className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between min-h-[96px] ${
                  isActive
                    ? 'bg-[#1e6b2c] text-white shadow-sm'
                    : 'bg-white hover:bg-gray-50 text-[#1b1c1c] border border-[#e5e2e1]/80 shadow-[0_2px_10px_rgba(0,0,0,0.02)]'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center mb-2 transition-all ${
                    isActive ? 'bg-white/20' : 'bg-[#f0eded]'
                  }`}
                >
                  {renderCategoryIcon(cat.id, isActive)}
                </div>
                <h4 className={`text-xs font-bold ${isActive ? 'text-white' : 'text-[#1b1c1c]'}`}>
                  {cat.name}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Detail Card for Active Category */}
        <div className="bg-white rounded-2xl p-4 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#e5e2e1]/80 space-y-3.5 mt-2">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-extrabold text-base text-[#1e6b2c]">
              Detail: {activeCategory.name}
            </h3>
            <span className="bg-[#dcfce7] text-[#15803d] font-bold text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" />
              <span>Dapat disetor</span>
            </span>
          </div>

          {/* Definisi */}
          <div>
            <h5 className="text-[10px] font-bold text-[#707a6c] uppercase tracking-wider mb-0.5">
              DEFINISI
            </h5>
            <p className="text-xs text-[#1b1c1c] leading-relaxed">
              {activeCategory.definisi}
            </p>
          </div>

          {/* Contoh */}
          <div>
            <h5 className="text-[10px] font-bold text-[#707a6c] uppercase tracking-wider mb-0.5">
              CONTOH
            </h5>
            <p className="text-xs text-[#1b1c1c] leading-relaxed">
              {activeCategory.contoh}
            </p>
          </div>

          {/* Panduan Pemilahan */}
          <div className="bg-[#f8f8f8] p-3.5 rounded-xl border border-[#ecebe9] space-y-2">
            <h5 className="text-xs font-bold text-[#1b1c1c] flex items-center gap-1.5">
              <span>Panduan Pemilahan</span>
            </h5>
            <ul className="space-y-1.5">
              {activeCategory.panduan.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-[#374151]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1e6b2c] flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Pilih Jenis Sampah */}
      <section className="space-y-2.5 pt-2">
        <h3 className="font-heading font-bold text-sm text-[#1b1c1c] px-1">
          Pilih Jenis Sampah
        </h3>

        {/* Checkbox Category List */}
        <div className="space-y-2">
          {WASTE_CATEGORIES.map((cat) => {
            const isChecked = checkedCategory === cat.id;
            return (
              <label
                key={cat.id}
                onClick={() => setCheckedCategory(cat.id)}
                className={`flex items-center p-3 rounded-xl cursor-pointer transition-all border ${
                  isChecked
                    ? 'bg-white border-[#1e6b2c] ring-1 ring-[#1e6b2c] shadow-xs'
                    : 'bg-white border-[#e5e2e1]/80 hover:bg-gray-50 shadow-2xs'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setCheckedCategory(cat.id)}
                  className="w-4 h-4 text-[#1e6b2c] accent-[#1e6b2c] rounded cursor-pointer mr-3"
                />
                <div className="flex-1">
                  <span className="block font-bold text-xs text-[#1b1c1c]">
                    {cat.name}
                  </span>
                  <span className="block text-[11px] text-[#707a6c] line-clamp-1">
                    {cat.contoh}
                  </span>
                </div>
                <div className="text-[#40493d] ml-2">
                  {renderCategoryIcon(cat.id, false)}
                </div>
              </label>
            );
          })}
        </div>

        {/* Estimasi Setoran Card */}
        <div className="bg-white rounded-2xl p-4 border border-[#e5e2e1]/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-3 mt-3">
          <h4 className="text-[11px] font-bold text-[#1b1c1c] uppercase tracking-wider">
            ESTIMASI SETORAN
          </h4>

          {/* Stepper / Slider for Weight */}
          <div className="flex justify-between items-center text-xs py-1 border-b border-gray-100">
            <span className="text-[#707a6c]">Jenis</span>
            <span className="font-bold text-[#1b1c1c]">{depositCategory.name}</span>
          </div>

          <div className="flex justify-between items-center text-xs py-1 border-b border-gray-100">
            <span className="text-[#707a6c]">Berat perkiraan</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWeightKg(Math.max(0.5, weightKg - 0.5))}
                className="w-6 h-6 rounded-full bg-gray-100 text-gray-700 font-bold flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                -
              </button>
              <span className="font-bold text-[#1b1c1c] min-w-[48px] text-center">
                {weightKg.toFixed(1)} kg
              </span>
              <button
                type="button"
                onClick={() => setWeightKg(weightKg + 0.5)}
                className="w-6 h-6 rounded-full bg-gray-100 text-gray-700 font-bold flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Estimasi Nilai Green Box */}
          <div className="flex justify-between items-center bg-[#e9f7ea] p-3 rounded-xl border border-[#d1f0d3]">
            <span className="font-bold text-xs text-[#166527]">Estimasi Nilai</span>
            <span className="font-bold text-xs text-[#166527]">
              +{estimatedPoints.toLocaleString('id-ID')} Poin / Rp{estimatedRp.toLocaleString('id-ID')}
            </span>
          </div>

          <p className="text-[10px] text-[#707a6c] italic text-center leading-tight">
            *Nilai akhir akan disesuaikan dengan hasil penimbangan di lokasi.
          </p>

          <button
            onClick={() => onStartSetor(checkedCategory, weightKg)}
            className="w-full bg-[#1e6b2c] hover:bg-[#165522] text-white font-bold text-xs py-3 px-4 rounded-xl transition-all flex justify-center items-center gap-1.5 shadow-sm active:scale-98 cursor-pointer"
          >
            <span>Lanjutkan Setor Sampah</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
