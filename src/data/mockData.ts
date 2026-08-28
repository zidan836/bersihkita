import { WasteCategory, BankSampah, ScheduleItem, TransactionItem, UserProfile } from '../types';

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'organik',
    name: 'Organik',
    definisi: 'Sampah yang berasal dari sisa makhluk hidup dan mudah terurai secara alami.',
    contoh: 'Sisa makanan, kulit buah, potongan sayuran, daun kering.',
    panduan: [
      'Pastikan tidak tercampur sampah plastik',
      'Buang cairan berlebih',
      'Gunakan wadah tertutup'
    ],
    canDeposit: true,
    pointsPerKg: 60,
    icon: 'compost',
    color: '#0d631b'
  },
  {
    id: 'anorganik',
    name: 'Anorganik',
    definisi: 'Sampah yang tidak mudah terurai secara alami dan membutuhkan proses industri untuk diolah.',
    contoh: 'Styrofoam, bungkus snack (multi-layer), sedotan, alat tulis bekas.',
    panduan: [
      'Bersihkan dari sisa makanan',
      'Kumpulkan berdasarkan jenis material',
      'Pastikan dalam keadaan kering'
    ],
    canDeposit: true,
    pointsPerKg: 50,
    icon: 'category',
    color: '#334d37'
  },
  {
    id: 'plastik',
    name: 'Plastik',
    definisi: 'Material polimer sintetis yang ringan, kuat, dan mudah dibentuk. Sering digunakan untuk kemasan.',
    contoh: 'Botol minuman (PET), kantong kresek, wadah makanan, gelas plastik.',
    panduan: [
      'Kosong, bersih, dan kering',
      'Pisahkan tutup dan label',
      'Remukkan botol untuk menghemat ruang'
    ],
    canDeposit: true,
    pointsPerKg: 100,
    icon: 'recycling',
    color: '#0d631b'
  },
  {
    id: 'kertas',
    name: 'Kertas',
    definisi: 'Material berbahan dasar serat kayu yang dapat didaur ulang menjadi produk kertas baru.',
    contoh: 'Koran, majalah, kardus, kertas HVS, brosur.',
    panduan: [
      'Lepaskan staples atau isolasi',
      'Lipat kardus agar hemat tempat',
      'Jaga agar tetap kering dan tidak berminyak'
    ],
    canDeposit: true,
    pointsPerKg: 80,
    icon: 'description',
    color: '#2e7d32'
  },
  {
    id: 'logam',
    name: 'Logam',
    definisi: 'Material logam yang memiliki nilai ekonomi tinggi dan dapat didaur ulang tanpa batas waktu.',
    contoh: 'Kaleng minuman, aluminium foil, sendok bekas, tutup botol logam, kawat.',
    panduan: [
      'Bilas sisa minuman/makanan',
      'Pipihkan kaleng jika memungkinkan',
      'Pisahkan logam jenis aluminium dan besi'
    ],
    canDeposit: true,
    pointsPerKg: 250,
    icon: 'hardware',
    color: '#4a654e'
  },
  {
    id: 'kaca',
    name: 'Kaca',
    definisi: 'Material bening atau berwarna yang berasal dari olahan pasir kuarsa, sangat aman untuk didaur ulang.',
    contoh: 'Botol sirup, toples selai, botol parfum, gelas kaca.',
    panduan: [
      'Lepaskan tutup botol',
      'Bersihkan bagian dalam botol',
      'Hati-hati jika ada bagian yang retak'
    ],
    canDeposit: true,
    pointsPerKg: 70,
    icon: 'wine_bar',
    color: '#127f26'
  }
];

export const INITIAL_BANK_SAMPAH: BankSampah[] = [
  {
    id: 'bs-1',
    name: 'Bank Sampah Sejahtera',
    address: 'Jl. Terusan Gegerkalong Hilir No. 45, RT 03/RW 02',
    district: 'Kec. Sukasari',
    distance: '1,2 km',
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam'],
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
    phone: '0812-3456-7890',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik PET Bersih', price: 2500, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1800, unit: 'kg' },
      { name: 'Kaleng Aluminium', price: 12000, unit: 'kg' },
      { name: 'Kertas HVS/Buku Bekas', price: 1500, unit: 'kg' }
    ]
  },
  {
    id: 'bs-2',
    name: 'Bank Sampah Melati',
    address: 'Komplek Melati Asri Blok B No. 12',
    district: 'Kec. Sukasari',
    distance: '2,5 km',
    isOpen: false,
    openingHours: 'Tutup • Buka besok 08.00',
    categories: ['Plastik', 'Kaca', 'Organik'],
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    phone: '0813-9876-5432',
    rating: 4.7,
    priceList: [
      { name: 'Botol Plastik Campur', price: 2000, unit: 'kg' },
      { name: 'Botol Kaca Bening/Warna', price: 800, unit: 'kg' },
      { name: 'Sisa Makanan Kompos', price: 500, unit: 'kg' }
    ]
  },
  {
    id: 'bs-3',
    name: 'Bank Sampah Lestari Hijau',
    address: 'Jl. Surya Sumantri No. 88',
    district: 'Kec. Sukasari',
    distance: '0,8 km',
    isOpen: true,
    openingHours: 'Buka hingga 17.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kaca', 'Organik'],
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=600&q=80',
    phone: '0857-1122-3344',
    rating: 5.0,
    priceList: [
      { name: 'Plastik HD/Kresek Bersih', price: 1200, unit: 'kg' },
      { name: 'Koran & Majalah', price: 1600, unit: 'kg' },
      { name: 'Besi Padat/Paku', price: 4500, unit: 'kg' }
    ]
  },
  {
    id: 'bs-4',
    name: 'Bank Sampah Mandiri Bersih',
    address: 'Jl. Rajawali Barat No. 24',
    district: 'Kec. Andir',
    distance: '3,8 km',
    isOpen: true,
    openingHours: 'Buka hingga 15.00',
    categories: ['Plastik', 'Logam', 'Elektronik'],
    image: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?auto=format&fit=crop&w=600&q=80',
    phone: '0821-5566-7788',
    rating: 4.8,
    priceList: [
      { name: 'Aki & Komponen Logam', price: 15000, unit: 'kg' },
      { name: 'Plastik Emberan', price: 2800, unit: 'kg' }
    ]
  }
];

export const INITIAL_SCHEDULES: ScheduleItem[] = [
  {
    id: 'sch-1',
    day: 'Senin',
    date: 'Senin, 25 Agustus',
    time: '07.00 – 09.00 WIB',
    category: 'Plastik & Anorganik',
    district: 'Kec. Sukasari',
    rtrw: 'RT 03 / RW 02',
    officer: 'Bpk. Herman',
    status: 'Terjadwal',
    isReminderActive: false
  },
  {
    id: 'sch-2',
    day: 'Rabu',
    date: 'Rabu, 27 Agustus',
    time: '08.00 – 10.00 WIB',
    category: 'Organik',
    district: 'Kec. Sukasari',
    rtrw: 'RT 03 / RW 02',
    officer: 'Bpk. Supardi',
    status: 'Terjadwal',
    isReminderActive: false
  },
  {
    id: 'sch-3',
    day: 'Jumat',
    date: 'Jumat, 29 Agustus',
    time: '07.30 – 09.30 WIB',
    category: 'Kertas & Logam',
    district: 'Kec. Sukasari',
    rtrw: 'RT 03 / RW 02',
    officer: 'Bpk. Joko',
    status: 'Terjadwal',
    isReminderActive: false
  },
  {
    id: 'sch-4',
    day: 'Senin',
    date: 'Senin, 1 September',
    time: '08.00 – 10.00 WIB',
    category: 'Semua Kategori Sampah',
    district: 'Kec. Andir',
    rtrw: 'RT 01 / RW 04',
    officer: 'Bpk. Dedi',
    status: 'Terjadwal',
    isReminderActive: false
  }
];

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'trx-1',
    type: 'setor',
    title: 'Setor Sampah Kertas',
    date: '12 Okt 2023, 10:30',
    points: 2500,
    valueRp: 2500,
    weightKg: 5.2,
    status: 'Berhasil',
    category: 'Kertas'
  },
  {
    id: 'trx-2',
    type: 'pencairan',
    title: 'Pencairan ke OVO',
    date: '11 Okt 2023, 15:45',
    points: -50000,
    valueRp: -50000,
    status: 'Proses',
    method: 'OVO',
    target: '0812***345'
  },
  {
    id: 'trx-3',
    type: 'jemput',
    title: 'Penjemputan Sampah',
    date: '09 Okt 2023, 08:00',
    points: 0,
    valueRp: 0,
    status: 'Dibatalkan',
    category: 'Campuran'
  },
  {
    id: 'trx-4',
    type: 'setor',
    title: 'Setor Sampah Plastik',
    date: 'Hari ini, 10:30 WIB',
    points: 150,
    valueRp: 150,
    weightKg: 2.5,
    status: 'Berhasil',
    category: 'Plastik'
  },
  {
    id: 'trx-5',
    type: 'pencairan',
    title: 'Pencairan ke Bank BCA',
    date: 'Kemarin, 14:15 WIB',
    points: -5000,
    valueRp: -5000,
    status: 'Berhasil',
    method: 'BCA',
    target: '8910***123'
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Zaidan',
  email: 'zaidan.eco@email.com',
  phone: '+62 812-3456-7890',
  address: 'Jl. Terusan Gegerkalong No. 18, RT 03/RW 02',
  district: 'Kec. Sukasari',
  points: 12500,
  totalPointsEarned: 45000,
  totalPointsWithdrawn: 32500,
  totalWeightKg: 12.5,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  bankAccounts: [
    { type: 'ewallet', provider: 'GoPay', number: '0812-3456-7890', name: 'Zaidan Pratama' },
    { type: 'ewallet', provider: 'OVO', number: '0812-3456-7890', name: 'Zaidan Pratama' },
    { type: 'bank', provider: 'Bank BCA', number: '8910283921', name: 'Zaidan Pratama' }
  ]
};

export const INITIAL_USER_PROFILE = INITIAL_USER;

