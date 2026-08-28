import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Droplet, 
  Layers, 
  Minimize2, 
  Sparkles, 
  ArrowRight, 
  Check, 
  Trash, 
  HelpCircle,
  AlertTriangle,
  FolderOpen,
  Wine,
  FileText,
  Wrench,
  Shapes,
  Sprout
} from 'lucide-react';
import { WasteCategory, WasteCategoryType, AppView } from '../../types';
import { WASTE_CATEGORIES } from '../../data/mockData';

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

  // Calculate estimated points and Rupiah
  const estimatedPoints = Math.round(depositCategory.pointsPerKg * weightKg);
  const estimatedRp = estimatedPoints; // 1 Poin = Rp1

  // Helper for category icons
  const renderCategoryIcon = (id: WasteCategoryType, isActive: boolean) => {
    const iconClass = `w-6 h-6 ${isActive ? 'text-white' : 'text-[#40493d]'}`;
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
    <div className="max-w-7xl mx-auto space-y-8 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* Header Section */}
      <section className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1b1c1c]">
          Pusat Edukasi & Setor Sampah
        </h2>
        <p className="text-sm text-[#707a6c] leading-relaxed">
          Pelajari cara memilah sampah dengan benar dan mulai kumpulkan poin untuk lingkungan yang lebih bersih.
        </p>
      </section>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Left Column: Education Hub (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">
            Belajar Memilah Sampah
          </h3>

          {/* Category Bento Grid (6 buttons) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {WASTE_CATEGORIES.map((cat) => {
              const isActive = selectedCatId === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCatId(cat.id)}
                  className={`p-4 rounded-2xl text-left transition-all cursor-pointer flex flex-col items-start justify-between min-h-[100px] ${
                    isActive
                      ? 'bg-[#2e7d32] text-white ring-2 ring-offset-2 ring-[#0d631b] shadow-[0_6px_20px_rgba(46,125,50,0.25)]'
                      : 'bg-white hover:bg-[#f6f3f2] text-[#1b1c1c] shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[#e5e2e1]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 transition-transform ${
                      isActive ? 'bg-white/20 scale-105' : 'bg-[#f0eded]'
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

          {/* Category Detail Card (Glass Card) */}
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.05)] border border-[#e5e2e1] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-xl text-[#0d631b]">
                Detail: {activeCategory.name}
              </h3>
              <span className="bg-[#c9e7ca] text-[#002204] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-[#0d631b]" />
                <span>Dapat disetor</span>
              </span>
            </div>

            {/* Definisi */}
            <div>
              <h5 className="text-[11px] font-bold text-[#707a6c] uppercase tracking-wider mb-1">
                DEFINISI
              </h5>
              <p className="text-sm text-[#1b1c1c] leading-relaxed">
                {activeCategory.definisi}
              </p>
            </div>

            {/* Contoh */}
            <div>
              <h5 className="text-[11px] font-bold text-[#707a6c] uppercase tracking-wider mb-1">
                CONTOH
              </h5>
              <p className="text-sm text-[#1b1c1c] leading-relaxed">
                {activeCategory.contoh}
              </p>
            </div>

            {/* Panduan Pemilahan Checklist Box */}
            <div className="bg-[#f6f3f2] p-4 rounded-xl border border-[#e5e2e1] space-y-2.5">
              <h5 className="text-xs font-bold text-[#1b1c1c] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#0d631b]" />
                <span>Panduan Pemilahan</span>
              </h5>
              <ul className="space-y-2">
                {activeCategory.panduan.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#40493d]">
                    <div className="w-5 h-5 rounded-full bg-[#c9e7ca] text-[#0d631b] flex items-center justify-center flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Selection & Estimation (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">
            Pilih Jenis Sampah
          </h3>

          {/* Selection List */}
          <div className="space-y-2.5">
            {WASTE_CATEGORIES.map((cat) => {
              const isChecked = checkedCategory === cat.id;
              return (
                <label
                  key={cat.id}
                  onClick={() => setCheckedCategory(cat.id)}
                  className={`flex items-center p-3.5 sm:p-4 rounded-xl cursor-pointer transition-all border ${
                    isChecked
                      ? 'bg-white border-[#0d631b] ring-2 ring-[#0d631b]/20 shadow-[0_4px_16px_rgba(13,99,27,0.08)]'
                      : 'bg-white border-transparent hover:border-[#e5e2e1] shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => setCheckedCategory(cat.id)}
                    className="w-5 h-5 text-[#0d631b] border-[#707a6c] rounded focus:ring-[#0d631b] mr-3.5 cursor-pointer"
                  />
                  <div className="flex-1">
                    <span className="block font-bold text-xs sm:text-sm text-[#1b1c1c]">
                      {cat.name}
                    </span>
                    <span className="block text-[11px] text-[#707a6c] line-clamp-1">
                      {cat.contoh}
                    </span>
                  </div>
                  <div className="text-[#0d631b] ml-2">
                    {renderCategoryIcon(cat.id, false)}
                  </div>
                </label>
              );
            })}
          </div>

          {/* Estimation Summary Box */}
          <div className="bg-[#f6f3f2] rounded-2xl p-5 border border-[#e5e2e1] shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h4 className="text-xs font-bold text-[#1b1c1c] uppercase tracking-wider">
                Estimasi Setoran
              </h4>
              <span className="text-[11px] font-semibold text-[#0d631b]">
                Rate: {depositCategory.pointsPerKg} Poin/kg
              </span>
            </div>

            {/* Weight Slider / Stepper */}
            <div className="space-y-2 bg-white p-3.5 rounded-xl border border-[#e5e2e1]">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-[#40493d]">Atur Berat Sampah:</span>
                <span className="font-heading font-extrabold text-[#0d631b] text-base">
                  {weightKg.toFixed(1)} kg
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="25"
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                className="w-full h-2 bg-[#e5e2e1] rounded-lg appearance-none cursor-pointer accent-[#0d631b]"
              />
              <div className="flex justify-between text-[10px] text-[#707a6c]">
                <span>0.5 kg</span>
                <span>10 kg</span>
                <span>25 kg</span>
              </div>
            </div>

            {/* Summary details */}
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-[#707a6c]">Jenis</span>
                <span className="font-bold text-[#1b1c1c]">{depositCategory.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#707a6c]">Berat perkiraan</span>
                <span className="font-bold text-[#1b1c1c]">{weightKg.toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between items-center bg-[#c9e7ca]/50 p-2.5 rounded-lg border border-[#c9e7ca]">
                <span className="font-bold text-[#0d631b]">Estimasi Nilai</span>
                <span className="font-heading font-extrabold text-[#0d631b] text-sm">
                  +{estimatedPoints.toLocaleString('id-ID')} Poin / Rp{estimatedRp.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#707a6c] italic text-center leading-tight">
              *Nilai akhir akan disesuaikan dengan hasil penimbangan di lokasi bank sampah / saat penjemputan.
            </p>

            <button
              onClick={() => onStartSetor(checkedCategory, weightKg)}
              className="w-full bg-[#2e7d32] hover:bg-[#0d631b] text-white font-bold text-sm py-3.5 px-4 rounded-full transition-all flex justify-center items-center gap-2 shadow-[0_4px_16px_rgba(13,99,27,0.2)] active:scale-98 cursor-pointer"
            >
              <span>Lanjutkan Setor Sampah</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
