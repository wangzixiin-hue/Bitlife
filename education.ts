import { MajorDefinition } from '../types/game';

export const MAJORS: MajorDefinition[] = [
  { id: 'kedokteran', name: 'Kedokteran', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 45_000_000, difficulty: 92, requiredSmarts: 78, careerCategories: ['Medis'] },
  { id: 'kedokteran_gigi', name: 'Kedokteran Gigi', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 40_000_000, difficulty: 85, requiredSmarts: 72, careerCategories: ['Medis'] },
  { id: 'keperawatan', name: 'Keperawatan', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 14_000_000, difficulty: 62, requiredSmarts: 52, careerCategories: ['Medis'] },
  { id: 'farmasi', name: 'Farmasi', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 22_000_000, difficulty: 78, requiredSmarts: 66, careerCategories: ['Medis'] },
  { id: 'kesehatan_masyarakat', name: 'Kesehatan Masyarakat', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 15_000_000, difficulty: 58, requiredSmarts: 50, careerCategories: ['Medis', 'Pemerintahan'] },
  { id: 'gizi', name: 'Ilmu Gizi', faculty: 'Kedokteran & Kesehatan', tuitionPerYear: 16_000_000, difficulty: 60, requiredSmarts: 52, careerCategories: ['Medis', 'Olahraga'] },

  { id: 'hukum', name: 'Ilmu Hukum', faculty: 'Hukum & Politik', tuitionPerYear: 18_000_000, difficulty: 74, requiredSmarts: 62, careerCategories: ['Hukum', 'Pemerintahan'] },
  { id: 'ilmu_politik', name: 'Ilmu Politik', faculty: 'Hukum & Politik', tuitionPerYear: 15_000_000, difficulty: 60, requiredSmarts: 55, careerCategories: ['Pemerintahan', 'Hukum'] },
  { id: 'hubungan_internasional', name: 'Hubungan Internasional', faculty: 'Hukum & Politik', tuitionPerYear: 20_000_000, difficulty: 66, requiredSmarts: 60, careerCategories: ['Pemerintahan', 'Bisnis'] },
  { id: 'administrasi_publik', name: 'Administrasi Publik', faculty: 'Hukum & Politik', tuitionPerYear: 13_000_000, difficulty: 55, requiredSmarts: 48, careerCategories: ['Pemerintahan'] },
  { id: 'kriminologi', name: 'Kriminologi', faculty: 'Hukum & Politik', tuitionPerYear: 16_000_000, difficulty: 64, requiredSmarts: 56, careerCategories: ['Kepolisian', 'Hukum'] },

  { id: 'informatika', name: 'Teknik Informatika', faculty: 'Teknologi & Teknik', tuitionPerYear: 24_000_000, difficulty: 80, requiredSmarts: 68, careerCategories: ['Teknologi'] },
  { id: 'sistem_informasi', name: 'Sistem Informasi', faculty: 'Teknologi & Teknik', tuitionPerYear: 20_000_000, difficulty: 68, requiredSmarts: 58, careerCategories: ['Teknologi', 'Bisnis'] },
  { id: 'data_science', name: 'Sains Data & AI', faculty: 'Teknologi & Teknik', tuitionPerYear: 28_000_000, difficulty: 86, requiredSmarts: 74, careerCategories: ['Teknologi'] },
  { id: 'teknik_sipil', name: 'Teknik Sipil', faculty: 'Teknologi & Teknik', tuitionPerYear: 22_000_000, difficulty: 78, requiredSmarts: 64, careerCategories: ['Umum', 'Bisnis'] },
  { id: 'teknik_mesin', name: 'Teknik Mesin', faculty: 'Teknologi & Teknik', tuitionPerYear: 22_000_000, difficulty: 80, requiredSmarts: 66, careerCategories: ['Transportasi', 'Umum'] },
  { id: 'teknik_elektro', name: 'Teknik Elektro', faculty: 'Teknologi & Teknik', tuitionPerYear: 23_000_000, difficulty: 82, requiredSmarts: 68, careerCategories: ['Teknologi', 'Umum'] },
  { id: 'arsitektur', name: 'Arsitektur', faculty: 'Teknologi & Teknik', tuitionPerYear: 26_000_000, difficulty: 76, requiredSmarts: 62, careerCategories: ['Bisnis', 'Hiburan'] },
  { id: 'penerbangan', name: 'Teknik Penerbangan', faculty: 'Teknologi & Teknik', tuitionPerYear: 38_000_000, difficulty: 84, requiredSmarts: 72, careerCategories: ['Transportasi', 'Militer'] },

  { id: 'ekonomi', name: 'Ilmu Ekonomi', faculty: 'Ekonomi & Bisnis', tuitionPerYear: 18_000_000, difficulty: 70, requiredSmarts: 60, careerCategories: ['Bisnis', 'Pemerintahan'] },
  { id: 'bisnis', name: 'Manajemen Bisnis', faculty: 'Ekonomi & Bisnis', tuitionPerYear: 20_000_000, difficulty: 62, requiredSmarts: 52, careerCategories: ['Bisnis'] },
  { id: 'akuntansi', name: 'Akuntansi', faculty: 'Ekonomi & Bisnis', tuitionPerYear: 18_000_000, difficulty: 72, requiredSmarts: 60, careerCategories: ['Bisnis', 'Pemerintahan'] },
  { id: 'keuangan', name: 'Keuangan & Investasi', faculty: 'Ekonomi & Bisnis', tuitionPerYear: 24_000_000, difficulty: 76, requiredSmarts: 65, careerCategories: ['Bisnis'] },
  { id: 'kewirausahaan', name: 'Kewirausahaan', faculty: 'Ekonomi & Bisnis', tuitionPerYear: 21_000_000, difficulty: 56, requiredSmarts: 48, careerCategories: ['Bisnis'] },

  { id: 'psikologi', name: 'Psikologi', faculty: 'Sosial & Humaniora', tuitionPerYear: 17_000_000, difficulty: 64, requiredSmarts: 56, careerCategories: ['Medis', 'Pendidikan', 'Bisnis'] },
  { id: 'komunikasi', name: 'Ilmu Komunikasi', faculty: 'Sosial & Humaniora', tuitionPerYear: 16_000_000, difficulty: 54, requiredSmarts: 46, careerCategories: ['Hiburan', 'Bisnis'] },
  { id: 'seni', name: 'Seni & Desain', faculty: 'Sosial & Humaniora', tuitionPerYear: 19_000_000, difficulty: 58, requiredSmarts: 45, careerCategories: ['Hiburan'] },
  { id: 'film_musik', name: 'Film & Musik', faculty: 'Sosial & Humaniora', tuitionPerYear: 22_000_000, difficulty: 56, requiredSmarts: 44, careerCategories: ['Hiburan'] },
  { id: 'pendidikan', name: 'Pendidikan', faculty: 'Sosial & Humaniora', tuitionPerYear: 11_000_000, difficulty: 52, requiredSmarts: 46, careerCategories: ['Pendidikan'] },
  { id: 'sastra_inggris', name: 'Sastra Inggris', faculty: 'Sosial & Humaniora', tuitionPerYear: 13_000_000, difficulty: 55, requiredSmarts: 50, careerCategories: ['Pendidikan', 'Hiburan'] },
  { id: 'olahraga', name: 'Ilmu Keolahragaan', faculty: 'Sosial & Humaniora', tuitionPerYear: 14_000_000, difficulty: 52, requiredSmarts: 42, careerCategories: ['Olahraga', 'Pendidikan'] },
  { id: 'cybersecurity', name: 'Keamanan Siber', faculty: 'Teknologi & Teknik', tuitionPerYear: 27_000_000, difficulty: 84, requiredSmarts: 72, careerCategories: ['Teknologi', 'Kepolisian'] },
];

export const SCHOOL_NAMES: Record<string, string[]> = {
  TK: ['TK Ceria Harapan', 'TK Bintang Kecil', 'TK Pelangi Nusantara'],
  SD: ['SDN 01 Harapan Bangsa', 'SD Al-Azhar Cendekia', 'SD Santa Maria'],
  SMP: ['SMPN 03 Merdeka', 'SMP Bina Nusantara', 'SMP Tunas Muda'],
  SMA: ['SMAN 01 Unggulan', 'SMA Taruna Cendekia', 'SMA Global Prestasi'],
  SMK: ['SMK Negeri 2 Teknologi', 'SMK Karya Mandiri', 'SMK Digital Nusantara'],
  Universitas: [
    'Universitas Nusantara Raya',
    'Institut Teknologi Cendekia',
    'Universitas Garuda Nasional',
    'Universitas Asia Pasifik',
    'Universitas Global Mandiri',
  ],
};
