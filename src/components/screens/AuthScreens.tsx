import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Lock, User, ArrowLeft } from 'lucide-react';
import { AppView } from '../../types';
import { BersihLogo } from '../BersihLogo';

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
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Register State
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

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
    onLoginSuccess(loginIdentifier ? loginIdentifier.split('@')[0] : 'Zaidan Pratama');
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
    onLoginSuccess(regName || 'Zaidan Pratama');
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 sm:p-8 border border-[#e5e2e1]/80">
        {/* VIEW: LOGIN */}
        {currentView === 'login' && (
          <div>
            {/* Header / Logo */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <BersihLogo size="xl" />
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-[#1b1c1c]">
                Selamat Datang Kembali
              </h2>
              <div className="text-2xl mt-1">👋</div>
              <p className="text-sm text-[#707a6c] mt-2 leading-relaxed max-w-xs mx-auto">
                Masuk untuk melanjutkan pengelolaan sampah cerdas Anda.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1.5">
                  Nomor HP / Email
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af]">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="Masukkan nomor HP atau email"
                    className="w-full bg-[#f3f4f6] border border-transparent rounded-xl py-3 pl-10 pr-4 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] focus:ring-1 focus:ring-[#2e7d32] transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af]">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Masukkan password Anda"
                    className="w-full bg-[#f3f4f6] border border-transparent rounded-xl py-3 pl-10 pr-10 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] focus:ring-1 focus:ring-[#2e7d32] transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af] hover:text-[#2e7d32] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => alert('Fitur reset password: Link telah dikirim.')}
                  className="text-xs font-bold text-[#2e7d32] hover:underline cursor-pointer"
                >
                  Lupa Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#1b6e2e] text-white font-bold text-sm py-3.5 px-4 rounded-xl transition-all shadow-sm active:scale-98 cursor-pointer mt-2"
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
              className="w-full bg-white border border-[#2e7d32] text-[#2e7d32] hover:bg-[#c9e7ca]/20 font-bold text-sm py-3.5 px-4 rounded-xl transition-colors cursor-pointer active:scale-98"
            >
              DAFTAR AKUN BARU
            </button>
          </div>
        )}

        {/* VIEW: REGISTER */}
        {currentView === 'register' && (
          <div>
            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <BersihLogo size="xl" />
              </div>
              <p className="text-xs text-[#707a6c] mt-3 leading-relaxed max-w-xs mx-auto">
                Mari mulai langkah kecil untuk lingkungan yang lebih baik.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  className="w-full bg-[#f3f4f6] border border-transparent rounded-xl px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">
                  Nomor Handphone
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full bg-[#f3f4f6] border border-transparent rounded-xl px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full bg-[#f3f4f6] border border-transparent rounded-xl px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="w-full bg-[#f3f4f6] border border-transparent rounded-xl px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1b1c1c] mb-1">
                  Konfirmasi Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="w-full bg-[#f3f4f6] border border-transparent rounded-xl px-3.5 py-2.5 text-sm text-[#1b1c1c] focus:bg-white focus:border-[#2e7d32] outline-none"
                />
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded text-[#2e7d32] focus:ring-[#2e7d32] border-gray-300 cursor-pointer"
                />
                <label htmlFor="terms" className="text-xs text-[#707a6c] leading-tight cursor-pointer">
                  Saya menyetujui <span className="text-[#2e7d32] font-semibold underline">Syarat & Ketentuan</span> serta <span className="text-[#2e7d32] font-semibold underline">Kebijakan Privasi</span>.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#1b6e2e] text-white font-bold text-sm py-3.5 px-4 rounded-xl transition-all shadow-sm cursor-pointer mt-4"
              >
                Daftar
              </button>
            </form>

            <div className="text-center mt-5">
              <p className="text-xs text-[#707a6c]">
                Sudah punya akun?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="text-[#2e7d32] font-bold hover:underline cursor-pointer"
                >
                  Masuk
                </button>
              </p>
            </div>
          </div>
        )}

        {/* VIEW: OTP */}
        {currentView === 'otp' && (
          <div>
            <button
              onClick={() => onNavigate('register')}
              className="flex items-center gap-1.5 text-xs text-[#707a6c] hover:text-[#0d631b] mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali</span>
            </button>

            <div className="text-center mb-6">
              <div className="flex justify-center mb-3">
                <BersihLogo size="xl" />
              </div>
              <h2 className="font-heading font-extrabold text-xl text-[#1b1c1c]">
                Verifikasi Nomor HP
              </h2>
              <p className="text-xs text-[#707a6c] mt-1.5 leading-relaxed">
                Masukkan kode 6 digit yang telah kami kirimkan ke nomor <strong className="text-[#1b1c1c]">{regPhone || '0812-3456-7890'}</strong>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-6">
              {/* 6 Digit Inputs */}
              <div className="flex justify-between gap-2 max-w-[280px] mx-auto">
                {otpValues.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpInputsRef.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="w-10 h-12 text-center text-lg font-extrabold text-[#1b1c1c] bg-[#f3f4f6] border border-transparent rounded-xl focus:bg-white focus:border-[#2e7d32] focus:ring-2 focus:ring-[#2e7d32]/20 outline-none transition-all"
                  />
                ))}
              </div>

              <div className="text-center">
                {canResend ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOtpTimer(45);
                      setCanResend(false);
                    }}
                    className="text-xs text-[#2e7d32] font-bold hover:underline cursor-pointer"
                  >
                    Kirim Ulang Kode OTP
                  </button>
                ) : (
                  <p className="text-xs text-[#707a6c]">
                    Kirim ulang dalam <span className="font-bold text-[#1b1c1c]">{otpTimer}s</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#1b6e2e] text-white font-bold text-sm py-3.5 px-4 rounded-xl transition-all shadow-sm active:scale-98 cursor-pointer"
              >
                Verifikasi & Lanjutkan
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
