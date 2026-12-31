import { ItemDefinition } from '../types/game';

export const ITEMS: ItemDefinition[] = [
  // RUMAH (9)
  { id: 'rumah_subsidi', name: 'Rumah Subsidi Mungil', category: 'Rumah', price: 185_000_000, maintenancePerYear: 4_500_000, happinessBonus: 6, reputationBonus: 3, appreciationRate: 0.04, description: 'Hunian pertama yang nyaman dan terjangkau.' },
  { id: 'rumah_cluster', name: 'Rumah Cluster Minimalis', category: 'Rumah', price: 650_000_000, maintenancePerYear: 12_000_000, happinessBonus: 10, reputationBonus: 7, appreciationRate: 0.055, description: 'Lingkungan aman dengan taman kecil.' },
  { id: 'rumah_townhouse', name: 'Townhouse 2 Lantai', category: 'Rumah', price: 1_400_000_000, maintenancePerYear: 22_000_000, happinessBonus: 13, reputationBonus: 11, appreciationRate: 0.06, description: 'Desain modern dekat pusat kota.' },
  { id: 'rumah_tropis', name: 'Rumah Tropis Modern', category: 'Rumah', price: 2_800_000_000, maintenancePerYear: 38_000_000, happinessBonus: 16, reputationBonus: 15, appreciationRate: 0.062, description: 'Dilengkapi kolam renang dan halaman luas.' },
  { id: 'villa_bali', name: 'Villa Tropis Bali', category: 'Rumah', price: 4_500_000_000, maintenancePerYear: 65_000_000, happinessBonus: 22, reputationBonus: 20, appreciationRate: 0.075, description: 'Pemandangan sawah hijau yang menenangkan.' },
  { id: 'rumah_klasik', name: 'Rumah Klasik Menteng', category: 'Rumah', price: 12_000_000_000, maintenancePerYear: 140_000_000, happinessBonus: 25, reputationBonus: 28, appreciationRate: 0.07, description: 'Alamat prestisius di jantung ibu kota.' },
  { id: 'mansion_bukit', name: 'Mansion Puncak Bukit', category: 'Rumah', price: 28_000_000_000, maintenancePerYear: 320_000_000, happinessBonus: 30, reputationBonus: 35, appreciationRate: 0.065, description: 'Hunian mewah 12 kamar dengan bioskop pribadi.' },
  { id: 'estate_pantai', name: 'Estate Tepi Pantai', category: 'Rumah', price: 55_000_000_000, maintenancePerYear: 550_000_000, happinessBonus: 34, reputationBonus: 40, appreciationRate: 0.06, description: 'Akses pantai pribadi sepanjang 200 meter.' },
  { id: 'pulau_pribadi', name: 'Pulau Pribadi Nusantara', category: 'Rumah', price: 250_000_000_000, maintenancePerYear: 2_200_000_000, happinessBonus: 40, reputationBonus: 55, appreciationRate: 0.05, description: 'Surga privat hanya untuk keluargamu.' },

  // APARTEMEN (8)
  { id: 'apt_studio', name: 'Apartemen Studio', category: 'Apartemen', price: 290_000_000, maintenancePerYear: 8_000_000, happinessBonus: 5, reputationBonus: 4, appreciationRate: 0.035, description: 'Praktis bagi pekerja muda perkotaan.' },
  { id: 'apt_1br', name: 'Apartemen 1 Kamar', category: 'Apartemen', price: 520_000_000, maintenancePerYear: 12_000_000, happinessBonus: 7, reputationBonus: 6, appreciationRate: 0.04, description: 'Dekat stasiun MRT dan pusat kuliner.' },
  { id: 'apt_2br', name: 'Apartemen 2 Kamar', category: 'Apartemen', price: 980_000_000, maintenancePerYear: 18_000_000, happinessBonus: 10, reputationBonus: 9, appreciationRate: 0.045, description: 'Cocok untuk pasangan muda.' },
  { id: 'apt_3br', name: 'Apartemen 3 Kamar Eksekutif', category: 'Apartemen', price: 2_200_000_000, maintenancePerYear: 32_000_000, happinessBonus: 14, reputationBonus: 14, appreciationRate: 0.048, description: 'Lift pribadi dan pemandangan kota.' },
  { id: 'loft_industrial', name: 'Loft Industrial', category: 'Apartemen', price: 3_100_000_000, maintenancePerYear: 42_000_000, happinessBonus: 16, reputationBonus: 16, appreciationRate: 0.05, description: 'Langit-langit tinggi bergaya galeri.' },
  { id: 'sky_suite', name: 'Sky Suite SCBD', category: 'Apartemen', price: 7_500_000_000, maintenancePerYear: 95_000_000, happinessBonus: 22, reputationBonus: 24, appreciationRate: 0.052, description: 'Lantai 45 dengan panorama lampu kota.' },
  { id: 'penthouse_city', name: 'Penthouse Pusat Kota', category: 'Apartemen', price: 18_000_000_000, maintenancePerYear: 210_000_000, happinessBonus: 28, reputationBonus: 32, appreciationRate: 0.055, description: 'Kolam renang rooftop eksklusif.' },
  { id: 'penthouse_global', name: 'Penthouse Marina Bay', category: 'Apartemen', price: 65_000_000_000, maintenancePerYear: 620_000_000, happinessBonus: 34, reputationBonus: 42, appreciationRate: 0.058, description: 'Simbol puncak gaya hidup urban Asia.' },

  // MOBIL (10)
  { id: 'mobil_lcgc', name: 'City Car Hemat', category: 'Mobil', price: 145_000_000, maintenancePerYear: 6_000_000, happinessBonus: 5, reputationBonus: 2, appreciationRate: -0.11, description: 'Irit BBM dan mudah diparkir.' },
  { id: 'mobil_mpv', name: 'MPV Keluarga', category: 'Mobil', price: 295_000_000, maintenancePerYear: 10_000_000, happinessBonus: 8, reputationBonus: 5, appreciationRate: -0.1, description: 'Muat 7 penumpang dengan lega.' },
  { id: 'mobil_sedan', name: 'Sedan Eksekutif', category: 'Mobil', price: 540_000_000, maintenancePerYear: 18_000_000, happinessBonus: 11, reputationBonus: 10, appreciationRate: -0.11, description: 'Nyaman untuk perjalanan bisnis.' },
  { id: 'mobil_suv', name: 'SUV Tangguh 4x4', category: 'Mobil', price: 780_000_000, maintenancePerYear: 24_000_000, happinessBonus: 14, reputationBonus: 12, appreciationRate: -0.09, description: 'Siap menerjang segala medan.' },
  { id: 'mobil_ev', name: 'Mobil Listrik Modern', category: 'Mobil', price: 850_000_000, maintenancePerYear: 14_000_000, happinessBonus: 16, reputationBonus: 16, appreciationRate: -0.1, description: 'Senyap, cepat, dan ramah lingkungan.' },
  { id: 'mobil_coupe', name: 'Sports Coupe Jerman', category: 'Mobil', price: 1_900_000_000, maintenancePerYear: 52_000_000, happinessBonus: 20, reputationBonus: 22, appreciationRate: -0.08, description: 'Akselerasi tajam dengan desain ikonik.' },
  { id: 'mobil_luxury', name: 'Limousine Eropa', category: 'Mobil', price: 4_800_000_000, maintenancePerYear: 110_000_000, happinessBonus: 24, reputationBonus: 30, appreciationRate: -0.09, description: 'Kabin bak hotel bintang lima.' },
  { id: 'mobil_supercar', name: 'Supercar V10 Italia', category: 'Mobil', price: 9_500_000_000, maintenancePerYear: 210_000_000, happinessBonus: 28, reputationBonus: 38, appreciationRate: -0.04, description: 'Raungan mesin yang mencuri perhatian.' },
  { id: 'mobil_hypercar', name: 'Hypercar Edisi Terbatas', category: 'Mobil', price: 32_000_000_000, maintenancePerYear: 480_000_000, happinessBonus: 34, reputationBonus: 46, appreciationRate: 0.03, description: 'Hanya diproduksi 50 unit di dunia.' },
  { id: 'mobil_klasik', name: 'Mobil Klasik Kolektor', category: 'Mobil', price: 6_200_000_000, maintenancePerYear: 95_000_000, happinessBonus: 22, reputationBonus: 26, appreciationRate: 0.06, description: 'Nilai sejarahnya terus menanjak.' },

  // MOTOR (7)
  { id: 'motor_bebek', name: 'Motor Bebek Harian', category: 'Motor', price: 18_000_000, maintenancePerYear: 1_500_000, happinessBonus: 3, reputationBonus: 1, appreciationRate: -0.1, description: 'Andalan komuter hemat biaya.' },
  { id: 'motor_matic', name: 'Skutik Perkotaan', category: 'Motor', price: 24_000_000, maintenancePerYear: 2_000_000, happinessBonus: 4, reputationBonus: 2, appreciationRate: -0.09, description: 'Lincah menembus kemacetan.' },
  { id: 'motor_vespa', name: 'Skuter Retro Eropa', category: 'Motor', price: 68_000_000, maintenancePerYear: 4_500_000, happinessBonus: 8, reputationBonus: 7, appreciationRate: -0.04, description: 'Gaya klasik yang disukai banyak orang.' },
  { id: 'motor_sport250', name: 'Motor Sport 250cc', category: 'Motor', price: 82_000_000, maintenancePerYear: 6_000_000, happinessBonus: 9, reputationBonus: 8, appreciationRate: -0.1, description: 'Desain agresif dan responsif.' },
  { id: 'motor_touring', name: 'Motor Adventure Touring', category: 'Motor', price: 245_000_000, maintenancePerYear: 14_000_000, happinessBonus: 14, reputationBonus: 12, appreciationRate: -0.08, description: 'Teman setia perjalanan lintas pulau.' },
  { id: 'motor_cruiser', name: 'Cruiser Moge Amerika', category: 'Motor', price: 650_000_000, maintenancePerYear: 28_000_000, happinessBonus: 18, reputationBonus: 19, appreciationRate: -0.05, description: 'Suara khas dan aura kebebasan.' },
  { id: 'motor_superbike', name: 'Superbike 1000cc', category: 'Motor', price: 920_000_000, maintenancePerYear: 42_000_000, happinessBonus: 22, reputationBonus: 24, appreciationRate: -0.07, description: 'Performa sirkuit di jalan raya.' },

  // KAPAL (6)
  { id: 'kapal_jetski', name: 'Jet Ski Olahraga', category: 'Kapal', price: 220_000_000, maintenancePerYear: 12_000_000, happinessBonus: 10, reputationBonus: 8, appreciationRate: -0.1, description: 'Hiburan seru di akhir pekan pantai.' },
  { id: 'kapal_speedboat', name: 'Speedboat Pribadi', category: 'Kapal', price: 1_200_000_000, maintenancePerYear: 55_000_000, happinessBonus: 16, reputationBonus: 16, appreciationRate: -0.08, description: 'Menjelajah pulau-pulau terdekat.' },
  { id: 'kapal_layar', name: 'Perahu Layar Catamaran', category: 'Kapal', price: 5_800_000_000, maintenancePerYear: 180_000_000, happinessBonus: 24, reputationBonus: 24, appreciationRate: -0.06, description: 'Pelayaran santai bersama keluarga.' },
  { id: 'kapal_yacht', name: 'Motor Yacht 60 Kaki', category: 'Kapal', price: 22_000_000_000, maintenancePerYear: 650_000_000, happinessBonus: 30, reputationBonus: 36, appreciationRate: -0.07, description: 'Dilengkapi kabin mewah dan kru.' },
  { id: 'kapal_superyacht', name: 'Superyacht 120 Kaki', category: 'Kapal', price: 145_000_000_000, maintenancePerYear: 4_500_000_000, happinessBonus: 36, reputationBonus: 48, appreciationRate: -0.06, description: 'Helipad dan kolam renang di lautan.' },
  { id: 'kapal_pinisi', name: 'Kapal Pinisi Modern', category: 'Kapal', price: 16_000_000_000, maintenancePerYear: 420_000_000, happinessBonus: 28, reputationBonus: 34, appreciationRate: 0.01, description: 'Warisan bahari Nusantara kelas dunia.' },

  // PESAWAT (5)
  { id: 'pesawat_ultralight', name: 'Pesawat Ultralight', category: 'Pesawat', price: 1_600_000_000, maintenancePerYear: 95_000_000, happinessBonus: 18, reputationBonus: 18, appreciationRate: -0.08, description: 'Terbang santai menikmati langit.' },
  { id: 'pesawat_cessna', name: 'Pesawat Propeller 4 Kursi', category: 'Pesawat', price: 6_500_000_000, maintenancePerYear: 320_000_000, happinessBonus: 22, reputationBonus: 26, appreciationRate: -0.06, description: 'Perjalanan antarkota tanpa macet.' },
  { id: 'pesawat_heli', name: 'Helikopter Pribadi', category: 'Pesawat', price: 48_000_000_000, maintenancePerYear: 2_100_000_000, happinessBonus: 30, reputationBonus: 40, appreciationRate: -0.05, description: 'Mobilitas cepat langsung dari atap gedung.' },
  { id: 'pesawat_jet_ringan', name: 'Jet Bisnis Ringan', category: 'Pesawat', price: 120_000_000_000, maintenancePerYear: 5_200_000_000, happinessBonus: 34, reputationBonus: 46, appreciationRate: -0.05, description: 'Jangkauan regional Asia-Pasifik.' },
  { id: 'pesawat_jet_global', name: 'Jet Pribadi Antarbenua', category: 'Pesawat', price: 450_000_000_000, maintenancePerYear: 16_000_000_000, happinessBonus: 40, reputationBonus: 55, appreciationRate: -0.04, description: 'Puncak kemewahan transportasi dunia.' },

  // BARANG MEWAH (11)
  { id: 'mewah_smartphone', name: 'Smartphone Flagship', category: 'Mewah', price: 24_000_000, maintenancePerYear: 500_000, happinessBonus: 5, reputationBonus: 3, appreciationRate: -0.25, description: 'Teknologi kamera dan performa terbaik.' },
  { id: 'mewah_laptop', name: 'Laptop Workstation Pro', category: 'Mewah', price: 48_000_000, maintenancePerYear: 1_000_000, happinessBonus: 6, reputationBonus: 4, appreciationRate: -0.2, description: 'Andalan kerja kreatif dan rekayasa.' },
  { id: 'mewah_tas', name: 'Tas Desainer Paris', category: 'Mewah', price: 85_000_000, maintenancePerYear: 1_500_000, happinessBonus: 7, reputationBonus: 9, appreciationRate: 0.04, description: 'Koleksi mode yang mempertahankan nilai.' },
  { id: 'mewah_jam_swiss', name: 'Jam Tangan Mekanik Swiss', category: 'Mewah', price: 185_000_000, maintenancePerYear: 3_500_000, happinessBonus: 9, reputationBonus: 14, appreciationRate: 0.05, description: 'Presisi tinggi dan simbol pencapaian.' },
  { id: 'mewah_cincin', name: 'Perhiasan Berlian 2 Karat', category: 'Mewah', price: 320_000_000, maintenancePerYear: 2_000_000, happinessBonus: 11, reputationBonus: 15, appreciationRate: 0.03, description: 'Kilau abadi untuk momen istimewa.' },
  { id: 'mewah_lukisan', name: 'Lukisan Maestro Modern', category: 'Mewah', price: 950_000_000, maintenancePerYear: 12_000_000, happinessBonus: 12, reputationBonus: 20, appreciationRate: 0.08, description: 'Karya seni bernilai investasi tinggi.' },
  { id: 'mewah_jam_langka', name: 'Jam Tourbillon Edisi 10', category: 'Mewah', price: 2_400_000_000, maintenancePerYear: 25_000_000, happinessBonus: 16, reputationBonus: 26, appreciationRate: 0.07, description: 'Koleksi langka para miliarder.' },
  { id: 'mewah_patung', name: 'Patung Antik Kerajaan', category: 'Mewah', price: 1_650_000_000, maintenancePerYear: 15_000_000, happinessBonus: 14, reputationBonus: 22, appreciationRate: 0.06, description: 'Artefak budaya yang sangat dicari.' },
  { id: 'mewah_gitar', name: 'Gitar Vintage Legendaris', category: 'Mewah', price: 420_000_000, maintenancePerYear: 4_000_000, happinessBonus: 13, reputationBonus: 14, appreciationRate: 0.06, description: 'Pernah dimainkan musisi terkenal.' },
  { id: 'mewah_wine', name: 'Koleksi Anggur Vintage', category: 'Mewah', price: 280_000_000, maintenancePerYear: 6_000_000, happinessBonus: 10, reputationBonus: 12, appreciationRate: 0.05, description: 'Disimpan di ruang pendingin khusus.' },
  { id: 'mewah_piano', name: 'Grand Piano Konser', category: 'Mewah', price: 780_000_000, maintenancePerYear: 14_000_000, happinessBonus: 15, reputationBonus: 18, appreciationRate: 0.01, description: 'Suara akustik memukau di ruang tamu.' },
];
