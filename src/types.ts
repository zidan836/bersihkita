export type AppView = 
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'register'
  | 'otp'
  | 'home'
  | 'edukasi'
  | 'setor-flow'
  | 'bank-sampah'
  | 'jadwal'
  | 'poin-saldo'
  | 'riwayat'
  | 'profil'
  | 'chat-ai';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
}

export type WasteCategoryType = 'organik' | 'anorganik' | 'plastik' | 'kertas' | 'logam' | 'kaca';

export interface WasteCategory {
  id: WasteCategoryType;
  name: string;
  definisi: string;
  contoh: string;
  panduan: string[];
  canDeposit: boolean;
  pointsPerKg: number;
  icon: string;
  color: string;
}

export interface BankSampah {
  id: string;
  name: string;
  address: string;
  district: string;
  distance: string;
  lat?: number;
  lng?: number;
  isOpen: boolean;
  openingHours: string;
  categories: string[];
  image: string;
  phone: string;
  rating: number;
  priceList: { name: string; price: number; unit: string }[];
}

export interface ScheduleItem {
  id: string;
  day: string;
  date: string;
  time: string;
  category: string;
  district: string;
  rtrw: string;
  officer: string;
  status: 'Terjadwal' | 'Selesai' | 'Berlangsung';
  isReminderActive?: boolean;
}

export interface TransactionItem {
  id: string;
  type: 'setor' | 'pencairan' | 'jemput';
  title: string;
  date: string;
  points: number; // positive or negative
  valueRp: number;
  weightKg?: number;
  status: 'Berhasil' | 'Proses' | 'Dibatalkan' | 'Selesai' | 'selesai';
  method?: string;
  target?: string;
  category?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  district: string;
  points: number;
  totalPointsEarned: number;
  totalPointsWithdrawn: number;
  totalWeightKg: number;
  avatar: string;
  bankAccounts: { type: string; provider: string; number: string; name: string }[];
}
