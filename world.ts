import { FamilyBackground, PersonalityTrait } from '../types/game';

export interface CountryOption {
  name: string;
  cities: string[];
  currency: string;
  firstNamesMale: string[];
  firstNamesFemale: string[];
  lastNames: string[];
}

export const COUNTRIES: CountryOption[] = [
  {
    name: 'Indonesia',
    cities: ['Jakarta', 'Surabaya', 'Bandung', 'Yogyakarta', 'Medan', 'Makassar', 'Denpasar', 'Semarang', 'Balikpapan', 'Manado'],
    currency: 'Rp',
    firstNamesMale: ['Rizky', 'Budi', 'Dimas', 'Fajar', 'Raka', 'Aditya', 'Bagas', 'Ilham', 'Reza', 'Andi', 'Hendra', 'Yoga', 'Taufik', 'Galih', 'Nanda', 'Farhan', 'Alif', 'Daffa', 'Rama', 'Bayu'],
    firstNamesFemale: ['Siti', 'Putri', 'Nadia', 'Ayu', 'Dewi', 'Rani', 'Intan', 'Citra', 'Maya', 'Salsa', 'Laras', 'Tiara', 'Alya', 'Wulan', 'Fitri', 'Nabila', 'Kirana', 'Dina', 'Keisha', 'Rina'],
    lastNames: ['Pratama', 'Saputra', 'Wijaya', 'Santoso', 'Kusuma', 'Hidayat', 'Nugroho', 'Setiawan', 'Ramadhan', 'Gunawan', 'Permana', 'Maulana', 'Lestari', 'Puspita', 'Maharani', 'Siregar', 'Lubis', 'Wibowo', 'Utomo', 'Kurniawan'],
  },
  {
    name: 'Jepang',
    cities: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Fukuoka', 'Sapporo'],
    currency: 'Rp',
    firstNamesMale: ['Haruto', 'Ren', 'Yuto', 'Sota', 'Kenji', 'Takumi', 'Kaito', 'Daiki', 'Riku', 'Hayato'],
    firstNamesFemale: ['Yui', 'Aoi', 'Hina', 'Sakura', 'Mei', 'Rina', 'Mio', 'Yuna', 'Saki', 'Kana'],
    lastNames: ['Sato', 'Suzuki', 'Takahashi', 'Tanaka', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato'],
  },
  {
    name: 'Singapura',
    cities: ['Singapura Pusat', 'Tampines', 'Woodlands', 'Jurong', 'Bedok'],
    currency: 'Rp',
    firstNamesMale: ['Ethan', 'Lucas', 'Wei Ming', 'Arif', 'Ryan', 'Daniel', 'Darren', 'Zhi Hao'],
    firstNamesFemale: ['Chloe', 'Hannah', 'Nurul', 'Mei Ling', 'Rachel', 'Grace', 'Siti', 'Jia Yi'],
    lastNames: ['Tan', 'Lim', 'Lee', 'Ng', 'Ong', 'Wong', 'Goh', 'Rahman'],
  },
  {
    name: 'Amerika Serikat',
    cities: ['New York', 'Los Angeles', 'Chicago', 'Seattle', 'Miami', 'Austin'],
    currency: 'Rp',
    firstNamesMale: ['James', 'Michael', 'Noah', 'Liam', 'Mason', 'Lucas', 'Ethan', 'Oliver', 'David', 'Logan'],
    firstNamesFemale: ['Emma', 'Olivia', 'Sophia', 'Ava', 'Mia', 'Isabella', 'Charlotte', 'Harper', 'Emily', 'Grace'],
    lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Wilson', 'Taylor'],
  },
  {
    name: 'Inggris',
    cities: ['London', 'Manchester', 'Edinburgh', 'Bristol', 'Birmingham'],
    currency: 'Rp',
    firstNamesMale: ['Arthur', 'George', 'Harry', 'Jack', 'Noah', 'Leo', 'Charlie', 'Oscar'],
    firstNamesFemale: ['Amelia', 'Isla', 'Emily', 'Ella', 'Lily', 'Charlotte', 'Freya', 'Sophie'],
    lastNames: ['Smith', 'Taylor', 'Brown', 'Davies', 'Evans', 'Thomas', 'Roberts', 'Walker'],
  },
  {
    name: 'Jerman',
    cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne'],
    currency: 'Rp',
    firstNamesMale: ['Lukas', 'Leon', 'Finn', 'Jonas', 'Max', 'Paul', 'Felix', 'Elias'],
    firstNamesFemale: ['Hannah', 'Mia', 'Emilia', 'Lina', 'Anna', 'Clara', 'Lena', 'Sophie'],
    lastNames: ['Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker'],
  },
  {
    name: 'Korea Selatan',
    cities: ['Seoul', 'Busan', 'Incheon', 'Daegu', 'Jeju'],
    currency: 'Rp',
    firstNamesMale: ['Min-jun', 'Seo-jun', 'Do-hyun', 'Ji-hoon', 'Hyun-woo', 'Tae-yang', 'Jae-min'],
    firstNamesFemale: ['Seo-yeon', 'Ji-woo', 'Ha-eun', 'Min-seo', 'Su-bin', 'Yu-jin', 'Ji-min'],
    lastNames: ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon'],
  },
];

export const FAMILY_BACKGROUNDS: FamilyBackground[] = [
  {
    id: 'miskin',
    label: 'Keluarga Miskin',
    description: 'Tumbuh dalam keterbatasan ekonomi. Daya juang tinggi, tetapi butuh kerja keras ekstra untuk bangkit.',
    startingCashRange: [0, 50_000],
    startingBankRange: [0, 200_000],
    socialStatus: 'Prasejahtera',
    statBonuses: { kebugaran: 8, kesehatan: -5, kebahagiaan: -8, reputasi: -10 },
    riskNote: 'Akses pendidikan tinggi terbatas tanpa beasiswa.',
  },
  {
    id: 'sederhana',
    label: 'Keluarga Sederhana',
    description: 'Kehidupan berkecukupan dan hangat. Orang tua bekerja keras demi masa depan anak.',
    startingCashRange: [100_000, 500_000],
    startingBankRange: [500_000, 2_500_000],
    socialStatus: 'Kelas Pekerja',
    statBonuses: { kebahagiaan: 5, energi: 5, reputasi: 0 },
    riskNote: 'Harus cermat mengelola keuangan sejak dewasa muda.',
  },
  {
    id: 'menengah',
    label: 'Keluarga Menengah',
    description: 'Lingkungan stabil dengan akses sekolah dan fasilitas kesehatan yang baik.',
    startingCashRange: [500_000, 1_500_000],
    startingBankRange: [5_000_000, 20_000_000],
    socialStatus: 'Kelas Menengah',
    statBonuses: { kecerdasan: 6, kesehatan: 6, kebahagiaan: 6, reputasi: 5 },
    riskNote: 'Ekspektasi akademik dari orang tua cukup tinggi.',
  },
  {
    id: 'kaya',
    label: 'Keluarga Kaya',
    description: 'Fasilitas lengkap, liburan rutin, dan jaringan sosial elit sejak kecil.',
    startingCashRange: [5_000_000, 15_000_000],
    startingBankRange: [150_000_000, 600_000_000],
    socialStatus: 'Elit',
    statBonuses: { penampilan: 10, kecerdasan: 8, reputasi: 18, stres: -5 },
    riskNote: 'Rentan jadi sasaran teman palsu atau pemerasan.',
  },
  {
    id: 'miliarder',
    label: 'Keluarga Miliarder',
    description: 'Lahir di puncak piramida kekayaan dengan aset global dan warisan luar biasa.',
    startingCashRange: [25_000_000, 75_000_000],
    startingBankRange: [2_000_000_000, 10_000_000_000],
    socialStatus: 'Konglomerat',
    statBonuses: { penampilan: 12, reputasi: 30, kesehatan: 10, kebahagiaan: 10 },
    riskNote: 'Sorotan media konstan dan risiko skandal warisan.',
  },
  {
    id: 'terkenal',
    label: 'Keluarga Terkenal',
    description: 'Orang tua figur publik populer. Nama belakangmu sudah dikenal luas sejak lahir.',
    startingCashRange: [2_000_000, 8_000_000],
    startingBankRange: [80_000_000, 400_000_000],
    socialStatus: 'Selebritas',
    statBonuses: { penampilan: 14, reputasi: 28, stres: 6 },
    riskNote: 'Privasi minim dan rawan kontroversi publik.',
  },
  {
    id: 'pejabat',
    label: 'Keluarga Pejabat',
    description: 'Besar di lingkaran pemerintahan dan diplomasi dengan koneksi kekuasaan yang luas.',
    startingCashRange: [2_000_000, 6_000_000],
    startingBankRange: [60_000_000, 300_000_000],
    socialStatus: 'Politik & Birokrasi',
    statBonuses: { kecerdasan: 8, reputasi: 24, stres: 4 },
    riskNote: 'Nama baik keluarga mudah terguncang skandal politik.',
  },
  {
    id: 'pengusaha',
    label: 'Keluarga Pengusaha',
    description: 'Terbiasa dengan diskusi bisnis, arus kas, dan mentalitas membangun kerajaan usaha.',
    startingCashRange: [3_000_000, 10_000_000],
    startingBankRange: [100_000_000, 500_000_000],
    socialStatus: 'Borjuis Bisnis',
    statBonuses: { kecerdasan: 10, energi: 6, reputasi: 15 },
    riskNote: 'Krisis ekonomi bisa mengguncang kekayaan keluarga.',
  },
  {
    id: 'kriminal',
    label: 'Keluarga Kriminal',
    description: 'Tumbuh di lingkungan dunia bawah. Uang cepat tersedia, tetapi hukum selalu mengintai.',
    startingCashRange: [1_000_000, 10_000_000],
    startingBankRange: [5_000_000, 50_000_000],
    socialStatus: 'Dunia Bawah',
    statBonuses: { kebugaran: 8, reputasi: -18, stres: 10, kebahagiaan: -6 },
    riskNote: 'Pengawasan polisi tinggi dan risiko bahaya sejak muda.',
  },
];

export const PERSONALITY_TRAITS: PersonalityTrait[] = [
  { id: 'ambisius', label: 'Ambisius', description: 'Haus pencapaian dan cepat naik karier.' },
  { id: 'empatik', label: 'Empatik', description: 'Mudah memahami perasaan orang lain.' },
  { id: 'logis', label: 'Logis', description: 'Tajam dalam menganalisis keputusan.' },
  { id: 'kreatif', label: 'Kreatif', description: 'Penuh ide segar dan berjiwa seni.' },
  { id: 'berani', label: 'Berani', description: 'Tidak gentar menghadapi risiko besar.' },
  { id: 'hemat', label: 'Hemat', description: 'Pandai menahan diri dan menabung.' },
  { id: 'impulsif', label: 'Impulsif', description: 'Bertindak cepat tanpa banyak pertimbangan.' },
  { id: 'kharismatik', label: 'Kharismatik', description: 'Menarik perhatian dan mudah memengaruhi orang.' },
  { id: 'perfeksionis', label: 'Perfeksionis', description: 'Standar tinggi tapi mudah stres.' },
  { id: 'ramah', label: 'Ramah', description: 'Mudah mendapatkan teman baru.' },
  { id: 'keras_kepala', label: 'Keras Kepala', description: 'Teguh pada pendirian sendiri.' },
  { id: 'santai', label: 'Santai', description: 'Jarang stres dan menikmati proses.' },
];

export const INNATE_TALENTS: string[] = [
  'Jenius Matematika',
  'Suara Emas',
  'Atlet Alami',
  'Coder Berbakat',
  'Orator Ulung',
  'Naluri Bisnis',
  'Seni & Desain',
  'Daya Tahan Tubuh Kuat',
  'Pesona Bintang',
  'Diplomat Alami',
  'Kriminal Licin',
  'Memori Fotografis',
];

export const POLITICAL_PARTIES: string[] = [
  'Partai Persatuan Nusantara',
  'Partai Demokrasi Progresif',
  'Partai Keadilan Rakyat',
  'Partai Karya Masa Depan',
  'Partai Hijau Nasional',
  'Independen',
];

export const DISEASES: { name: string; severity: number; treatmentCost: number }[] = [
  { name: 'Flu Berat', severity: 5, treatmentCost: 350_000 },
  { name: 'Tipes', severity: 10, treatmentCost: 1_500_000 },
  { name: 'Demam Berdarah', severity: 16, treatmentCost: 4_000_000 },
  { name: 'Migrain Kronis', severity: 8, treatmentCost: 1_200_000 },
  { name: 'Asma', severity: 12, treatmentCost: 2_500_000 },
  { name: 'Diabetes Tipe 2', severity: 15, treatmentCost: 5_000_000 },
  { name: 'Hipertensi', severity: 14, treatmentCost: 3_500_000 },
  { name: 'Depresi', severity: 13, treatmentCost: 3_000_000 },
  { name: 'Radang Paru', severity: 20, treatmentCost: 9_000_000 },
  { name: 'Penyakit Jantung', severity: 28, treatmentCost: 35_000_000 },
  { name: 'Gagal Ginjal', severity: 32, treatmentCost: 55_000_000 },
];

export const MARKET_STOCKS: { symbol: string; name: string; basePrice: number; volatility: number }[] = [
  { symbol: 'BBRI', name: 'Bank Rakyat Nusantara', basePrice: 5_400, volatility: 0.14 },
  { symbol: 'TLKM', name: 'Telkom Digital', basePrice: 3_900, volatility: 0.16 },
  { symbol: 'ASII', name: 'Astra Otomotif', basePrice: 6_200, volatility: 0.15 },
  { symbol: 'GOTO', name: 'Nusantara Tech', basePrice: 1_200, volatility: 0.34 },
  { symbol: 'EMTK', name: 'Media Kreatif Tbk', basePrice: 2_600, volatility: 0.25 },
  { symbol: 'KLBF', name: 'Medika Farma', basePrice: 1_900, volatility: 0.12 },
  { symbol: 'BTCX', name: 'Kripto BitX', basePrice: 95_000_000, volatility: 0.45 },
  { symbol: 'GOLD', name: 'Emas Digital Global', basePrice: 1_350_000, volatility: 0.08 },
];

export const BUSINESS_SECTORS: { name: string; minCapital: number; baseMargin: number }[] = [
  { name: 'Kafe & Kuliner', minCapital: 25_000_000, baseMargin: 0.22 },
  { name: 'Startup Aplikasi', minCapital: 80_000_000, baseMargin: 0.30 },
  { name: 'Toko Fashion', minCapital: 35_000_000, baseMargin: 0.20 },
  { name: 'Logistik & Kurir', minCapital: 120_000_000, baseMargin: 0.18 },
  { name: 'Klinik Kesehatan', minCapital: 250_000_000, baseMargin: 0.26 },
  { name: 'Properti & Kos', minCapital: 300_000_000, baseMargin: 0.24 },
  { name: 'Studio Kreatif', minCapital: 50_000_000, baseMargin: 0.28 },
  { name: 'Agribisnis Modern', minCapital: 90_000_000, baseMargin: 0.21 },
];

export const GLOBAL_HEADLINES: string[] = [
  'Pertumbuhan ekonomi digital Asia Tenggara melampaui ekspektasi.',
  'Bank sentral menahan suku bunga di tengah tren inflasi stabil.',
  'Gelombang inovasi AI membuka ribuan lapangan kerja baru.',
  'Harga properti perkotaan meningkat pesat tahun ini.',
  'Pasar saham mencatat reli kuat berkat sektor energi hijau.',
  'Sektor pariwisata mencetak rekor kunjungan internasional.',
  'Biaya hidup di kota besar mengalami penyesuaian ringan.',
  'Investasi startup lokal kembali meningkat setelah periode tenang.',
  'Tekanan resesi global memicu kehati-hatian pelaku pasar.',
  'Pemerintah memperluas program beasiswa teknologi dan medis.',
];
