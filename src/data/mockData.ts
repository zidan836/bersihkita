import { WasteCategory, BankSampah, ScheduleItem, TransactionItem, UserProfile } from '../types';
import imgGedawang from '../assets/images/bank_gedawang_asri_1787890777354.jpg';
import imgPandhawa from '../assets/images/bank_pandhawa_1787890750603.jpg';
import imgAlamanda from '../assets/images/bank_alamanda_1787890736600.jpg';
import imgBerkahKontainer from '../assets/images/bank_berkah_kontainer_1788148213698.jpg';
import imgResikBecikReal from '../assets/images/bank_resik_becik_real_1788148234953.jpg';
import imgTheGadeReal from '../assets/images/bank_the_gade_real_1788148255111.jpg';
import imgLumintuMijen from '../assets/images/bank_lumintu_mijen_1788148276838.jpg';
import imgOmahResik from '../assets/images/bank_omah_resik_1788148295802.jpg';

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
    id: 'bs-the-gade',
    name: 'Bank Sampah The Gade Clean & Gold',
    address: 'Jl. Bukit Sendangmulyo, Kec. Tembalang, Kota Semarang',
    district: 'Kec. Tembalang',
    distance: '3,1 km',
    lat: -7.0385,
    lng: 110.4552,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Logam', 'Kertas', 'Emas Daur Ulang'],
    image: imgTheGadeReal,
    phone: '0812-9988-7766',
    rating: 5.0,
    priceList: [
      { name: 'Botol Plastik PET Bening', price: 2700, unit: 'kg' },
      { name: 'Kaleng Logam & Aluminium', price: 12500, unit: 'kg' },
      { name: 'Kardus Box Bersih', price: 1900, unit: 'kg' },
      { name: 'Konversi Saldo Emas Pegadaian', price: 11000, unit: 'gram' }
    ]
  },
  {
    id: 'bs-resik-becik-krobokan',
    name: 'Bank Sampah Resik Becik (Krobokan)',
    address: 'Jl. Cokrokembang No. 11, Krobokan, Kec. Semarang Barat, Kota Semarang',
    district: 'Kec. Semarang Barat',
    distance: '4,6 km',
    lat: -6.9748,
    lng: 110.3982,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Minyak Jelantah', 'Logam'],
    image: imgResikBecikReal,
    phone: '0821-3377-6655',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik PET / Mineral', price: 2600, unit: 'kg' },
      { name: 'Minyak Jelantah Bersih', price: 6800, unit: 'liter' },
      { name: 'Kardus Box Cokelat', price: 1900, unit: 'kg' },
      { name: 'Koran & Majalah Bekas', price: 1700, unit: 'kg' }
    ]
  },
  {
    id: 'bs-berkah-kontainer',
    name: 'Bank Sampah Berkah (Kontainer Edukasi)',
    address: 'Kawasan Taman Hijau Kota, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '1,5 km',
    lat: -7.0712,
    lng: 110.4225,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Organik', 'Logam'],
    image: imgBerkahKontainer,
    phone: '0813-2899-7788',
    rating: 4.9,
    priceList: [
      { name: 'Botol PET Bersih', price: 2600, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1850, unit: 'kg' },
      { name: 'Sampah Organik Kompos', price: 600, unit: 'kg' },
      { name: 'Kaleng Minuman Aluminium', price: 12000, unit: 'kg' }
    ]
  },
  {
    id: 'bs-lumintu',
    name: 'Bank Sampah Lumintu',
    address: 'Jl. Raya Mijen No. 12, Kel. Jatisari, Kec. Mijen, Kota Semarang',
    district: 'Kec. Mijen',
    distance: '6,2 km',
    lat: -7.0624,
    lng: 110.3182,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Organik'],
    image: imgLumintuMijen,
    phone: '0813-2899-4321',
    rating: 4.9,
    priceList: [
      { name: 'Botol PET Bening Bersih', price: 2600, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1800, unit: 'kg' },
      { name: 'Kaleng Minuman Aluminium', price: 12000, unit: 'kg' },
      { name: 'Sampah Organik Kompos', price: 600, unit: 'kg' }
    ]
  },
  {
    id: 'bs-omah-resik',
    name: 'Bank Sampah Omah Resik',
    address: 'Jl. Majapahit Raya / Tlogosari Kulon, Kec. Pedurungan, Kota Semarang',
    district: 'Kec. Pedurungan',
    distance: '6,5 km',
    lat: -7.0015,
    lng: 110.4682,
    isOpen: true,
    openingHours: 'Buka hingga 17.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Elektronik'],
    image: imgOmahResik,
    phone: '0812-8877-6655',
    rating: 5.0,
    priceList: [
      { name: 'Sampah Elektronik / E-Waste', price: 8500, unit: 'kg' },
      { name: 'Botol Plastik Bersih', price: 2500, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1850, unit: 'kg' }
    ]
  },
  {
    id: 'bs-gedawang-asri',
    name: 'Bank Sampah Gedawang Asri',
    address: 'Tejosari 2, Gedawang, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '0,8 km',
    lat: -7.0782,
    lng: 110.4285,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Anorganik'],
    image: imgGedawang,
    phone: '0812-2589-4100',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik PET Bersih', price: 2500, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1800, unit: 'kg' },
      { name: 'Kaleng Aluminium', price: 12000, unit: 'kg' },
      { name: 'Kertas HVS & Buku Bekas', price: 1500, unit: 'kg' }
    ]
  },
  {
    id: 'bs-pandawa-berjaya',
    name: 'Bank Sampah Pandawa Berjaya',
    address: 'Jl. Parikesit No. 7 RT 10 RW 02, Kelurahan Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '1,3 km',
    lat: -7.0631,
    lng: 110.4198,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kaca'],
    image: imgPandhawa,
    phone: '0813-9022-7711',
    rating: 4.8,
    priceList: [
      { name: 'Botol & Gelas Plastik Bersih', price: 2400, unit: 'kg' },
      { name: 'Kardus & Kertas Campur', price: 1700, unit: 'kg' },
      { name: 'Besi & Kaleng Logam', price: 4500, unit: 'kg' },
      { name: 'Botol Kaca Bening/Warna', price: 800, unit: 'kg' }
    ]
  },
  {
    id: 'bs-alamanda',
    name: 'Bank Sampah Alamanda',
    address: 'Jl. Sekaran Raya No. 45, Sekaran, Kec. Gunungpati, Kota Semarang',
    district: 'Kec. Gunungpati',
    distance: '2,9 km',
    lat: -7.0548,
    lng: 110.3921,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kaca'],
    image: imgAlamanda,
    phone: '0812-3490-1122',
    rating: 4.8,
    priceList: [
      { name: 'Botol & Gelas Mineral Bersih', price: 2500, unit: 'kg' },
      { name: 'Kertas HVS & Buku Bekas', price: 1600, unit: 'kg' },
      { name: 'Botol Kaca Bening', price: 800, unit: 'kg' }
    ]
  },
  {
    id: 'bs-mangunsari',
    name: 'Bank Sampah Mangunsari',
    address: 'RT 06 RW 01, Kelurahan Mangunsari, Kec. Gunungpati, Kota Semarang',
    district: 'Kec. Gunungpati',
    distance: '2,1 km',
    lat: -7.0725,
    lng: 110.3789,
    isOpen: true,
    openingHours: 'Buka hingga 15.30',
    categories: ['Plastik', 'Kertas', 'Organik', 'Logam'],
    image: imgLumintuMijen,
    phone: '0857-4188-9920',
    rating: 4.9,
    priceList: [
      { name: 'Kardus Box & Karton Tebal', price: 1900, unit: 'kg' },
      { name: 'Botol Plastik PET / Mineral', price: 2600, unit: 'kg' },
      { name: 'Sampah Organik Olahan Kompos', price: 600, unit: 'kg' },
      { name: 'Kaleng Minuman Aluminium', price: 11500, unit: 'kg' }
    ]
  },
  {
    id: 'bs-payung-lestari',
    name: 'Bank Sampah Payung Lestari',
    address: 'Jl. Pudakpayung Asri RT 02 RW 03, Kel. Pudakpayung, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '1,8 km',
    lat: -7.0945,
    lng: 110.4172,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kaca'],
    image: imgTheGadeReal,
    phone: '0877-3312-5544',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik PET Bening', price: 2550, unit: 'kg' },
      { name: 'Kardus Box Bekas', price: 1800, unit: 'kg' },
      { name: 'Pecahan Botol Kaca', price: 700, unit: 'kg' }
    ]
  },
  {
    id: 'bs-ngudi-lestari',
    name: 'Bank Sampah Ngudi Lestari',
    address: 'RT 03 RW 04, Kelurahan Tinjomoyo, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '2,6 km',
    lat: -7.0392,
    lng: 110.4124,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Minyak Jelantah', 'Logam'],
    image: imgResikBecikReal,
    phone: '0858-6612-9087',
    rating: 4.9,
    priceList: [
      { name: 'Minyak Jelantah Bersih', price: 6500, unit: 'liter' },
      { name: 'Botol Plastik PET', price: 2500, unit: 'kg' },
      { name: 'Kardus Gelombang Tebal', price: 1850, unit: 'kg' }
    ]
  },
  {
    id: 'bs-tinjomoyo-asri',
    name: 'Bank Sampah Tinjomoyo Asri',
    address: 'Jl. Tinjomoyo Barat No. 8, Kelurahan Tinjomoyo, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '2,3 km',
    lat: -7.0435,
    lng: 110.4168,
    isOpen: true,
    openingHours: 'Buka hingga 15.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Organik'],
    image: imgBerkahKontainer,
    phone: '0812-7788-3344',
    rating: 4.8,
    priceList: [
      { name: 'Botol Plastik Campur', price: 2300, unit: 'kg' },
      { name: 'Kertas Koran & Majalah', price: 1500, unit: 'kg' },
      { name: 'Kaleng Logam & Seng', price: 3800, unit: 'kg' }
    ]
  },
  {
    id: 'bs-uwuh-kencana',
    name: 'Bank Sampah Uwuh Kencana',
    address: 'Jl. Perintis Kemerdekaan RW 05, Kel. Pudakpayung, Kec. Banyumanik, Kota Semarang',
    district: 'Kec. Banyumanik',
    distance: '2,2 km',
    lat: -7.0988,
    lng: 110.4145,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Kertas', 'Minyak Jelantah', 'Kardus'],
    image: imgGedawang,
    phone: '0813-8822-1919',
    rating: 4.9,
    priceList: [
      { name: 'Minyak Goreng Bekas/Jelantah', price: 6800, unit: 'liter' },
      { name: 'Kardus Box Cokelat', price: 1900, unit: 'kg' },
      { name: 'Plastik HD / Kresek Bersih', price: 1200, unit: 'kg' }
    ]
  },
  {
    id: 'bs-mulyo-sedoyo',
    name: 'Bank Sampah Mulyo Sedoyo',
    address: 'RW 02, Kelurahan Brumbungan, Kec. Semarang Tengah, Kota Semarang',
    district: 'Kec. Semarang Tengah',
    distance: '5,8 km',
    lat: -6.9825,
    lng: 110.4284,
    isOpen: true,
    openingHours: 'Buka hingga 17.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Minyak Jelantah'],
    image: imgResikBecikReal,
    phone: '0822-4455-6677',
    rating: 4.8,
    priceList: [
      { name: 'Botol Plastik PET', price: 2500, unit: 'kg' },
      { name: 'Kertas HVS & Arsip Kantor', price: 2000, unit: 'kg' },
      { name: 'Minyak Jelantah', price: 6500, unit: 'liter' }
    ]
  },
  {
    id: 'bs-resik-sejahtera',
    name: 'Bank Sampah Resik Sejahtera',
    address: 'RT 02 RW 01, Kelurahan Polaman, Kec. Mijen, Kota Semarang',
    district: 'Kec. Mijen',
    distance: '7,1 km',
    lat: -7.0745,
    lng: 110.3289,
    isOpen: true,
    openingHours: 'Buka hingga 15.30',
    categories: ['Plastik', 'Kertas', 'Organik', 'Logam'],
    image: imgLumintuMijen,
    phone: '0852-9900-1123',
    rating: 4.7,
    priceList: [
      { name: 'Botol Minuman Plastik', price: 2400, unit: 'kg' },
      { name: 'Kardus dan Buku', price: 1750, unit: 'kg' },
      { name: 'Kompos Pupuk Organik', price: 700, unit: 'kg' }
    ]
  },
  {
    id: 'bs-mekar-abadi',
    name: 'Bank Sampah Mekar Abadi',
    address: 'Jl. Karanganyar Gunung No. 24, Kec. Candisari, Kota Semarang',
    district: 'Kec. Candisari',
    distance: '4,2 km',
    lat: -7.0182,
    lng: 110.4241,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Anorganik'],
    image: imgOmahResik,
    phone: '0813-6677-8899',
    rating: 4.8,
    priceList: [
      { name: 'Botol Plastik PET', price: 2500, unit: 'kg' },
      { name: 'Kardus & Kertas Campur', price: 1700, unit: 'kg' },
      { name: 'Besi / Kaleng Logam', price: 4200, unit: 'kg' }
    ]
  },
  {
    id: 'bs-teratai',
    name: 'Bank Sampah Teratai',
    address: 'Jl. Pleburan Barat No. 16, Kel. Pleburan, Kec. Semarang Selatan, Kota Semarang',
    district: 'Kec. Semarang Selatan',
    distance: '4,9 km',
    lat: -6.9945,
    lng: 110.4215,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kaca'],
    image: imgAlamanda,
    phone: '0878-1122-3344',
    rating: 4.9,
    priceList: [
      { name: 'Botol Minuman PET', price: 2600, unit: 'kg' },
      { name: 'Kertas HVS Bekas Kantor', price: 2000, unit: 'kg' },
      { name: 'Botol Sirup & Kecap Kaca', price: 850, unit: 'kg' }
    ]
  },
  {
    id: 'bs-adi-dharma',
    name: 'Bank Sampah Adi Dharma',
    address: 'Jl. Puspowarno Raya No. 32, Bojongsalaman, Kec. Semarang Barat, Kota Semarang',
    district: 'Kec. Semarang Barat',
    distance: '6,1 km',
    lat: -6.9882,
    lng: 110.3985,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Minyak Jelantah'],
    image: imgResikBecikReal,
    phone: '0812-4433-2211',
    rating: 4.8,
    priceList: [
      { name: 'Minyak Jelantah', price: 6700, unit: 'liter' },
      { name: 'Botol Plastik & Tutup', price: 2500, unit: 'kg' },
      { name: 'Kardus Box Bekas', price: 1800, unit: 'kg' }
    ]
  },
  {
    id: 'bs-raflesia',
    name: 'Bank Sampah Raflesia',
    address: 'Jl. Prof. Dr. Hamka No. 88, Tambakaji, Kec. Ngaliyan, Kota Semarang',
    district: 'Kec. Ngaliyan',
    distance: '5,5 km',
    lat: -7.0084,
    lng: 110.3472,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Kertas', 'Logam', 'Kardus'],
    image: imgTheGadeReal,
    phone: '0856-1122-9988',
    rating: 4.9,
    priceList: [
      { name: 'Kardus Box Cokelat', price: 1900, unit: 'kg' },
      { name: 'Botol Plastik PET Bening', price: 2550, unit: 'kg' },
      { name: 'Kaleng Aluminium', price: 11800, unit: 'kg' }
    ]
  },
  {
    id: 'bs-ajiguna',
    name: 'Bank Sampah Ajiguna',
    address: 'Jl. Bandarharjo Selatan RT 04 RW 02, Kel. Bandarharjo, Kec. Semarang Utara, Kota Semarang',
    district: 'Kec. Semarang Utara',
    distance: '7,8 km',
    lat: -6.9582,
    lng: 110.4178,
    isOpen: true,
    openingHours: 'Buka hingga 17.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Anorganik'],
    image: imgBerkahKontainer,
    phone: '0813-5566-7788',
    rating: 4.7,
    priceList: [
      { name: 'Botol Plastik PET & Mineral', price: 2450, unit: 'kg' },
      { name: 'Kardus dan Kertas Bekas', price: 1750, unit: 'kg' },
      { name: 'Besi Logam Tua', price: 4400, unit: 'kg' }
    ]
  },
  {
    id: 'bs-bendan-duwur',
    name: 'Bank Sampah Bendan Duwur (RW 3)',
    address: 'Balai Warga RW 03, Kelurahan Bendan Duwur, Kec. Gajahmungkur, Kota Semarang',
    district: 'Kec. Gajahmungkur',
    distance: '3,8 km',
    lat: -7.0165,
    lng: 110.3952,
    isOpen: true,
    openingHours: 'Buka hingga 15.30',
    categories: ['Plastik', 'Kertas', 'Organik', 'Logam'],
    image: imgPandhawa,
    phone: '0857-9988-1122',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik Bening', price: 2500, unit: 'kg' },
      { name: 'Kardus Box Tebal', price: 1850, unit: 'kg' },
      { name: 'Pupuk Kompos Organik', price: 650, unit: 'kg' }
    ]
  },
  {
    id: 'bs-jatibarang',
    name: 'Bank Sampah Jatibarang (RW 3)',
    address: 'Jl. Jatibarang Raya RW 03, Kelurahan Jatibarang, Kec. Mijen, Kota Semarang',
    district: 'Kec. Mijen',
    distance: '5,9 km',
    lat: -7.0298,
    lng: 110.3395,
    isOpen: true,
    openingHours: 'Buka hingga 16.00',
    categories: ['Plastik', 'Kertas', 'Logam', 'Organik'],
    image: imgLumintuMijen,
    phone: '0812-7711-4455',
    rating: 4.8,
    priceList: [
      { name: 'Botol PET & Cup Plastik', price: 2400, unit: 'kg' },
      { name: 'Kardus dan Kertas Koran', price: 1700, unit: 'kg' },
      { name: 'Logam Kaleng & Besi', price: 4300, unit: 'kg' }
    ]
  },
  {
    id: 'bs-arta-lestari',
    name: 'Bank Sampah Arta Lestari',
    address: 'Jl. Prof. Soedarto No. 50, Kel. Bulusan, Kec. Tembalang, Kota Semarang',
    district: 'Kec. Tembalang',
    distance: '3,5 km',
    lat: -7.0542,
    lng: 110.4485,
    isOpen: true,
    openingHours: 'Buka hingga 16.30',
    categories: ['Plastik', 'Kertas', 'Logam', 'Botol Kaca'],
    image: imgGedawang,
    phone: '0856-4433-2211',
    rating: 4.9,
    priceList: [
      { name: 'Botol Plastik PET Bening', price: 2600, unit: 'kg' },
      { name: 'Kertas Arsip Kuliah & HVS', price: 2000, unit: 'kg' },
      { name: 'Kardus Box Cokelat', price: 1850, unit: 'kg' },
      { name: 'Botol Kaca Minuman', price: 800, unit: 'kg' }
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
    district: 'Kec. Banyumanik',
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
    district: 'Kec. Banyumanik',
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
    district: 'Kec. Gunungpati',
    rtrw: 'RT 06 / RW 01',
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
    district: 'Kec. Semarang Timur',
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
  name: 'Zaidan Pratama',
  email: 'zaidan.eco@email.com',
  phone: '+62 812-3456-7890',
  address: 'Jl. Tejosari No. 18, RT 02/RW 03, Gedawang, Banyumanik',
  district: 'Kec. Banyumanik',
  points: 12500,
  totalPointsEarned: 12500,
  totalPointsWithdrawn: 5000,
  totalWeightKg: 12.5,
  avatar: '', // Default without photo (Google-style neutral avatar)
  bankAccounts: [
    { type: 'ewallet', provider: 'GoPay', number: '0812-3456-7890', name: 'Zaidan Pratama' },
    { type: 'ewallet', provider: 'OVO', number: '0812-3456-7890', name: 'Zaidan Pratama' },
    { type: 'bank', provider: 'Bank BCA', number: '8910283921', name: 'Zaidan Pratama' }
  ]
};

export const INITIAL_USER_PROFILE = INITIAL_USER;

