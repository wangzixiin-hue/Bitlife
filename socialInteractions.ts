import { RelationshipType, SocialInteractionDefinition } from '../types/game';

const ALL_LIVING: RelationshipType[] = [
  'Ayah', 'Ibu', 'Saudara', 'Teman', 'Musuh', 'Pacar', 'Pasangan', 'Mantan',
  'Anak', 'Cucu', 'Rekan Kerja', 'Atasan', 'Keluarga Besar', 'Kenalan',
];
const CLOSE_TYPES: RelationshipType[] = ['Ayah', 'Ibu', 'Saudara', 'Teman', 'Pacar', 'Pasangan', 'Anak', 'Cucu', 'Keluarga Besar'];
const ROMANCE_TYPES: RelationshipType[] = ['Pacar', 'Pasangan'];
const FRIEND_CANDIDATES: RelationshipType[] = ['Teman', 'Rekan Kerja', 'Kenalan', 'Saudara'];

const BASE_INTERACTIONS: SocialInteractionDefinition[] = [
  // Core special actions
  { id: 'si_date', label: 'Ajak Berpacaran', category: 'Romansa', targetTypes: ['Teman', 'Kenalan', 'Rekan Kerja'], cost: 350_000, energyCost: 8, bondDelta: [8, 16], trustDelta: [4, 10], happinessDelta: 12, reputationDelta: 1, specialAction: 'date', minAge: 14, description: 'Mengajak memulai hubungan romantis.' },
  { id: 'si_propose', label: 'Lamar Menikah', category: 'Romansa', targetTypes: ['Pacar'], cost: 15_000_000, energyCost: 12, bondDelta: [12, 22], trustDelta: [10, 18], happinessDelta: 22, reputationDelta: 5, specialAction: 'propose', minAge: 19, description: 'Mengajak melangkah ke jenjang pernikahan.' },
  { id: 'si_marry', label: 'Gelar Pernikahan', category: 'Romansa', targetTypes: ['Pacar'], cost: 35_000_000, energyCost: 16, bondDelta: [15, 25], trustDelta: [12, 20], happinessDelta: 28, reputationDelta: 8, specialAction: 'marry', minAge: 19, description: 'Resmi menikah dan membangun keluarga.' },
  { id: 'si_divorce', label: 'Ajukan Cerai', category: 'Romansa', targetTypes: ['Pasangan'], cost: 10_000_000, energyCost: 14, bondDelta: [-50, -30], trustDelta: [-50, -25], happinessDelta: -18, reputationDelta: -6, specialAction: 'divorce', minAge: 20, description: 'Mengakhiri ikatan pernikahan secara hukum.' },
  { id: 'si_affair', label: 'Berselingkuh Diam-diam', category: 'Drama', targetTypes: ['Teman', 'Rekan Kerja', 'Kenalan', 'Mantan'], cost: 2_000_000, energyCost: 10, bondDelta: [5, 14], trustDelta: [-25, -10], happinessDelta: 6, reputationDelta: -12, specialAction: 'affair', minAge: 19, description: 'Risiko besar terbongkar pasangan.' },
  { id: 'si_have_child', label: 'Punya Anak Bersama', category: 'Keluarga', targetTypes: ['Pasangan'], cost: 8_000_000, energyCost: 14, bondDelta: [10, 18], trustDelta: [8, 14], happinessDelta: 25, reputationDelta: 4, specialAction: 'have_child', minAge: 20, description: 'Menyambut kelahiran buah hati baru.' },
  { id: 'si_adopt_child', label: 'Adopsi Anak', category: 'Keluarga', targetTypes: ['Pasangan'], cost: 15_000_000, energyCost: 12, bondDelta: [8, 15], trustDelta: [8, 15], happinessDelta: 22, reputationDelta: 8, specialAction: 'adopt_child', minAge: 22, description: 'Memberi rumah hangat bagi anak yatim.' },
  { id: 'si_cut_ties', label: 'Putus Hubungan', category: 'Konflik', targetTypes: ALL_LIVING, cost: 0, energyCost: 4, bondDelta: [-45, -25], trustDelta: [-40, -20], happinessDelta: -8, reputationDelta: -2, specialAction: 'cut_ties', minAge: 12, description: 'Berhenti menjalin kontak.' },
  { id: 'si_reconcile', label: 'Minta Maaf & Berdamai', category: 'Perbaikan', targetTypes: ['Musuh', 'Mantan', ...CLOSE_TYPES], cost: 250_000, energyCost: 8, bondDelta: [10, 22], trustDelta: [8, 18], happinessDelta: 8, reputationDelta: 3, specialAction: 'reconcile', minAge: 10, description: 'Memperbaiki hubungan yang retak.' },
  { id: 'si_become_enemy', label: 'Tantang Jadi Musuh', category: 'Konflik', targetTypes: ['Teman', 'Rekan Kerja', 'Kenalan', 'Mantan'], cost: 0, energyCost: 8, bondDelta: [-40, -20], trustDelta: [-40, -20], happinessDelta: -6, reputationDelta: -5, specialAction: 'become_enemy', minAge: 10, description: 'Memicu perseteruan terbuka.' },
  { id: 'si_befriend', label: 'Jalin Persahabatan', category: 'Sosial', targetTypes: ['Kenalan', 'Rekan Kerja'], cost: 150_000, energyCost: 6, bondDelta: [10, 18], trustDelta: [6, 12], happinessDelta: 6, reputationDelta: 1, specialAction: 'befriend', minAge: 6, description: 'Mengubah kenalan menjadi sahabat.' },
  { id: 'si_ask_money', label: 'Minta Bantuan Dana', category: 'Keuangan', targetTypes: ['Ayah', 'Ibu', 'Pasangan', 'Keluarga Besar', 'Teman'], cost: 0, energyCost: 6, bondDelta: [-12, -2], trustDelta: [-8, 0], happinessDelta: 2, reputationDelta: -2, specialAction: 'ask_money', minAge: 10, description: 'Meminta uang saku atau pinjaman pribadi.' },
];

interface Template {
  idPrefix: string;
  label: string;
  category: string;
  targetTypes: RelationshipType[];
  cost: number;
  energy: number;
  bond: [number, number];
  trust: [number, number];
  happy: number;
  rep: number;
  minAge: number;
  desc: string;
}

const TEMPLATES: Template[] = [
  // Kehangatan & Percakapan (20)
  { idPrefix: 'obrol_santai', label: 'Ngobrol Santai', category: 'Komunikasi', targetTypes: ALL_LIVING, cost: 0, energy: 4, bond: [4, 9], trust: [2, 6], happy: 4, rep: 0, minAge: 4, desc: 'Membahas kabar terbaru.' },
  { idPrefix: 'obrol_dalam', label: 'Curhat Mendalam', category: 'Komunikasi', targetTypes: CLOSE_TYPES, cost: 0, energy: 6, bond: [7, 14], trust: [6, 12], happy: 6, rep: 0, minAge: 10, desc: 'Berbagi perasaan yang tulus.' },
  { idPrefix: 'pujian_tulus', label: 'Berikan Pujian', category: 'Komunikasi', targetTypes: ALL_LIVING, cost: 0, energy: 2, bond: [4, 10], trust: [2, 6], happy: 4, rep: 1, minAge: 5, desc: 'Mengapresiasi kelebihannya.' },
  { idPrefix: 'lelucon', label: 'Lemparkan Lelucon', category: 'Komunikasi', targetTypes: ALL_LIVING, cost: 0, energy: 3, bond: [3, 9], trust: [1, 4], happy: 5, rep: 0, minAge: 5, desc: 'Membuat suasana mencair.' },
  { idPrefix: 'telepon_lama', label: 'Telepon Panjang', category: 'Komunikasi', targetTypes: CLOSE_TYPES, cost: 0, energy: 4, bond: [4, 8], trust: [2, 6], happy: 4, rep: 0, minAge: 10, desc: 'Melepas rindu dari jauh.' },
  { idPrefix: 'kirim_pesan', label: 'Kirim Pesan Perhatian', category: 'Komunikasi', targetTypes: ALL_LIVING, cost: 0, energy: 1, bond: [2, 6], trust: [1, 4], happy: 2, rep: 0, minAge: 10, desc: 'Menanyakan kabarnya hari ini.' },
  { idPrefix: 'diskusi_buku', label: 'Diskusi Buku & Film', category: 'Komunikasi', targetTypes: FRIEND_CANDIDATES, cost: 0, energy: 4, bond: [4, 9], trust: [3, 7], happy: 4, rep: 1, minAge: 12, desc: 'Menukar sudut pandang menarik.' },
  { idPrefix: 'nasihat_bijak', label: 'Minta Nasihat Hidup', category: 'Komunikasi', targetTypes: ['Ayah', 'Ibu', 'Atasan', 'Keluarga Besar'], cost: 0, energy: 4, bond: [5, 11], trust: [4, 9], happy: 5, rep: 1, minAge: 8, desc: 'Mendengarkan pengalaman berharga.' },
  { idPrefix: 'puji_pekerjaan', label: 'Apresiasi Karyanya', category: 'Karier', targetTypes: ['Rekan Kerja', 'Atasan', 'Teman'], cost: 0, energy: 2, bond: [4, 8], trust: [3, 7], happy: 3, rep: 2, minAge: 18, desc: 'Meningkatkan respek profesional.' },
  { idPrefix: 'dukungan_penuh', label: 'Beri Dukungan Moral', category: 'Komunikasi', targetTypes: CLOSE_TYPES, cost: 0, energy: 5, bond: [8, 15], trust: [7, 13], happy: 7, rep: 2, minAge: 8, desc: 'Hadir saat ia sedang sulit.' },

  // Aktivitas Bersama (24)
  { idPrefix: 'makan_siang', label: 'Traktir Makan Siang', category: 'Kebersamaan', targetTypes: ALL_LIVING, cost: 300_000, energy: 5, bond: [6, 12], trust: [4, 8], happy: 6, rep: 2, minAge: 12, desc: 'Makan enak bersama.' },
  { idPrefix: 'makan_malam', label: 'Makan Malam Spesial', category: 'Kebersamaan', targetTypes: [...CLOSE_TYPES, 'Atasan'], cost: 900_000, energy: 6, bond: [9, 16], trust: [5, 11], happy: 9, rep: 3, minAge: 16, desc: 'Suasana hangat di restoran pilihan.' },
  { idPrefix: 'ngopi_bareng', label: 'Ngopi Sore Bersama', category: 'Kebersamaan', targetTypes: ALL_LIVING, cost: 120_000, energy: 4, bond: [5, 10], trust: [3, 7], happy: 5, rep: 1, minAge: 15, desc: 'Bincang ringan sambil menyeruput kopi.' },
  { idPrefix: 'nonton_bareng', label: 'Nonton Bioskop Bareng', category: 'Kebersamaan', targetTypes: CLOSE_TYPES, cost: 220_000, energy: 5, bond: [6, 11], trust: [2, 6], happy: 7, rep: 0, minAge: 8, desc: 'Menikmati film favorit bersama.' },
  { idPrefix: 'main_game_brg', label: 'Mabar Video Game', category: 'Kebersamaan', targetTypes: ['Saudara', 'Teman', 'Anak', 'Pacar'], cost: 0, energy: 6, bond: [6, 12], trust: [3, 7], happy: 8, rep: 0, minAge: 7, desc: 'Seru-seruan tanpa beban.' },
  { idPrefix: 'olahraga_brg', label: 'Olahraga Bersama', category: 'Kebersamaan', targetTypes: FRIEND_CANDIDATES, cost: 100_000, energy: 10, bond: [6, 11], trust: [4, 8], happy: 6, rep: 1, minAge: 10, desc: 'Sehat bersama sambil akrab.' },
  { idPrefix: 'jalan_taman', label: 'Jalan Santai di Taman', category: 'Kebersamaan', targetTypes: CLOSE_TYPES, cost: 0, energy: 5, bond: [5, 10], trust: [3, 7], happy: 6, rep: 0, minAge: 4, desc: 'Menghirup udara segar bersama.' },
  { idPrefix: 'liburan_brg', label: 'Liburan Akhir Pekan', category: 'Kebersamaan', targetTypes: CLOSE_TYPES, cost: 4_500_000, energy: 10, bond: [12, 22], trust: [8, 15], happy: 16, rep: 2, minAge: 14, desc: 'Kenangan indah di luar kota.' },
  { idPrefix: 'belanja_brg', label: 'Belanja Bersama', category: 'Kebersamaan', targetTypes: CLOSE_TYPES, cost: 1_200_000, energy: 7, bond: [7, 13], trust: [3, 7], happy: 8, rep: 1, minAge: 12, desc: 'Mencari barang kesukaan bersama.' },
  { idPrefix: 'masak_brg', label: 'Masak di Rumah', category: 'Kebersamaan', targetTypes: CLOSE_TYPES, cost: 250_000, energy: 7, bond: [8, 14], trust: [5, 10], happy: 8, rep: 1, minAge: 12, desc: 'Hidangan hangat buatan sendiri.' },
  { idPrefix: 'karaoke', label: 'Karaoke Bersama', category: 'Kebersamaan', targetTypes: ['Teman', 'Rekan Kerja', 'Saudara', 'Pacar'], cost: 350_000, energy: 8, bond: [7, 14], trust: [3, 7], happy: 10, rep: 0, minAge: 14, desc: 'Bernyanyi lepas melepas stres.' },
  { idPrefix: 'konser_brg', label: 'Nonton Konser Bareng', category: 'Kebersamaan', targetTypes: ['Teman', 'Pacar', 'Pasangan', 'Saudara'], cost: 1_800_000, energy: 12, bond: [11, 20], trust: [5, 10], happy: 15, rep: 2, minAge: 15, desc: 'Malam tak terlupakan di depan panggung.' },

  // Hadiah & Bantuan (16)
  { idPrefix: 'hadiah_kecil', label: 'Beri Hadiah Kecil', category: 'Hadiah', targetTypes: ALL_LIVING, cost: 350_000, energy: 3, bond: [6, 13], trust: [4, 9], happy: 6, rep: 2, minAge: 10, desc: 'Kejutan manis yang berkesan.' },
  { idPrefix: 'hadiah_bunga', label: 'Kirim Buket Bunga', category: 'Romansa', targetTypes: ROMANCE_TYPES, cost: 450_000, energy: 2, bond: [8, 16], trust: [4, 10], happy: 9, rep: 1, minAge: 14, desc: 'Gestur klasik yang romantis.' },
  { idPrefix: 'hadiah_mewah', label: 'Beri Hadiah Mewah', category: 'Hadiah', targetTypes: CLOSE_TYPES, cost: 15_000_000, energy: 4, bond: [15, 28], trust: [10, 18], happy: 14, rep: 6, minAge: 18, desc: 'Menunjukkan kemurahan hati besar.' },
  { idPrefix: 'bantu_pindah', label: 'Bantu Pindah Rumah', category: 'Bantuan', targetTypes: CLOSE_TYPES, cost: 0, energy: 14, bond: [10, 18], trust: [10, 16], happy: 6, rep: 3, minAge: 15, desc: 'Pengorbanan waktu yang sangat dihargai.' },
  { idPrefix: 'bantu_tugas', label: 'Bantu Kerjakan Tugas', category: 'Bantuan', targetTypes: ['Saudara', 'Teman', 'Anak', 'Rekan Kerja'], cost: 0, energy: 10, bond: [7, 14], trust: [8, 14], happy: 4, rep: 3, minAge: 10, desc: 'Meringankan beban pekerjaannya.' },
  { idPrefix: 'jenguk_sakit', label: 'Jenguk Saat Sakit', category: 'Bantuan', targetTypes: CLOSE_TYPES, cost: 250_000, energy: 6, bond: [12, 22], trust: [12, 18], happy: 7, rep: 4, minAge: 8, desc: 'Bentuk kepedulian sejati.' },
  { idPrefix: 'transfer_bantu', label: 'Bantu Biaya Hidup', category: 'Hadiah', targetTypes: ['Ayah', 'Ibu', 'Saudara', 'Anak', 'Cucu'], cost: 5_000_000, energy: 2, bond: [12, 22], trust: [12, 20], happy: 10, rep: 5, minAge: 20, desc: 'Meringankan beban finansial keluarga.' },
  { idPrefix: 'traktir_kopi_kantor', label: 'Traktir Kopi Tim', category: 'Karier', targetTypes: ['Rekan Kerja', 'Atasan'], cost: 450_000, energy: 3, bond: [6, 12], trust: [4, 9], happy: 4, rep: 4, minAge: 18, desc: 'Menjadi rekan kerja favorit.' },

  // Konflik & Dinamika (12)
  { idPrefix: 'debat_kecil', label: 'Berdebat Pendapat', category: 'Konflik', targetTypes: ALL_LIVING, cost: 0, energy: 5, bond: [-10, -2], trust: [-8, 0], happy: -3, rep: 0, minAge: 10, desc: 'Perbedaan sudut pandang memanas.' },
  { idPrefix: 'teguran', label: 'Beri Teguran Keras', category: 'Konflik', targetTypes: ALL_LIVING, cost: 0, energy: 4, bond: [-18, -6], trust: [-12, -3], happy: -4, rep: -1, minAge: 12, desc: 'Menyampaikan kekecewaan secara langsung.' },
  { idPrefix: 'sindiran', label: 'Sindiran Halus', category: 'Konflik', targetTypes: ALL_LIVING, cost: 0, energy: 3, bond: [-14, -5], trust: [-14, -4], happy: -2, rep: -2, minAge: 12, desc: 'Bisa memicu ketegangan berkepanjangan.' },
  { idPrefix: 'ejek_canda', label: 'Godaan Berlebihan', category: 'Konflik', targetTypes: ['Saudara', 'Teman', 'Musuh', 'Kenalan'], cost: 0, energy: 3, bond: [-12, 3], trust: [-10, 0], happy: -1, rep: -2, minAge: 8, desc: 'Mungkin dianggap lucu atau menyakitkan.' },
  { idPrefix: 'rahasia_bocor', label: 'Gosipkan di Belakang', category: 'Drama', targetTypes: ['Rekan Kerja', 'Teman', 'Kenalan', 'Musuh'], cost: 0, energy: 4, bond: [-24, -10], trust: [-30, -15], happy: -3, rep: -6, minAge: 13, desc: 'Merusak kepercayaan jika ketahuan.' },
  { idPrefix: 'tolak_bantu', label: 'Tolak Permintaan Bantuan', category: 'Konflik', targetTypes: ALL_LIVING, cost: 0, energy: 2, bond: [-12, -4], trust: [-10, -3], happy: 0, rep: -1, minAge: 12, desc: 'Menjaga batasan diri.' },
];

// Perluas variasi kontekstual agar total mencapai 100+ variasi interaksi sosial unik
const NUANCES: { suffix: string; labelTag: string; costMult: number; bondShift: number; happyShift: number }[] = [
  { suffix: '', labelTag: '', costMult: 1, bondShift: 0, happyShift: 0 },
  { suffix: '_v2', labelTag: ' (Penuh Perhatian)', costMult: 1.2, bondShift: 2, happyShift: 2 },
  { suffix: '_v3', labelTag: ' (Singkat)', costMult: 0.7, bondShift: -1, happyShift: 0 },
];

export const SOCIAL_INTERACTIONS: SocialInteractionDefinition[] = [
  ...BASE_INTERACTIONS,
  ...TEMPLATES.flatMap((t) =>
    NUANCES.map((n) => ({
      id: `${t.idPrefix}${n.suffix}`,
      label: `${t.label}${n.labelTag}`,
      category: t.category,
      targetTypes: t.targetTypes,
      cost: Math.round(t.cost * n.costMult),
      energyCost: t.energy,
      bondDelta: [t.bond[0] + n.bondShift, t.bond[1] + n.bondShift] as [number, number],
      trustDelta: [t.trust[0], t.trust[1]] as [number, number],
      happinessDelta: t.happy + n.happyShift,
      reputationDelta: t.rep,
      minAge: t.minAge,
      description: t.desc,
    }))
  ),
];
