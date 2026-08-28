import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Bell, 
  HelpCircle, 
  ShieldCheck, 
  LogOut, 
  ChevronRight, 
  Edit3, 
  X, 
  CheckCircle, 
  Award,
  Sparkles
} from 'lucide-react';
import { UserProfile, AppView } from '../../types';

interface ProfilScreenProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onLogout: () => void;
  onNavigate: (view: AppView) => void;
}

export const ProfilScreen: React.FC<ProfilScreenProps> = ({
  user,
  onUpdateUser,
  onLogout,
  onNavigate
}) => {
  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  // Edit form states
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ name, email, phone });
    setIsEditModalOpen(false);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ address });
    setIsAddressModalOpen(false);
  };

  const faqs = [
    {
      q: 'Bagaimana cara mendapatkan poin?',
      a: 'Poin didapatkan setiap kali Anda menyetorkan sampah yang sudah dipilah ke Bank Sampah terdekat atau melalui layanan jemput sampah.'
    },
    {
      q: 'Berapa nilai konversi 1 Poin?',
      a: '1 Poin bernilai setara dengan Rp1. Anda dapat mencairkannya ke dompet digital (GoPay, OVO, DANA) atau rekening bank.'
    },
    {
      q: 'Berapa minimal penarikan poin?',
      a: 'Minimal penarikan saldo adalah 1.000 Poin (setara dengan Rp1.000).'
    },
    {
      q: 'Apa saja syarat sampah yang bisa disetor?',
      a: 'Sampah harus dalam keadaan bersih, kering, dan telah dipilah berdasarkan jenisnya (Plastik, Kertas, Logam, Kaca).'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-28 md:pb-12 pt-2 sm:pt-4">
      {/* User Header Profile Card */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] flex flex-col sm:flex-row items-center gap-5 sm:gap-6 text-center sm:text-left">
        <div className="relative">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#c9e7ca] border-4 border-white shadow-md flex items-center justify-center text-3xl font-heading font-black text-[#0d631b] overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span>{user.name.charAt(0)}</span>
            )}
          </div>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="absolute bottom-0 right-0 w-7 h-7 bg-[#0d631b] text-white rounded-full flex items-center justify-center hover:bg-[#2e7d32] shadow-xs cursor-pointer"
            title="Ubah Foto"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
              {user.name}
            </h2>
            <span className="bg-[#c9e7ca] text-[#002204] font-bold text-[11px] px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Award className="w-3 h-3 text-[#0d631b]" />
              <span>Eco Warrior Lv. 3</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#707a6c]">{user.email}</p>
          <p className="text-xs text-[#707a6c]">{user.phone}</p>
        </div>

        <button
          onClick={() => setIsEditModalOpen(true)}
          className="bg-[#f6f3f2] hover:bg-[#eae7e7] text-[#0d631b] font-bold text-xs py-2.5 px-5 rounded-full border border-[#e5e2e1] transition-all cursor-pointer"
        >
          Edit Profil
        </button>
      </section>

      {/* Menu Settings List */}
      <section className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-[#e5e2e1] divide-y divide-[#f0eded] overflow-hidden">
        <button
          onClick={() => setIsAddressModalOpen(true)}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#f0eded] text-[#0d631b] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b]">
                Alamat Saya
              </h4>
              <p className="text-[11px] text-[#707a6c] line-clamp-1">{user.address}</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#707a6c] group-hover:text-[#0d631b]" />
        </button>

        <button
          onClick={() => onNavigate('poin-saldo')}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#f0eded] text-[#0d631b] flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b]">
                Rekening & Dompet Digital
              </h4>
              <p className="text-[11px] text-[#707a6c]">GoPay, OVO, Bank BCA</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#707a6c] group-hover:text-[#0d631b]" />
        </button>

        <button
          onClick={() => onNavigate('jadwal')}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#f0eded] text-[#0d631b] flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b]">
                Pengingat Jadwal Angkut
              </h4>
              <p className="text-[11px] text-[#707a6c]">Atur notifikasi pengangkutan sampah di wilayah Anda</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#707a6c] group-hover:text-[#0d631b]" />
        </button>

        <button
          onClick={() => setIsFaqOpen(true)}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#f0eded] text-[#0d631b] flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b]">
                Pusat Bantuan & FAQ
              </h4>
              <p className="text-[11px] text-[#707a6c]">Pertanyaan seputar penimbangan, poin, dan pencairan</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#707a6c] group-hover:text-[#0d631b]" />
        </button>

        <button
          onClick={() => alert('Syarat & Ketentuan: Aplikasi BersihKita menjamin transparansi perhitungan timbangan sampah dan perlindungan privasi data pengguna.')}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fcf9f8] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#f0eded] text-[#0d631b] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#1b1c1c] group-hover:text-[#0d631b]">
                Kebijakan Privasi & Ketentuan
              </h4>
              <p className="text-[11px] text-[#707a6c]">Keamanan data dan hak cipta platform</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#707a6c] group-hover:text-[#0d631b]" />
        </button>

        <button
          onClick={onLogout}
          className="w-full p-4 sm:p-5 flex items-center justify-between hover:bg-[#fff5f5] transition-colors cursor-pointer text-left group"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-xs sm:text-sm text-[#ba1a1a]">
                Keluar dari Akun
              </h4>
              <p className="text-[11px] text-[#707a6c]">Keluar dari sesi saat ini</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#ba1a1a]" />
        </button>
      </section>

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">Edit Profil</h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#f6f3f2] rounded-xl p-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f6f3f2] rounded-xl p-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">Nomor Handphone</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#f6f3f2] rounded-xl p-3 text-xs sm:text-sm text-[#1b1c1c] font-semibold outline-none focus:bg-white focus:border-[#0d631b]"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 bg-[#f0eded] text-[#1b1c1c] font-bold text-xs py-3 rounded-full hover:bg-[#e5e2e1] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0d631b] text-white font-bold text-xs py-3 rounded-full hover:bg-[#2e7d32] shadow-xs cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ADDRESS MODAL */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">Kelola Alamat Penjemputan</h3>
              <button
                onClick={() => setIsAddressModalOpen(false)}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">Alamat Lengkap</label>
                <textarea
                  rows={4}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#f6f3f2] rounded-xl p-3 text-xs sm:text-sm text-[#1b1c1c] outline-none focus:bg-white focus:border-[#0d631b]"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(false)}
                  className="flex-1 bg-[#f0eded] text-[#1b1c1c] font-bold text-xs py-3 rounded-full hover:bg-[#e5e2e1] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0d631b] text-white font-bold text-xs py-3 rounded-full hover:bg-[#2e7d32] shadow-xs cursor-pointer"
                >
                  Simpan Alamat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FAQ MODAL */}
      {isFaqOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#e5e2e1] space-y-4 max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-[#e5e2e1]">
              <h3 className="font-heading font-bold text-lg text-[#1b1c1c]">Pusat Bantuan & FAQ</h3>
              <button
                onClick={() => setIsFaqOpen(false)}
                className="text-[#707a6c] hover:text-[#1b1c1c] p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#f6f3f2] rounded-2xl p-4 space-y-1.5">
                  <h4 className="text-xs sm:text-sm font-bold text-[#0d631b] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{faq.q}</span>
                  </h4>
                  <p className="text-xs text-[#40493d] leading-relaxed pl-5">{faq.a}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsFaqOpen(false)}
              className="w-full bg-[#0d631b] text-white font-bold text-xs py-3 rounded-full hover:bg-[#2e7d32] cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
