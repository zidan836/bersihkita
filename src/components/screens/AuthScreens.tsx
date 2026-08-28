import React, { useState, useRef, useEffect } from 'react';
import { Leaf, Eye, EyeOff, Lock, User, ArrowLeft, CheckCircle } from 'lucide-react';
import { AppView } from '../../types';

interface AuthScreensProps {
  currentView: 'login' | 'register' | 'otp';
  onNavigate: (view: AppView) => void;
  onLoginSuccess: (userName: string) => void;
}

export const AuthScreens: React.FC<AuthScreensProps> = ({
  currentView,
  onNavigate,
  onLoginSuccess
}) => {
  // Login State
  const [loginIdentifier, setLoginIdentifier] = useState('zaidan.eco@email.com');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);

  // Register State
  const [regName, setRegName] = useState('Zaidan Pratama');
  const [regPhone, setRegPhone] = useState('081234567890');
  const [regEmail, setRegEmail] = useState('zaidan.eco@email.com');
  const [regPassword, setRegPassword] = useState('password123');
  const [regConfirmPassword, setRegConfirmPassword] = useState('password123');
  const [agreedTerms, setAgreedTerms] = useState(true);

  // OTP State
  const [otpValues, setOtpValues] = useState<string[]>(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);
  const otpInputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // OTP Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (currentView === 'otp' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    } else if (otpTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [currentView, otpTimer]);

  // Handle Login Submit
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess('Zaidan');
  };

  // Handle Register Submit -> Go to OTP
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedTerms) {
      alert('Harap setujui Syarat & Ketentuan serta Kebijakan Privasi terlebih dahulu.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      alert('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    setOtpTimer(45);
    setCanResend(false);
    onNavigate('otp');
  };

  // Handle OTP Input changes
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const newOtp = [...otpValues];
    newOtp[index] = value;
    setOtpValues(newOtp);

    // Auto move to next input
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpInputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(regName || 'Zaidan');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6 sm:p-8 border border-[#e5e2e1]">
        {/* VIEW: LOGIN */}
        {currentView === 'login' && (
          <div>
            {/* Header / Logo */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#c9e7ca] flex items-center justify-center shadow-xs">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-xs">
                  <Leaf className="w-7 h-7 text-[#0d631b]" />
                </div>
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
                Selamat Datang Kembali 👋
              </h2>
              <p className="text-sm text-[#707a6c] mt-1.5 leading-relaxed">
                Masuk untuk melanjutkan pengelolaan sampah cerdas Anda.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1b1c1c] mb-1.5">
                  Nomor HP / Email
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707a6c]">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="Masukkan nomor HP atau email"
                    className="w-full bg-[#f5f5f5] border border-transparent rounded-lg py-3 pl-10 pr-4 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] focus:ring-1 focus:ring-[#0d631b] transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1b1c1c] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#707a6c]">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Masukkan password Anda"
                    className="w-full bg-[#f5f5f5] border border-transparent rounded-lg py-3 pl-10 pr-10 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] focus:ring-1 focus:ring-[#0d631b] transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#707a6c] hover:text-[#0d631b] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => alert('Fitur reset password: Tautan verifikasi telah dikirimkan ke email Anda.')}
                  className="text-xs font-medium text-[#0d631b] hover:underline cursor-pointer"
                >
                  Lupa Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#0d631b] text-white font-bold text-sm py-3 px-4 rounded-lg transition-all shadow-sm active:scale-98 cursor-pointer mt-2"
              >
                MASUK
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#e5e2e1]"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-[#707a6c]">atau</span>
              </div>
            </div>

            {/* Secondary Action: Register */}
            <button
              type="button"
              onClick={() => onNavigate('register')}
              className="w-full bg-white border border-[#2e7d32] text-[#2e7d32] hover:bg-[#c9e7ca]/20 font-bold text-sm py-3 px-4 rounded-lg transition-colors cursor-pointer active:scale-98"
            >
              Daftar Akun Baru
            </button>
          </div>
        )}

        {/* VIEW: REGISTER */}
        {currentView === 'register' && (
          <div>
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[#c9e7ca] flex items-center justify-center shadow-xs">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-xs">
                  <Leaf className="w-6 h-6 text-[#0d631b]" />
                </div>
              </div>
              <h2 className="font-heading font-extrabold text-xl text-[#1b1c1c]">
                Daftar Akun BersihKita
              </h2>
              <p className="text-xs text-[#707a6c] mt-1">
                Mari mulai langkah kecil untuk lingkungan yang lebih baik.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#40493d] mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#40493d] mb-1">
                  Nomor Handphone
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#40493d] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#40493d] mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#40493d] mb-1">
                  Konfirmasi Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  className="w-full bg-[#f5f5f5] border border-transparent rounded-lg px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#0d631b] outline-none"
                />
              </div>

              <div className="flex items-start gap-2.5 pt-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0d631b] focus:ring-[#0d631b] mt-0.5"
                />
                <label htmlFor="terms" className="text-xs text-[#707a6c] leading-tight">
                  Saya menyetujui <span className="text-[#0d631b] font-medium underline">Syarat & Ketentuan</span> serta <span className="text-[#0d631b] font-medium underline">Kebijakan Privasi</span>.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#0d631b] text-white font-bold text-sm py-3 px-4 rounded-lg transition-all shadow-sm active:scale-98 cursor-pointer mt-4"
              >
                Daftar
              </button>

              <p className="text-center text-xs text-[#707a6c] pt-2">
                Sudah punya akun?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-[#0d631b] font-bold hover:underline cursor-pointer"
                >
                  Masuk
                </button>
              </p>
            </form>
          </div>
        )}

        {/* VIEW: OTP VERIFICATION */}
        {currentView === 'otp' && (
          <div>
            <button
              onClick={() => onNavigate('register')}
              className="text-[#40493d] hover:text-[#1b1c1c] text-xs font-semibold flex items-center gap-1.5 mb-6 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>

            <div className="mb-6">
              <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c] mb-1.5">
                Verifikasi Nomor HP
              </h2>
              <p className="text-sm text-[#707a6c]">
                Kami telah mengirim kode verifikasi 6-digit ke <span className="font-semibold text-[#1b1c1c]">{regPhone}</span>.
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-between gap-1.5 sm:gap-2">
                {otpValues.map((val, idx) => (
                  <input
                    key={idx}
                    ref={(el) => (otpInputsRef.current[idx] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-11 h-14 sm:w-12 sm:h-14 text-center font-heading font-bold text-xl rounded-lg bg-[#f5f5f5] border border-transparent focus:bg-white focus:border-[#2e7d32] focus:ring-2 focus:ring-[#2e7d32]/20 transition-all outline-none"
                  />
                ))}
              </div>

              <div className="text-center text-xs text-[#707a6c]">
                {!canResend ? (
                  <p>
                    Kirim ulang dalam <span className="font-bold text-[#0d631b]">00:{otpTimer < 10 ? `0${otpTimer}` : otpTimer}</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpTimer(45);
                      setCanResend(false);
                    }}
                    className="font-bold text-[#0d631b] hover:underline cursor-pointer"
                  >
                    Kirim Ulang Kode
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#0d631b] text-white font-bold text-sm py-3 px-4 rounded-lg transition-all shadow-sm active:scale-98 cursor-pointer"
              >
                Verifikasi
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
