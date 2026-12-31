import { JobDefinition } from '../types/game';

export const JOBS: JobDefinition[] = [
  // MEDIS (5)
  { id: 'perawat_jr', title: 'Perawat Junior', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['keperawatan'], minSmarts: 50, baseSalary: 72_000_000, workHours: 45, difficulty: 58, risk: 15, fireChance: 4, retirementAge: 62, promotionTo: 'perawat_senior' },
  { id: 'perawat_senior', title: 'Kepala Perawat', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['keperawatan'], minSmarts: 60, baseSalary: 145_000_000, workHours: 46, difficulty: 68, risk: 12, fireChance: 3, retirementAge: 65 },
  { id: 'apoteker', title: 'Apoteker', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['farmasi'], minSmarts: 64, baseSalary: 132_000_000, workHours: 42, difficulty: 62, risk: 6, fireChance: 3, retirementAge: 65 },
  { id: 'dokter_umum', title: 'Dokter Umum', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['kedokteran'], minSmarts: 75, baseSalary: 280_000_000, workHours: 52, difficulty: 82, risk: 18, fireChance: 2, retirementAge: 68, promotionTo: 'dokter_spesialis' },
  { id: 'dokter_spesialis', title: 'Dokter Spesialis Bedah', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['kedokteran'], minSmarts: 84, baseSalary: 680_000_000, workHours: 55, difficulty: 92, risk: 22, fireChance: 2, retirementAge: 70 },
  { id: 'dokter_gigi', title: 'Dokter Gigi', category: 'Medis', minEducation: 'Lulus S1', requiredMajors: ['kedokteran_gigi'], minSmarts: 70, baseSalary: 260_000_000, workHours: 40, difficulty: 75, risk: 8, fireChance: 2, retirementAge: 68 },

  // HUKUM (4)
  { id: 'paralegal', title: 'Asisten Hukum', category: 'Hukum', minEducation: 'Lulus S1', requiredMajors: ['hukum'], minSmarts: 58, baseSalary: 95_000_000, workHours: 45, difficulty: 60, risk: 5, fireChance: 5, retirementAge: 65, promotionTo: 'pengacara' },
  { id: 'pengacara', title: 'Pengacara', category: 'Hukum', minEducation: 'Lulus S1', requiredMajors: ['hukum'], minSmarts: 70, baseSalary: 310_000_000, workHours: 52, difficulty: 78, risk: 14, fireChance: 4, retirementAge: 68, promotionTo: 'partner_hukum' },
  { id: 'partner_hukum', title: 'Mitra Firma Hukum', category: 'Hukum', minEducation: 'Lulus S1', requiredMajors: ['hukum'], minSmarts: 78, minReputation: 55, baseSalary: 750_000_000, workHours: 56, difficulty: 86, risk: 12, fireChance: 2, retirementAge: 70 },
  { id: 'jaksa', title: 'Jaksa Penuntut', category: 'Hukum', minEducation: 'Lulus S1', requiredMajors: ['hukum'], minSmarts: 72, minReputation: 50, baseSalary: 240_000_000, workHours: 48, difficulty: 76, risk: 24, fireChance: 2, retirementAge: 65, promotionTo: 'hakim' },
  { id: 'hakim', title: 'Hakim Pengadilan', category: 'Hukum', minEducation: 'Lulus S1', requiredMajors: ['hukum'], minSmarts: 80, minReputation: 65, baseSalary: 420_000_000, workHours: 44, difficulty: 84, risk: 20, fireChance: 1, retirementAge: 67 },

  // PENDIDIKAN (4)
  { id: 'guru_honorer', title: 'Guru Honorer', category: 'Pendidikan', minEducation: 'Lulus S1', minSmarts: 45, baseSalary: 36_000_000, workHours: 40, difficulty: 45, risk: 3, fireChance: 5, retirementAge: 60, promotionTo: 'guru_tetap' },
  { id: 'guru_tetap', title: 'Guru Tetap', category: 'Pendidikan', minEducation: 'Lulus S1', requiredMajors: ['pendidikan', 'sastra_inggris', 'psikologi'], minSmarts: 55, baseSalary: 84_000_000, workHours: 40, difficulty: 52, risk: 3, fireChance: 2, retirementAge: 60, promotionTo: 'kepala_sekolah' },
  { id: 'kepala_sekolah', title: 'Kepala Sekolah', category: 'Pendidikan', minEducation: 'Lulus S1', minSmarts: 64, minReputation: 50, baseSalary: 165_000_000, workHours: 44, difficulty: 66, risk: 4, fireChance: 2, retirementAge: 62 },
  { id: 'dosen', title: 'Dosen Universitas', category: 'Pendidikan', minEducation: 'Lulus S1', minSmarts: 74, baseSalary: 195_000_000, workHours: 42, difficulty: 72, risk: 2, fireChance: 2, retirementAge: 65 },

  // TEKNOLOGI (6)
  { id: 'it_support', title: 'Teknisi IT Support', category: 'Teknologi', minEducation: 'SMA', minSmarts: 48, baseSalary: 68_000_000, workHours: 40, difficulty: 42, risk: 3, fireChance: 6, retirementAge: 60, promotionTo: 'junior_dev' },
  { id: 'junior_dev', title: 'Software Engineer Junior', category: 'Teknologi', minEducation: 'Lulus S1', requiredMajors: ['informatika', 'sistem_informasi', 'data_science'], minSmarts: 60, baseSalary: 144_000_000, workHours: 44, difficulty: 65, risk: 4, fireChance: 6, retirementAge: 60, promotionTo: 'senior_dev' },
  { id: 'senior_dev', title: 'Senior Software Engineer', category: 'Teknologi', minEducation: 'Lulus S1', requiredMajors: ['informatika', 'sistem_informasi', 'data_science'], minSmarts: 72, baseSalary: 340_000_000, workHours: 46, difficulty: 78, risk: 5, fireChance: 5, retirementAge: 60, promotionTo: 'cto' },
  { id: 'data_scientist', title: 'AI & Data Scientist', category: 'Teknologi', minEducation: 'Lulus S1', requiredMajors: ['data_science', 'informatika'], minSmarts: 76, baseSalary: 390_000_000, workHours: 45, difficulty: 84, risk: 4, fireChance: 5, retirementAge: 62 },
  { id: 'cyber_analyst', title: 'Analis Keamanan Siber', category: 'Teknologi', minEducation: 'Lulus S1', requiredMajors: ['cybersecurity', 'informatika'], minSmarts: 74, baseSalary: 320_000_000, workHours: 45, difficulty: 80, risk: 10, fireChance: 4, retirementAge: 60 },
  { id: 'cto', title: 'Chief Technology Officer', category: 'Teknologi', minEducation: 'Lulus S1', requiredMajors: ['informatika', 'data_science'], minSmarts: 82, minReputation: 58, baseSalary: 880_000_000, workHours: 54, difficulty: 90, risk: 8, fireChance: 6, retirementAge: 65 },

  // BISNIS (6)
  { id: 'admin_kantor', title: 'Staf Administrasi', category: 'Bisnis', minEducation: 'SMA', minSmarts: 40, baseSalary: 58_000_000, workHours: 40, difficulty: 35, risk: 2, fireChance: 6, retirementAge: 60, promotionTo: 'akuntan' },
  { id: 'akuntan', title: 'Akuntan Perusahaan', category: 'Bisnis', minEducation: 'Lulus S1', requiredMajors: ['akuntansi', 'ekonomi', 'keuangan'], minSmarts: 60, baseSalary: 138_000_000, workHours: 44, difficulty: 62, risk: 4, fireChance: 4, retirementAge: 62, promotionTo: 'manajer_keuangan' },
  { id: 'marketing_exec', title: 'Eksekutif Pemasaran', category: 'Bisnis', minEducation: 'Lulus S1', requiredMajors: ['bisnis', 'komunikasi', 'kewirausahaan'], minSmarts: 55, minLooks: 45, baseSalary: 155_000_000, workHours: 44, difficulty: 58, risk: 5, fireChance: 7, retirementAge: 60, promotionTo: 'direktur_bisnis' },
  { id: 'manajer_keuangan', title: 'Manajer Keuangan', category: 'Bisnis', minEducation: 'Lulus S1', requiredMajors: ['akuntansi', 'keuangan', 'ekonomi'], minSmarts: 70, baseSalary: 320_000_000, workHours: 48, difficulty: 76, risk: 6, fireChance: 5, retirementAge: 65, promotionTo: 'direktur_bisnis' },
  { id: 'direktur_bisnis', title: 'Direktur Operasional', category: 'Bisnis', minEducation: 'Lulus S1', minSmarts: 74, minReputation: 50, baseSalary: 620_000_000, workHours: 54, difficulty: 84, risk: 8, fireChance: 6, retirementAge: 66, promotionTo: 'ceo_korporasi' },
  { id: 'ceo_korporasi', title: 'CEO Korporasi', category: 'Bisnis', minEducation: 'Lulus S1', minSmarts: 80, minReputation: 65, baseSalary: 1_500_000_000, workHours: 58, difficulty: 94, risk: 12, fireChance: 8, retirementAge: 68 },

  // PEMERINTAHAN (4)
  { id: 'staf_asn', title: 'Staf ASN Daerah', category: 'Pemerintahan', minEducation: 'Lulus S1', minSmarts: 52, baseSalary: 88_000_000, workHours: 40, difficulty: 45, risk: 2, fireChance: 1, retirementAge: 58, promotionTo: 'kabid_pemda' },
  { id: 'kabid_pemda', title: 'Kepala Bidang Dinas', category: 'Pemerintahan', minEducation: 'Lulus S1', minSmarts: 64, minReputation: 48, baseSalary: 175_000_000, workHours: 42, difficulty: 60, risk: 6, fireChance: 2, retirementAge: 60, promotionTo: 'diplomat' },
  { id: 'diplomat', title: 'Diplomat Luar Negeri', category: 'Pemerintahan', minEducation: 'Lulus S1', requiredMajors: ['hubungan_internasional', 'ilmu_politik', 'hukum'], minSmarts: 72, minReputation: 55, baseSalary: 310_000_000, workHours: 46, difficulty: 76, risk: 10, fireChance: 2, retirementAge: 62 },
  { id: 'analis_kebijakan', title: 'Analis Kebijakan Negara', category: 'Pemerintahan', minEducation: 'Lulus S1', requiredMajors: ['ilmu_politik', 'ekonomi', 'administrasi_publik'], minSmarts: 68, baseSalary: 190_000_000, workHours: 42, difficulty: 68, risk: 4, fireChance: 2, retirementAge: 60 },

  // MILITER (4)
  { id: 'prajurit', title: 'Prajurit Infanteri', category: 'Militer', minEducation: 'SMA', minSmarts: 40, minFitness: 60, baseSalary: 75_000_000, workHours: 50, difficulty: 65, risk: 42, fireChance: 2, retirementAge: 53, promotionTo: 'sersan' },
  { id: 'sersan', title: 'Sersan Mayor', category: 'Militer', minEducation: 'SMA', minSmarts: 50, minFitness: 68, baseSalary: 120_000_000, workHours: 50, difficulty: 72, risk: 35, fireChance: 2, retirementAge: 55, promotionTo: 'perwira' },
  { id: 'perwira', title: 'Perwira Komando', category: 'Militer', minEducation: 'Lulus S1', minSmarts: 64, minFitness: 70, baseSalary: 220_000_000, workHours: 52, difficulty: 80, risk: 30, fireChance: 2, retirementAge: 58, promotionTo: 'jenderal' },
  { id: 'jenderal', title: 'Jenderal Staf', category: 'Militer', minEducation: 'Lulus S1', minSmarts: 74, minReputation: 68, baseSalary: 480_000_000, workHours: 54, difficulty: 88, risk: 22, fireChance: 1, retirementAge: 60 },

  // KEPOLISIAN (4)
  { id: 'polisi_patroli', title: 'Polisi Patroli', category: 'Kepolisian', minEducation: 'SMA', minSmarts: 44, minFitness: 55, baseSalary: 78_000_000, workHours: 48, difficulty: 58, risk: 32, fireChance: 3, retirementAge: 58, promotionTo: 'detektif' },
  { id: 'detektif', title: 'Detektif Reskrim', category: 'Kepolisian', minEducation: 'Lulus S1', requiredMajors: ['kriminologi', 'hukum', 'cybersecurity'], minSmarts: 64, minFitness: 58, baseSalary: 165_000_000, workHours: 50, difficulty: 74, risk: 36, fireChance: 3, retirementAge: 58, promotionTo: 'kapolres' },
  { id: 'kapolres', title: 'Komandan Kepolisian', category: 'Kepolisian', minEducation: 'Lulus S1', minSmarts: 70, minReputation: 60, baseSalary: 320_000_000, workHours: 52, difficulty: 82, risk: 28, fireChance: 2, retirementAge: 60 },
  { id: 'polisi_siber', title: 'Penyidik Kejahatan Siber', category: 'Kepolisian', minEducation: 'Lulus S1', requiredMajors: ['cybersecurity', 'informatika'], minSmarts: 70, baseSalary: 185_000_000, workHours: 44, difficulty: 72, risk: 14, fireChance: 3, retirementAge: 58 },

  // HIBURAN (5)
  { id: 'content_creator', title: 'Kreator Konten', category: 'Hiburan', minEducation: 'SMP', minSmarts: 40, baseSalary: 95_000_000, workHours: 36, difficulty: 45, risk: 6, fireChance: 10, retirementAge: 55, promotionTo: 'influencer_top' },
  { id: 'influencer_top', title: 'Influencer Nasional', category: 'Hiburan', minEducation: 'SMA', minSmarts: 45, minLooks: 55, minReputation: 45, baseSalary: 420_000_000, workHours: 35, difficulty: 56, risk: 10, fireChance: 12, retirementAge: 55 },
  { id: 'aktor', title: 'Aktor Film', category: 'Hiburan', minEducation: 'SMA', minSmarts: 42, minLooks: 62, baseSalary: 380_000_000, workHours: 46, difficulty: 66, risk: 8, fireChance: 12, retirementAge: 65 },
  { id: 'penyanyi', title: 'Penyanyi Pop', category: 'Hiburan', minEducation: 'SMP', minSmarts: 40, minLooks: 52, baseSalary: 410_000_000, workHours: 44, difficulty: 64, risk: 8, fireChance: 14, retirementAge: 60 },
  { id: 'desainer_grafis', title: 'Desainer Grafis Senior', category: 'Hiburan', minEducation: 'Lulus S1', requiredMajors: ['seni', 'arsitektur', 'komunikasi'], minSmarts: 52, baseSalary: 130_000_000, workHours: 40, difficulty: 58, risk: 3, fireChance: 6, retirementAge: 60 },

  // OLAHRAGA (3)
  { id: 'pelatih_gym', title: 'Pelatih Kebugaran', category: 'Olahraga', minEducation: 'SMA', minSmarts: 35, minFitness: 65, baseSalary: 82_000_000, workHours: 38, difficulty: 42, risk: 8, fireChance: 6, retirementAge: 55, promotionTo: 'atlet_pro' },
  { id: 'atlet_pro', title: 'Atlet Profesional', category: 'Olahraga', minEducation: 'SMA', minSmarts: 38, minFitness: 80, baseSalary: 520_000_000, workHours: 48, difficulty: 80, risk: 34, fireChance: 10, retirementAge: 38, promotionTo: 'pelatih_timnas' },
  { id: 'pelatih_timnas', title: 'Pelatih Kepala Tim', category: 'Olahraga', minEducation: 'SMA', minSmarts: 60, minFitness: 55, baseSalary: 380_000_000, workHours: 46, difficulty: 74, risk: 10, fireChance: 12, retirementAge: 65 },

  // TRANSPORTASI (4)
  { id: 'kurir_ojol', title: 'Pengemudi Ojek Online', category: 'Transportasi', minEducation: 'SMP', minSmarts: 25, baseSalary: 48_000_000, workHours: 48, difficulty: 32, risk: 22, fireChance: 4, retirementAge: 60 },
  { id: 'sopir_truk', title: 'Pengemudi Logistik', category: 'Transportasi', minEducation: 'SMP', minSmarts: 30, baseSalary: 74_000_000, workHours: 50, difficulty: 44, risk: 26, fireChance: 5, retirementAge: 60 },
  { id: 'masinis', title: 'Masinis Kereta', category: 'Transportasi', minEducation: 'SMK', minSmarts: 52, baseSalary: 148_000_000, workHours: 44, difficulty: 62, risk: 12, fireChance: 2, retirementAge: 58 },
  { id: 'pilot', title: 'Pilot Maskapai', category: 'Transportasi', minEducation: 'Lulus S1', requiredMajors: ['penerbangan', 'teknik_mesin'], minSmarts: 72, minFitness: 65, baseSalary: 620_000_000, workHours: 46, difficulty: 86, risk: 18, fireChance: 3, retirementAge: 62 },

  // PEKERJAAN UMUM (4)
  { id: 'kasir', title: 'Kasir Minimarket', category: 'Umum', minEducation: 'SMA', minSmarts: 25, baseSalary: 44_000_000, workHours: 44, difficulty: 28, risk: 5, fireChance: 6, retirementAge: 60 },
  { id: 'barista', title: 'Barista Kafe', category: 'Umum', minEducation: 'SMA', minSmarts: 30, baseSalary: 48_000_000, workHours: 42, difficulty: 30, risk: 4, fireChance: 7, retirementAge: 55 },
  { id: 'teknisi_listrik', title: 'Teknisi Listrik', category: 'Umum', minEducation: 'SMK', minSmarts: 45, baseSalary: 88_000_000, workHours: 42, difficulty: 48, risk: 20, fireChance: 5, retirementAge: 60 },
  { id: 'chef', title: 'Chef Restoran', category: 'Umum', minEducation: 'SMA', minSmarts: 42, baseSalary: 132_000_000, workHours: 50, difficulty: 60, risk: 12, fireChance: 6, retirementAge: 62 },

  // KRIMINAL (3)
  { id: 'pencopet', title: 'Anggota Geng Jalanan', category: 'Kriminal', minEducation: 'Belum Sekolah', minSmarts: 30, baseSalary: 95_000_000, workHours: 30, difficulty: 45, risk: 68, fireChance: 15, retirementAge: 45, promotionTo: 'bandar_penyelundup' },
  { id: 'bandar_penyelundup', title: 'Penyelundup Sindikat', category: 'Kriminal', minEducation: 'Belum Sekolah', minSmarts: 52, baseSalary: 340_000_000, workHours: 36, difficulty: 70, risk: 78, fireChance: 18, retirementAge: 50, promotionTo: 'bos_sindikat' },
  { id: 'bos_sindikat', title: 'Bos Sindikat Kriminal', category: 'Kriminal', minEducation: 'Belum Sekolah', minSmarts: 66, baseSalary: 1_200_000_000, workHours: 40, difficulty: 88, risk: 85, fireChance: 15, retirementAge: 60 },
];
