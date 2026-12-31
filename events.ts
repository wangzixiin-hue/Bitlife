import { EventCategory, LifeEvent } from '../types/game';

interface RawEvent {
  id: string;
  title: string;
  desc: string;
  cat: EventCategory;
  min: number;
  max: number;
  prob?: number;
  icon: string;
  cond?: LifeEvent['triggerCondition'];
  c: [
    string, Partial<Record<'kesehatan'|'kebahagiaan'|'kecerdasan'|'penampilan'|'energi'|'stres'|'kebugaran'|'reputasi', number>>, number, string, number?, string?,
  ][];
}

function expand(raw: RawEvent[]): LifeEvent[] {
  return raw.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.desc,
    category: r.cat,
    minAge: r.min,
    maxAge: r.max,
    probability: r.prob ?? 45,
    cooldownYears: 8,
    triggerCondition: r.cond,
    icon: r.icon,
    choices: r.c.map(([label, stats, cash, res, chance, failText], idx) => ({
      id: `${r.id}_c${idx}`,
      label,
      successChance: chance,
      successEffect: { stats, cash: cash || undefined, resultText: res },
      failureEffect:
        chance !== undefined
          ? {
              stats: { kebahagiaan: -6, stres: 6, reputasi: -3 },
              resultText: failText || 'Upayamu tidak berjalan sesuai rencana.',
            }
          : undefined,
    })),
  }));
}

const RAW_EVENTS: RawEvent[] = [
  // === KELUARGA (20) ===
  { id: 'kel_01', title: 'Langkah Pertama di Rumah', desc: 'Orang tuamu bersorak saat kamu mencoba berjalan menuju sofa.', cat: 'Keluarga', min: 1, max: 3, icon: 'baby', c: [
    ['Berjalan ke pelukan Ibu', { kebahagiaan: 8, kebugaran: 4 }, 0, 'Ibu langsung memelukmu dengan penuh haru.'],
    ['Merangkak ke mainan', { kecerdasan: 5, kebahagiaan: 5 }, 0, 'Kamu menemukan mainan kesayanganmu.'],
  ]},
  { id: 'kel_02', title: 'Hadiah Sepeda Pertama', desc: 'Ayah menghadiahkan sepeda roda tiga di hari ulang tahunmu.', cat: 'Keluarga', min: 3, max: 6, icon: 'gift', c: [
    ['Langsung belajar mengayuh', { kebugaran: 6, kebahagiaan: 9 }, 0, 'Kamu cepat mahir menjaga keseimbangan.'],
    ['Minta Ayah menemani', { kebahagiaan: 10 }, 0, 'Sore itu menjadi kenangan hangat bersama Ayah.'],
  ]},
  { id: 'kel_03', title: 'Peliharaan Baru', desc: 'Keluargamu menemukan anak kucing terlantar di depan pagar.', cat: 'Keluarga', min: 5, max: 14, icon: 'heart', c: [
    ['Rawat dengan penuh kasih', { kebahagiaan: 10, stres: -5 }, -200000, 'Kucing itu menjadi sahabat setiamu di rumah.'],
    ['Antarkan ke penampungan', { reputasi: 4, kecerdasan: 2 }, 0, 'Kucing itu dirawat dengan baik oleh komunitas pecinta hewan.'],
  ]},
  { id: 'kel_04', title: 'Pertengkaran Orang Tua', desc: 'Malam itu terdengar suara perdebatan keras dari ruang tengah.', cat: 'Keluarga', min: 6, max: 17, icon: 'cloud-rain', c: [
    ['Coba tenangkan keduanya', { stres: 6, kecerdasan: 4, kebahagiaan: -4 }, 0, 'Mereka akhirnya berhenti berdebat dan memelukmu.'],
    ['Tutup pintu kamar', { stres: 4, kebahagiaan: -6 }, 0, 'Kamu memilih menenangkan diri dengan musik.'],
  ]},
  { id: 'kel_05', title: 'Liburan Keluarga Besar', desc: 'Nenek mengajak semua cucu berkumpul di rumah kampung.', cat: 'Keluarga', min: 5, max: 18, icon: 'home', c: [
    ['Ikut penuh semangat', { kebahagiaan: 12, stres: -6 }, 0, 'Tawa dan cerita masa lalu memenuhi rumah Nenek.'],
    ['Fokus bermain ponsel', { kebahagiaan: 2, reputasi: -3 }, 0, 'Sepupumu kecewa kamu jarang mengobrol.'],
  ]},
  { id: 'kel_06', title: 'Uang Saku Tambahan', desc: 'Orang tuamu senang melihat sikapmu yang membantu pekerjaan rumah.', cat: 'Keluarga', min: 7, max: 17, icon: 'coins', c: [
    ['Simpan sebagai tabungan', { kecerdasan: 4, kebahagiaan: 5 }, 300000, 'Kebiasaan hematmu mulai terbentuk.'],
    ['Jajan bersama teman', { kebahagiaan: 9, reputasi: 3 }, 150000, 'Kalian bersenang-senang sepulang sekolah.'],
  ]},
  { id: 'kel_07', title: 'Aturan Jam Malam Ketat', desc: 'Orang tuamu melarangmu pulang di atas pukul 9 malam.', cat: 'Keluarga', min: 13, max: 17, icon: 'clock', c: [
    ['Patuhi dengan dewasa', { reputasi: 5, kecerdasan: 3 }, 0, 'Kepercayaan orang tua padamu meningkat pesat.'],
    ['Negosiasikan jam malam', { kecerdasan: 5, stres: 2 }, 0, 'Kamu berhasil mendapat izin lebih longgar di akhir pekan.', 65, 'Orang tuamu tetap bersikeras pada aturan awal.'],
    ['Kabur diam-diam', { kebahagiaan: 6, stres: 8, reputasi: -6 }, 0, 'Kamu lolos kali ini, meski hati berdebar.', 50, 'Kamu ketahuan dan dihukum tidak boleh keluar rumah.'],
  ]},
  { id: 'kel_08', title: 'Saudara Minta Bantuan', desc: 'Saudara kandungmu sedang kesulitan membayar kebutuhan mendadak.', cat: 'Keluarga', min: 20, max: 65, icon: 'users', c: [
    ['Bantu dengan tulus', { kebahagiaan: 10, reputasi: 6 }, -5000000, 'Saudaramu sangat berterima kasih atas kebaikanmu.'],
    ['Pinjamkan sebagian', { kebahagiaan: 3, kecerdasan: 3 }, -2000000, 'Kalian sepakat ia akan mengembalikannya nanti.'],
    ['Tolak secara halus', { kebahagiaan: -4, reputasi: -4 }, 0, 'Suasana sempat canggung, tapi keuanganmu aman.'],
  ]},
  { id: 'kel_09', title: 'Makan Malam Ulang Tahun', desc: 'Keluargamu menyiapkan kejutan makan malam sederhana untukmu.', cat: 'Keluarga', min: 10, max: 70, icon: 'cake', c: [
    ['Ucapkan terima kasih hangat', { kebahagiaan: 14, stres: -8 }, 0, 'Malam penuh rasa syukur bersama orang terdekat.'],
    ['Traktir kue tambahan', { kebahagiaan: 16, reputasi: 4 }, -500000, 'Semua orang tersenyum lebar.'],
  ]},
  { id: 'kel_10', title: 'Pindahan ke Kota Baru', desc: 'Pekerjaan keluarga membuatmu harus beradaptasi dengan lingkungan baru.', cat: 'Keluarga', min: 8, max: 18, icon: 'map-pin', c: [
    ['Cari teman baru sejak hari pertama', { kebahagiaan: 7, reputasi: 5 }, 0, 'Kamu cepat diterima di lingkungan baru.'],
    ['Fokus belajar & hobi', { kecerdasan: 6, stres: 3 }, 0, 'Waktumu lebih produktif di awal kepindahan.'],
  ]},
  { id: 'kel_11', title: 'Renovasi Rumah Orang Tua', desc: 'Atap rumah keluarga mulai bocor saat musim hujan.', cat: 'Keluarga', min: 22, max: 55, icon: 'wrench', c: [
    ['Biayai renovasi penuh', { kebahagiaan: 12, reputasi: 10 }, -15000000, 'Rumah keluarga kini jauh lebih nyaman dan kokoh.'],
    ['Patungan bersama saudara', { kebahagiaan: 8, reputasi: 5 }, -5000000, 'Gotong royong meringankan beban bersama.'],
    ['Tunda dulu', { kebahagiaan: -5, stres: 6 }, 0, 'Kamu menunda sambil menabung lebih banyak.'],
  ]},
  { id: 'kel_12', title: 'Rahasia Foto Lama', desc: 'Kamu menemukan album foto lama di loteng rumah keluarga.', cat: 'Keluarga', min: 14, max: 60, icon: 'image', c: [
    ['Tanyakan kisahnya ke orang tua', { kebahagiaan: 9, kecerdasan: 3 }, 0, 'Kamu mengetahui sejarah mengharukan keluargamu.'],
    ['Digitalisasi album foto', { kebahagiaan: 8, reputasi: 4 }, -300000, 'Kenangan keluarga kini tersimpan abadi.'],
  ]},
  { id: 'kel_13', title: 'Acara Reuni Keluarga Besar', desc: 'Puluhan kerabat berkumpul merayakan hari raya bersama.', cat: 'Keluarga', min: 15, max: 75, icon: 'sparkles', c: [
    ['Ramah menyapa semua kerabat', { kebahagiaan: 9, reputasi: 7 }, 0, 'Banyak pujian mengalir untuk sikap santunmu.'],
    ['Duduk di sudut menikmati makanan', { kebahagiaan: 5, stres: -3 }, 0, 'Perut kenyang dan pikiran tetap tenang.'],
  ]},
  { id: 'kel_14', title: 'Orang Tua Mulai Menua', desc: 'Kesehatan orang tuamu memerlukan pemeriksaan rutin lebih sering.', cat: 'Keluarga', min: 30, max: 65, icon: 'heart-pulse', c: [
    ['Temani pemeriksaan rutin', { kebahagiaan: 8, reputasi: 8, stres: 4 }, -3000000, 'Dokter memuji perhatianmu pada kondisi mereka.'],
    ['Sewa perawat pendamping', { kebahagiaan: 5, reputasi: 6 }, -8000000, 'Mereka mendapat perawatan profesional di rumah.'],
  ]},
  { id: 'kel_15', title: 'Anak Ingin Les Musik', desc: 'Buah hatimu sangat bersemangat meminta les piano.', cat: 'Keluarga', min: 28, max: 65, cond: { hasChildren: true }, icon: 'music', c: [
    ['Daftarkan les terbaik', { kebahagiaan: 12, reputasi: 4 }, -4000000, 'Anakmu berlatih dengan penuh gembira.'],
    ['Ajari sendiri lewat video', { kebahagiaan: 9, kecerdasan: 2 }, 0, 'Kalian menghabiskan banyak waktu berkualitas.'],
  ]},
  { id: 'kel_16', title: 'Panggilan dari Guru Anak', desc: 'Sekolah mengabari anakmu menjuarai lomba sains tingkat kota.', cat: 'Keluarga', min: 30, max: 68, cond: { hasChildren: true }, icon: 'trophy', c: [
    ['Hadiri penyerahan piala', { kebahagiaan: 16, reputasi: 8 }, -500000, 'Anakmu bangga melihatmu hadir di barisan depan.'],
    ['Beri hadiah buku ensiklopedia', { kebahagiaan: 12, kecerdasan: 3 }, -800000, 'Semangat belajar anakmu semakin berkobar.'],
  ]},
  { id: 'kel_17', title: 'Konflik Pembagian Tugas Rumah', desc: 'Pasanganmu merasa beban pekerjaan rumah tidak seimbang.', cat: 'Keluarga', min: 22, max: 70, cond: { hasPartner: true }, icon: 'message-circle', c: [
    ['Buat jadwal bersama yang adil', { kebahagiaan: 10, stres: -4 }, 0, 'Hubungan rumah tangga kembali harmonis.'],
    ['Gunakan jasa asisten rumah tangga', { kebahagiaan: 8, stres: -8 }, -6000000, 'Kalian punya lebih banyak waktu santai.'],
    ['Abaikan keluhan', { kebahagiaan: -10, stres: 8 }, 0, 'Ketegangan di rumah meningkat selama beberapa minggu.'],
  ]},
  { id: 'kel_18', title: 'Permintaan Liburan Akhir Tahun', desc: 'Keluargamu mengusulkan liburan singkat ke pegunungan.', cat: 'Keluarga', min: 18, max: 80, icon: 'mountain', c: [
    ['Biayai liburan bersama', { kebahagiaan: 16, stres: -12 }, -6000000, 'Semua orang pulang dengan hati riang.'],
    ['Pilih piknik hemat dekat kota', { kebahagiaan: 10, stres: -8 }, -800000, 'Tetap seru tanpa menguras tabungan.'],
  ]},
  { id: 'kel_19', title: 'Nasihat Kakek', desc: 'Kakek membagikan satu pesan hidup yang selalu ia pegang.', cat: 'Keluarga', min: 12, max: 35, icon: 'book-open', c: [
    ['Renungkan baik-baik', { kecerdasan: 6, kebahagiaan: 8 }, 0, 'Pesan itu memberimu ketenangan batin.'],
    ['Catat di buku harian', { kecerdasan: 5, stres: -4 }, 0, 'Kamu menyimpan kutipan itu untuk generasi berikutnya.'],
  ]},
  { id: 'kel_20', title: 'Cucu Pertama Lahir', desc: 'Keluargamu menyambut kehadiran cucu yang sehat dan menggemaskan.', cat: 'Keluarga', min: 48, max: 90, cond: { hasChildren: true }, icon: 'baby', c: [
    ['Beri hadiah tabungan pendidikan', { kebahagiaan: 20, reputasi: 10 }, -10000000, 'Seluruh keluarga terharu oleh perhatianmu.'],
    ['Habiskan hari menggendongnya', { kebahagiaan: 18, stres: -10 }, 0, 'Kebahagiaan masa tua terasa begitu lengkap.'],
  ]},

  // === PENDIDIKAN (20) ===
  { id: 'edu_01', title: 'Hari Pertama Sekolah', desc: 'Kamu melangkah memasuki gerbang sekolah baru dengan tas besar.', cat: 'Pendidikan', min: 5, max: 8, icon: 'graduation-cap', c: [
    ['Sapa teman sebangku', { kebahagiaan: 8, reputasi: 4 }, 0, 'Kamu langsung mendapat sahabat baru.'],
    ['Duduk tenang memperhatikan guru', { kecerdasan: 6, kebahagiaan: 4 }, 0, 'Guru memuji sikap tertibmu.'],
  ]},
  { id: 'edu_02', title: 'Lomba Cerdas Cermat', desc: 'Gurumu menunjukmu mewakili kelas dalam lomba antar sekolah.', cat: 'Pendidikan', min: 9, max: 17, cond: { inSchool: true }, icon: 'award', c: [
    ['Belajar keras bersama tim', { kecerdasan: 9, reputasi: 8, stres: 5 }, 0, 'Timmu berhasil meraih juara pertama!', 72, 'Kalian kalah tipis, tapi mendapat banyak pengalaman.'],
    ['Ikut santai tanpa beban', { kebahagiaan: 5, stres: -2 }, 0, 'Kalian tampil cukup baik di babak penyisihan.'],
  ]},
  { id: 'edu_03', title: 'Tawaran Menyontek Ujian', desc: 'Teman sebelahmu menyelipkan kertas contekan saat ujian akhir.', cat: 'Pendidikan', min: 10, max: 22, cond: { inSchool: true }, icon: 'alert-triangle', c: [
    ['Tolak tegas & kerjakan sendiri', { kecerdasan: 5, reputasi: 6 }, 0, 'Kamu lulus dengan bangga hasil keringat sendiri.'],
    ['Intip sedikit', { kecerdasan: -2, stres: 8 }, 0, 'Nilaimu naik sedikit, untung tidak ketahuan.', 55, 'Pengawas memergokimu dan nilaimu dibatalkan.'],
  ]},
  { id: 'edu_04', title: 'Pentas Seni Sekolah', desc: 'Panitia mencari pengisi acara utama untuk pentas tahunan.', cat: 'Pendidikan', min: 12, max: 18, cond: { inSchool: true }, icon: 'music', c: [
    ['Tampil bernyanyi/bermusik', { kebahagiaan: 12, reputasi: 10, penampilan: 3 }, 0, 'Penonton bertepuk tangan meriah untuk penampilanmu!'],
    ['Jadi panitia di balik layar', { kecerdasan: 5, reputasi: 6 }, 0, 'Acara berjalan lancar berkat koordinasimu.'],
  ]},
  { id: 'edu_05', title: 'Ekstrakurikuler Robotik', desc: 'Klub teknologi sekolah membuka pendaftaran anggota baru.', cat: 'Pendidikan', min: 13, max: 18, cond: { inSchool: true }, icon: 'cpu', c: [
    ['Bergabung dan bangun robot', { kecerdasan: 9, stres: 3 }, -400000, 'Proyek robotmu dipamerkan di pameran kota.'],
    ['Pilih klub olahraga', { kebugaran: 9, kesehatan: 5 }, -200000, 'Staminamu meningkat pesat semester ini.'],
  ]},
  { id: 'edu_06', title: 'Tawaran Beasiswa Riset', desc: 'Dosen pembimbing menawarkan beasiswa asisten penelitian.', cat: 'Pendidikan', min: 18, max: 25, cond: { inSchool: true }, icon: 'book', c: [
    ['Terima & fokus meneliti', { kecerdasan: 12, reputasi: 8, stres: 6 }, 6000000, 'Hasil risetmu dimuat dalam jurnal kampus.'],
    ['Tolak agar bisa magang', { kecerdasan: 5, reputasi: 5 }, 3000000, 'Kamu mendapat pengalaman industri nyata.'],
  ]},
  { id: 'edu_07', title: 'Teman Kelompok Pasif', desc: 'Satu anggota kelompok tugas akhir sama sekali tidak bekerja.', cat: 'Pendidikan', min: 14, max: 24, cond: { inSchool: true }, icon: 'users', c: [
    ['Ajak diskusi baik-baik', { kecerdasan: 5, reputasi: 5 }, 0, 'Ia akhirnya meminta maaf dan ikut membantu.'],
    ['Laporkan ke guru/dosen', { kecerdasan: 3, stres: 4, reputasi: -2 }, 0, 'Dosen menegurnya dan menilai secara adil.'],
    ['Kerjakan semua sendiri', { kecerdasan: 7, stres: 10 }, 0, 'Tugas selesai sempurna meski kamu kelelahan.'],
  ]},
  { id: 'edu_08', title: 'Seminar Internasional Kampus', desc: 'Kamu berkesempatan menjadi pembicara mahasiswa di konferensi.', cat: 'Pendidikan', min: 18, max: 25, cond: { inSchool: true }, icon: 'globe', c: [
    ['Presentasi penuh percaya diri', { kecerdasan: 8, reputasi: 12 }, 0, 'Banyak peserta kagum dan bertukar kontak denganmu.'],
    ['Hadir sebagai peserta', { kecerdasan: 5, stres: -2 }, 0, 'Wawasanmu semakin terbuka lebar.'],
  ]},
  { id: 'edu_09', title: 'Kelas Bahasa Asing Gratis', desc: 'Pusat kebudayaan membuka kelas percakapan gratis.', cat: 'Pendidikan', min: 12, max: 30, icon: 'languages', c: [
    ['Ikuti rutin sampai mahir', { kecerdasan: 8, reputasi: 4 }, 0, 'Kemampuan bahasamu kini jadi nilai tambah besar.'],
    ['Hadir beberapa kali saja', { kecerdasan: 3, kebahagiaan: 2 }, 0, 'Lumayan untuk menambah kosakata dasar.'],
  ]},
  { id: 'edu_10', title: 'Olimpiade Sains Nasional', desc: 'Kamu lolos seleksi provinsi untuk lomba sains bergengsi.', cat: 'Pendidikan', min: 11, max: 18, cond: { inSchool: true }, icon: 'trophy', c: [
    ['Karantina belajar intensif', { kecerdasan: 12, reputasi: 14, stres: 8 }, 3000000, 'Kamu membawa pulang medali perak!', 70, 'Kamu hampir masuk final, tetap membanggakan.'],
    ['Ikut santai', { kecerdasan: 5, kebahagiaan: 4 }, 0, 'Kamu menikmati pengalaman bertemu pelajar se-Indonesia.'],
  ]},
  { id: 'edu_11', title: 'Pertukaran Pelajar Singkat', desc: 'Program pertukaran selama 1 bulan membuka kuota terbatas.', cat: 'Pendidikan', min: 15, max: 24, cond: { inSchool: true }, icon: 'plane', c: [
    ['Ajukan lamaran & ikut', { kecerdasan: 10, kebahagiaan: 14, reputasi: 10 }, -8000000, 'Pengalaman luar negeri membuka cakrawala baru!'],
    ['Tetap fokus di kelas lokal', { kecerdasan: 5, stres: -2 }, 0, 'Prestasimu tetap terjaga stabil.'],
  ]},
  { id: 'edu_12', title: 'Skripsi Hampir Tenggat', desc: 'Tersisa dua minggu sebelum batas pengumpulan tugas akhir.', cat: 'Pendidikan', min: 20, max: 26, cond: { inSchool: true }, icon: 'file-text', c: [
    ['Lembur terstruktur tiap malam', { kecerdasan: 8, stres: 10, kesehatan: -4 }, 0, 'Kamu berhasil mengumpulkan tepat waktu dengan nilai A!'],
    ['Minta perpanjangan waktu', { stres: 4, reputasi: -3 }, 0, 'Dosen memberi tambahan waktu satu minggu.'],
  ]},
  { id: 'edu_13', title: 'Klub Debat Bahasa Inggris', desc: 'Komunitas debat mengajakmu jadi pembicara utama.', cat: 'Pendidikan', min: 15, max: 24, cond: { inSchool: true }, icon: 'mic', c: [
    ['Bergabung aktif', { kecerdasan: 7, reputasi: 8 }, 0, 'Argumenmu semakin tajam dan terstruktur.'],
    ['Tonton dari kursi penonton', { kecerdasan: 3 }, 0, 'Kamu belajar banyak teknik retorika.'],
  ]},
  { id: 'edu_14', title: 'Kesempatan Magang Berbayar', desc: 'Perusahaan rintisan menawarkan magang paruh waktu.', cat: 'Pendidikan', min: 19, max: 25, cond: { inSchool: true }, icon: 'briefcase', c: [
    ['Ambil magang paruh waktu', { kecerdasan: 7, reputasi: 7, stres: 5 }, 9000000, 'Kamu lulus nanti sudah punya portofolio kuat.'],
    ['Fokus penuh pada IPK', { kecerdasan: 8, stres: -2 }, 0, 'Indeks prestasimu melonjak tinggi.'],
  ]},
  { id: 'edu_15', title: 'Pelajaran Favorit Baru', desc: 'Seorang guru inspiratif membuatmu jatuh cinta pada suatu bidang.', cat: 'Pendidikan', min: 8, max: 18, cond: { inSchool: true }, icon: 'sparkles', c: [
    ['Dalami secara mandiri', { kecerdasan: 9, kebahagiaan: 8 }, 0, 'Semangat belajarmu meningkat drastis.'],
    ['Berterima kasih pada guru', { kebahagiaan: 7, reputasi: 5 }, 0, 'Guru itu mendukung penuh cita-citamu.'],
  ]},
  { id: 'edu_16', title: 'Ujian Mendadak di Kelas', desc: 'Dosen mengumumkan kuis dadakan yang berbobot 20% nilai.', cat: 'Pendidikan', min: 13, max: 24, cond: { inSchool: true }, icon: 'alert-circle', c: [
    ['Andalkan ingatan & logika', { kecerdasan: 5, stres: 5 }, 0, 'Hasilmu ternyata melampaui rata-rata kelas!', 70, 'Nilaimu pas-pasan, saatnya lebih rajin mencatat.'],
    ['Diskusi kilat sebelum mulai', { kecerdasan: 4, stres: 3 }, 0, 'Catatan teman sangat menyelamatkanmu.'],
  ]},
  { id: 'edu_17', title: 'Kursus Kilat Akhir Pekan', desc: 'Ada bootcamp intensif dua hari dengan diskon mahasiswa.', cat: 'Pendidikan', min: 17, max: 35, icon: 'code', c: [
    ['Daftar dan praktik langsung', { kecerdasan: 8, reputasi: 5 }, -1500000, 'Sertifikat baru menambah kepercayaan dirimu.'],
    ['Pelajari versi gratis di internet', { kecerdasan: 5 }, 0, 'Lumayan menghemat biaya.'],
  ]},
  { id: 'edu_18', title: 'Lomba Esai Nasional', desc: 'Tulisanmu berpeluang memenangkan hadiah pembinaan.', cat: 'Pendidikan', min: 15, max: 26, icon: 'pen-tool', c: [
    ['Kirim esai terbaik', { kecerdasan: 8, reputasi: 9 }, 4000000, 'Karyamu masuk tiga besar nasional!', 62, 'Belum juara, tapi kemampuan menulismu meningkat.'],
    ['Simpan untuk blog pribadi', { kebahagiaan: 4, kecerdasan: 3 }, 0, 'Banyak pembaca menyukai sudut pandangmu.'],
  ]},
  { id: 'edu_19', title: 'Bimbingan Karier Kampus', desc: 'Alumni sukses datang berbagi strategi menembus perusahaan besar.', cat: 'Pendidikan', min: 19, max: 26, cond: { inSchool: true }, icon: 'compass', c: [
    ['Tanya tips langsung & kenalan', { kecerdasan: 5, reputasi: 7 }, 0, 'Kamu mendapat koneksi langsung ke perekrut.'],
    ['Catat poin penting saja', { kecerdasan: 4 }, 0, 'Wawasanmu tentang dunia kerja makin matang.'],
  ]},
  { id: 'edu_20', title: 'Wisuda Penuh Haru', desc: 'Keluargamu hadir merayakan kelulusan dan kerja kerasmu.', cat: 'Pendidikan', min: 21, max: 28, cond: { inSchool: true }, icon: 'graduation-cap', c: [
    ['Foto bersama keluarga', { kebahagiaan: 16, reputasi: 6 }, -800000, 'Senyum bangga orang tua tak tergantikan.'],
    ['Rayakan bersama sahabat', { kebahagiaan: 14, stres: -8 }, -1200000, 'Kalian berjanji tetap saling mendukung.'],
  ]},

  // === PEKERJAAN (20) ===
  { id: 'job_01', title: 'Tawaran Perusahaan Besar', desc: 'Sebuah korporasi terkemuka menawarimu posisi strategis.', cat: 'Pekerjaan', min: 21, max: 55, icon: 'briefcase', c: [
    ['Terima tawaran dengan antusias', { kebahagiaan: 10, reputasi: 10 }, 15000000, 'Bonus penandatanganan langsung masuk rekeningmu!'],
    ['Negosiasikan gaji lebih tinggi', { kecerdasan: 6, reputasi: 8 }, 28000000, 'Negosiasimu sukses! Paket kompensasi meningkat drastis.', 60, 'Perusahaan tetap pada penawaran awal.'],
    ['Minta waktu berpikir', { stres: -2, kecerdasan: 3 }, 0, 'Kamu mengevaluasi keseimbangan kerja dan hidup terlebih dahulu.'],
  ]},
  { id: 'job_02', title: 'Proyek Besar Tenggat Ketat', desc: 'Atasan memercayakan proyek bernilai tinggi padamu.', cat: 'Pekerjaan', min: 20, max: 62, cond: { hasJob: true }, icon: 'zap', c: [
    ['Kerja ekstra hingga selesai', { reputasi: 12, kecerdasan: 6, stres: 10 }, 12000000, 'Klien puas dan atasan memberimu bonus prestasi!'],
    ['Bagi tugas dengan tim', { reputasi: 8, stres: 4 }, 6000000, 'Kerja tim rapi dan semua orang senang.'],
    ['Kerjakan standar saja', { stres: -3, reputasi: -3 }, 0, 'Proyek selesai biasa saja tanpa bonus.'],
  ]},
  { id: 'job_03', title: 'Konflik dengan Rekan Kerja', desc: 'Rekanmu mengambil kredit atas ide yang kamu susun.', cat: 'Pekerjaan', min: 19, max: 62, cond: { hasJob: true }, icon: 'alert-triangle', c: [
    ['Tunjukkan bukti di rapat', { reputasi: 10, kecerdasan: 4, stres: 5 }, 0, 'Atasan mengakui kontribusi aslimu.'],
    ['Bicara empat mata secara tenang', { reputasi: 6, kebahagiaan: 3 }, 0, 'Ia akhirnya meminta maaf dan mengakui kesalahan.'],
    ['Diam dan simpan dalam hati', { kebahagiaan: -8, stres: 8 }, 0, 'Kamu merasa tidak dihargai selama beberapa minggu.'],
  ]},
  { id: 'job_04', title: 'Kesempatan Dinas Luar Negeri', desc: 'Kantor mengirim perwakilan ke konferensi di Tokyo.', cat: 'Pekerjaan', min: 22, max: 60, cond: { hasJob: true }, icon: 'plane', c: [
    ['Ambil kesempatan emas ini', { kebahagiaan: 14, reputasi: 10, kecerdasan: 6 }, 8000000, 'Perjalanan dinas berjalan sukses dan membuka relasi baru.'],
    ['Rekomendasikan rekan lain', { reputasi: 4, stres: -4 }, 0, 'Rekanmu sangat berterima kasih atas kebaikanmu.'],
  ]},
  { id: 'job_05', title: 'Evaluasi Kinerja Tahunan', desc: 'Saatnya meninjau target kerja satu tahun terakhir bersama atasan.', cat: 'Pekerjaan', min: 19, max: 65, cond: { hasJob: true }, icon: 'trending-up', c: [
    ['Minta kenaikan gaji', { reputasi: 4, stres: 5 }, 18000000, 'Atasan menyetujui kenaikan kompensasimu!', 65, 'Atasan meminta menunggu evaluasi semester depan.'],
    ['Minta pelatihan kepemimpinan', { kecerdasan: 8, reputasi: 7 }, 0, 'Kamu masuk daftar kandidat manajer berikutnya.'],
  ]},
  { id: 'job_06', title: 'Tawaran Kerja Sampingan', desc: 'Klien luar memintamu menjadi konsultan akhir pekan.', cat: 'Pekerjaan', min: 20, max: 58, cond: { hasJob: true }, icon: 'coins', c: [
    ['Terima proyek konsultasi', { stres: 8, kecerdasan: 4 }, 22000000, 'Penghasilan tambahanmu cukup untuk menambah tabungan.'],
    ['Tolak demi waktu istirahat', { kesehatan: 4, kebahagiaan: 6, stres: -8 }, 0, 'Kesehatan dan fokus kerja utamamu tetap prima.'],
  ]},
  { id: 'job_07', title: 'Perusahaan Mengalami Efisiensi', desc: 'Rumor pemangkasan anggaran membuat seluruh tim tegang.', cat: 'Pekerjaan', min: 22, max: 60, cond: { hasJob: true }, icon: 'shield-alert', c: [
    ['Tunjukkan kontribusi terbaik', { reputasi: 9, stres: 10 }, 0, 'Namamu aman dan bahkan dipuji manajemen.'],
    ['Perbarui CV & jejaring', { kecerdasan: 5, stres: 4 }, 0, 'Kamu siap menghadapi segala kemungkinan.'],
  ]},
  { id: 'job_08', title: 'Bonus Akhir Tahun Cair', desc: 'Kinerja perusahaan melampaui target tahunan.', cat: 'Pekerjaan', min: 19, max: 65, cond: { hasJob: true }, icon: 'gift', c: [
    ['Simpan seluruhnya', { kebahagiaan: 8, kecerdasan: 4 }, 25000000, 'Cadangan keuanganmu semakin tebal.'],
    ['Traktir keluarga makan besar', { kebahagiaan: 14, reputasi: 6 }, 18000000, 'Semua anggota keluarga ikut merayakan keberhasilanmu.'],
  ]},
  { id: 'job_09', title: 'Mentor Baru di Kantor', desc: 'Seorang direktur senior bersedia membimbing perkembangan kariermu.', cat: 'Pekerjaan', min: 21, max: 50, cond: { hasJob: true }, icon: 'star', c: [
    ['Belajar rutin setiap bulan', { kecerdasan: 9, reputasi: 9 }, 0, 'Wawasan strategismu berkembang pesat.'],
    ['Kirim terima kasih saja', { reputasi: 3 }, 0, 'Hubungan profesional tetap terjaga sopan.'],
  ]},
  { id: 'job_10', title: 'Sistem Kerja Fleksibel', desc: 'Manajemen menguji coba kebijakan kerja jarak jauh dua hari seminggu.', cat: 'Pekerjaan', min: 20, max: 62, cond: { hasJob: true }, icon: 'laptop', c: [
    ['Manfaatkan untuk keseimbangan hidup', { kebahagiaan: 10, stres: -10, kesehatan: 3 }, 0, 'Produktivitasmu justru meningkat!'],
    ['Tetap datang ke kantor tiap hari', { reputasi: 6, stres: 2 }, 0, 'Atasan melihat dedikasimu yang tinggi.'],
  ]},
  { id: 'job_11', title: 'Kesalahan Data Penting', desc: 'Kamu menyadari ada angka keliru pada laporan yang hampir dikirim.', cat: 'Pekerjaan', min: 19, max: 62, cond: { hasJob: true }, icon: 'alert-circle', c: [
    ['Akui & perbaiki segera', { reputasi: 9, stres: 4 }, 0, 'Atasan menghargai kejujuran dan ketelitianmu.'],
    ['Biarkan & berharap tak terlihat', { stres: 12, reputasi: -10 }, 0, 'Laporan akhirnya bermasalah dan kamu ditegur keras.', 40, 'Untung belum ada yang menyadari, tapi hatimu tak tenang.'],
  ]},
  { id: 'job_12', title: 'Pesta Tahunan Perusahaan', desc: 'Malam penghargaan kantor digelar dengan meriah.', cat: 'Pekerjaan', min: 19, max: 65, cond: { hasJob: true }, icon: 'party-popper', c: [
    ['Berbaur dengan pimpinan', { reputasi: 9, kebahagiaan: 8 }, 0, 'Kamu meninggalkan kesan sangat profesional.'],
    ['Menikmati acara bersama tim', { kebahagiaan: 11, stres: -6 }, 0, 'Keakraban tim semakin erat.'],
  ]},
  { id: 'job_13', title: 'Diminta Memimpin Tim Kecil', desc: 'Kamu ditunjuk sebagai ketua tim proyek beranggotakan 5 orang.', cat: 'Pekerjaan', min: 23, max: 60, cond: { hasJob: true }, icon: 'users', c: [
    ['Terima tantangan kepemimpinan', { reputasi: 11, kecerdasan: 6, stres: 7 }, 10000000, 'Timmu mencetak rekor produktivitas kuartal ini!'],
    ['Tolak dengan sopan', { stres: -4, reputasi: -2 }, 0, 'Kamu memilih fokus sebagai kontributor individu.'],
  ]},
  { id: 'job_14', title: 'Penghargaan Karyawan Teladan', desc: 'Namamu disebut sebagai pegawai terbaik semester ini.', cat: 'Pekerjaan', min: 20, max: 65, cond: { hasJob: true }, icon: 'trophy', c: [
    ['Sampaikan pidato rendah hati', { reputasi: 14, kebahagiaan: 12 }, 15000000, 'Semua rekan kerja bertepuk tangan hangat.'],
    ['Traktir kopi satu divisi', { reputasi: 16, kebahagiaan: 10 }, 11000000, 'Kamu makin dicintai di lingkungan kerja.'],
  ]},
  { id: 'job_15', title: 'Bekerja di Startup Baru', desc: 'Teman lama mengajakmu ikut membangun startup tahap awal.', cat: 'Pekerjaan', min: 21, max: 45, icon: 'rocket', c: [
    ['Ikut sebagai penasihat', { kecerdasan: 6, reputasi: 6 }, 12000000, 'Kontribusimu dihargai dengan imbal hasil menjanjikan.'],
    ['Tolak karena terlalu berisiko', { stres: -4 }, 0, 'Kamu memilih jalur karier yang lebih stabil.'],
  ]},
  { id: 'job_16', title: 'Tawaran Pindah Cabang', desc: 'Perusahaan menawarkan posisi lebih tinggi di kota lain.', cat: 'Pekerjaan', min: 22, max: 58, cond: { hasJob: true }, icon: 'map-pin', c: [
    ['Ambil tunjangan relokasi', { reputasi: 9, kebahagiaan: 6 }, 24000000, 'Tunjangan pindah membuat tabunganmu bertambah.'],
    ['Bertahan di kota sekarang', { stres: -3, kebahagiaan: 4 }, 0, 'Kamu tetap dekat dengan keluarga dan teman.'],
  ]},
  { id: 'job_17', title: 'Otomasi Proses Kerja', desc: 'Kamu menemukan cara memotong waktu kerja tim hingga separuhnya.', cat: 'Pekerjaan', min: 20, max: 60, cond: { hasJob: true }, icon: 'cpu', c: [
    ['Presentasikan ke direksi', { kecerdasan: 8, reputasi: 12 }, 16000000, 'Inovasimu langsung diadopsi secara nasional!'],
    ['Simpan untuk tim sendiri', { stres: -8, kebahagiaan: 6 }, 0, 'Beban kerja harianmu jadi jauh lebih ringan.'],
  ]},
  { id: 'job_18', title: 'Kelelahan Kerja (Burnout)', desc: 'Jadwal padat beberapa bulan terakhir menguras energimu.', cat: 'Pekerjaan', min: 22, max: 65, cond: { hasJob: true }, icon: 'moon', c: [
    ['Ambil cuti penuh seminggu', { energi: 25, stres: -22, kesehatan: 8, kebahagiaan: 12 }, -2000000, 'Kamu kembali bekerja dengan pikiran segar.'],
    ['Paksa tetap lembur', { stres: 14, kesehatan: -8, reputasi: 3 }, 5000000, 'Uang lembur masuk, tetapi tubuhmu makin lelah.'],
  ]},
  { id: 'job_19', title: 'Undangan Jadi Pembicara', desc: 'Universitas lokal mengundangmu berbagi pengalaman industri.', cat: 'Pekerjaan', min: 24, max: 68, cond: { hasJob: true }, icon: 'mic', c: [
    ['Terima dengan penuh semangat', { reputasi: 10, kebahagiaan: 9 }, 4000000, 'Mahasiswa antusias berdiskusi denganmu.'],
    ['Tolak karena sibuk', { stres: -2 }, 0, 'Kamu fokus menyelesaikan target pekerjaan.'],
  ]},
  { id: 'job_20', title: 'Persiapan Masa Pensiun', desc: 'Perusahaan menawarkan program tabungan pensiun berhadiah bonus.', cat: 'Pekerjaan', min: 45, max: 65, cond: { hasJob: true }, icon: 'landmark', c: [
    ['Ikuti program penuh', { kecerdasan: 5, kebahagiaan: 8, stres: -6 }, 30000000, 'Dana masa tuamu semakin aman dan terjamin.'],
    ['Ambil porsi minimum', { kebahagiaan: 3 }, 10000000, 'Arus kas bulananmu tetap longgar.'],
  ]},

  // === PERCINTAAN (18) ===
  { id: 'lov_01', title: 'Cinta Monyet di Sekolah', desc: 'Teman sekelasmu tampak sering tersenyum setiap kali berpapasan.', cat: 'Percintaan', min: 13, max: 17, icon: 'heart', c: [
    ['Ajak ngobrol sepulang sekolah', { kebahagiaan: 11, penampilan: 2 }, 0, 'Obrolan kalian hangat dan penuh tawa.'],
    ['Tulis catatan manis', { kebahagiaan: 9, stres: 2 }, 0, 'Ia membalasnya dengan senyum malu-malu.'],
    ['Fokus belajar saja', { kecerdasan: 4 }, 0, 'Kamu memilih menjaga konsentrasi akademik.'],
  ]},
  { id: 'lov_02', title: 'Pesta Dansa Sekolah', desc: 'Malam pesta tahunan semakin dekat. Banyak teman sudah punya pasangan.', cat: 'Percintaan', min: 15, max: 18, cond: { inSchool: true }, icon: 'sparkles', c: [
    ['Ajak gebetan pergi bersama', { kebahagiaan: 14, reputasi: 8 }, -300000, 'Ia setuju! Malam itu terasa begitu ajaib.', 72, 'Ia sudah ada janji lain, tapi kalian tetap berteman baik.'],
    ['Pergi bersama sahabat', { kebahagiaan: 10, stres: -4 }, -150000, 'Kalian tertawa sepanjang malam tanpa beban.'],
  ]},
  { id: 'lov_03', title: 'Pertemuan di Kedai Kopi', desc: 'Seseorang dengan senyum hangat mengajakmu berbagi meja saat hujan.', cat: 'Percintaan', min: 18, max: 55, icon: 'coffee', c: [
    ['Ajak berkenalan & tukar kontak', { kebahagiaan: 10, penampilan: 2 }, -100000, 'Percakapan mengalir alami hingga hujan reda.'],
    ['Sapa singkat lalu pergi', { stres: -2 }, 0, 'Kamu menikmati kopi dalam ketenangan.'],
  ]},
  { id: 'lov_04', title: 'Makan Malam Ulang Tahun Pasangan', desc: 'Tanggal istimewa pasanganmu jatuh akhir pekan ini.', cat: 'Percintaan', min: 18, max: 75, cond: { hasPartner: true }, icon: 'heart', c: [
    ['Siapkan kejutan romantis', { kebahagiaan: 16, reputasi: 4 }, -2500000, 'Pasanganmu sangat terharu dengan perhatianmu.'],
    ['Masak hidangan favoritnya', { kebahagiaan: 14, stres: -4 }, -400000, 'Makan malam hangat di rumah terasa begitu intim.'],
  ]},
  { id: 'lov_05', title: 'Salah Paham Kecil', desc: 'Pasanganmu terlihat diam setelah membaca sebuah pesan singkat.', cat: 'Percintaan', min: 18, max: 75, cond: { hasPartner: true }, icon: 'message-circle', c: [
    ['Jelaskan dengan jujur & tenang', { kebahagiaan: 8, stres: -5 }, 0, 'Salah paham terurai dan kepercayaan makin kuat.'],
    ['Ajak jalan sore meredakan suasana', { kebahagiaan: 9 }, -250000, 'Kalian kembali tersenyum bersama.'],
    ['Balas dengan emosi', { kebahagiaan: -10, stres: 10 }, 0, 'Perdebatan kecil berubah jadi perang dingin.'],
  ]},
  { id: 'lov_06', title: 'Perayaan Hari Jadian', desc: 'Satu tahun berlalu begitu cepat sejak kalian bersama.', cat: 'Percintaan', min: 18, max: 75, cond: { hasPartner: true }, icon: 'gift', c: [
    ['Beri hadiah perhiasan/jam', { kebahagiaan: 15, reputasi: 4 }, -3500000, 'Matanya berbinar bahagia menerima hadiahmu.'],
    ['Tulis surat penuh kenangan', { kebahagiaan: 13 }, 0, 'Ia menyimpan surat itu di dompetnya.'],
  ]},
  { id: 'lov_07', title: 'Dikenalkan ke Keluarga Pasangan', desc: 'Momen penting bertemu langsung dengan orang tua pasangan.', cat: 'Percintaan', min: 19, max: 50, cond: { hasPartner: true }, icon: 'users', c: [
    ['Bawa buah tangan & bersikap sopan', { kebahagiaan: 12, reputasi: 8 }, -800000, 'Orang tua pasangan langsung menyukaimu!'],
    ['Jadilah diri sendiri dengan santai', { kebahagiaan: 8, reputasi: 4 }, 0, 'Suasana makan malam berjalan hangat dan cair.'],
  ]},
  { id: 'lov_08', title: 'Tawaran Kencan Buta', desc: 'Sahabatmu bersemangat mengenalkanmu pada teman kerjanya.', cat: 'Percintaan', min: 20, max: 50, icon: 'smile', c: [
    ['Terima & datang rapi', { kebahagiaan: 10, penampilan: 3 }, -400000, 'Ternyata kalian punya banyak kesamaan!'],
    ['Tolak dengan sopan', { stres: -2 }, 0, 'Kamu belum terburu-buru mencari pasangan baru.'],
  ]},
  { id: 'lov_09', title: 'Pesan dari Mantan', desc: 'Mantan pasanganmu tiba-tiba menanyakan kabarmu di malam hari.', cat: 'Percintaan', min: 20, max: 60, icon: 'phone', c: [
    ['Balas sopan & jaga batas', { kecerdasan: 4, stres: -2 }, 0, 'Kamu sudah berdamai dengan masa lalu.'],
    ['Abaikan pesan itu', { kebahagiaan: 2, stres: -4 }, 0, 'Fokusmu tetap pada masa kini.'],
    ['Ajak bertemu kembali', { kebahagiaan: 4, stres: 8, reputasi: -4 }, -300000, 'Pertemuan itu memunculkan kembali kenangan lama.'],
  ]},
  { id: 'lov_10', title: 'Ujian Hubungan Jarak Jauh', desc: 'Kesibukan membuat kalian sulit bertemu selama sebulan.', cat: 'Percintaan', min: 19, max: 55, cond: { hasPartner: true }, icon: 'globe', c: [
    ['Kirim paket kejutan & telepon rutin', { kebahagiaan: 11, stres: -4 }, -1000000, 'Rasa rindu terobati dan hubungan tetap kokoh.'],
    ['Kunjungi di akhir pekan', { kebahagiaan: 15 }, -2500000, 'Pertemuan singkat itu terasa sangat berharga.'],
  ]},
  { id: 'lov_11', title: 'Komentar Manis di Media Sosial', desc: 'Seorang pengagum memuji foto terbarumu dengan sopan.', cat: 'Percintaan', min: 17, max: 50, icon: 'heart', c: [
    ['Balas ramah', { kebahagiaan: 6, penampilan: 2 }, 0, 'Kepercayaan dirimu sedikit meningkat.'],
    ['Biarkan saja', { kebahagiaan: 2 }, 0, 'Kamu memilih menjaga privasi.'],
  ]},
  { id: 'lov_12', title: 'Rencana Liburan Berdua', desc: 'Pasanganmu mengajak menjelajahi pantai eksotis bulan depan.', cat: 'Percintaan', min: 20, max: 70, cond: { hasPartner: true }, icon: 'palmtree', c: [
    ['Berangkat & nikmati sunset', { kebahagiaan: 18, stres: -14 }, -7500000, 'Foto liburan kalian penuh kebahagiaan.'],
    ['Ganti dengan staycation kota', { kebahagiaan: 11, stres: -9 }, -1800000, 'Tetap romantis dan hemat biaya.'],
  ]},
  { id: 'lov_13', title: 'Hobi Baru Bersama Pasangan', desc: 'Kalian mencoba kelas memasak atau menari bersama.', cat: 'Percintaan', min: 19, max: 75, cond: { hasPartner: true }, icon: 'music', c: [
    ['Ikuti sampai mahir', { kebahagiaan: 13, kebugaran: 3, stres: -8 }, -900000, 'Kalian tertawa lepas belajar gerakan baru.'],
    ['Coba sekali untuk seru-seruan', { kebahagiaan: 9, stres: -5 }, -450000, 'Menjadi topik obrolan lucu sepanjang minggu.'],
  ]},
  { id: 'lov_14', title: 'Diskusi Keuangan Rumah Tangga', desc: 'Kalian sepakat menata tujuan tabungan untuk masa depan.', cat: 'Percintaan', min: 22, max: 70, cond: { hasPartner: true }, icon: 'calculator', c: [
    ['Buka tabungan bersama', { kebahagiaan: 10, kecerdasan: 5, stres: -6 }, 0, 'Kalian merasa semakin kompak sebagai tim.'],
    ['Tetap pisahkan rekening masing-masing', { kecerdasan: 4 }, 0, 'Kalian menjaga kemandirian finansial masing-masing.'],
  ]},
  { id: 'lov_15', title: 'Surat Cinta Rahasia', desc: 'Seseorang menyelipkan amplop merah muda di meja kerjamu.', cat: 'Percintaan', min: 18, max: 45, icon: 'mail', c: [
    ['Baca dengan senyum', { kebahagiaan: 8, penampilan: 2 }, 0, 'Ternyata ada yang diam-diam mengagumimu.'],
    ['Simpan tanpa menanggapi', { stres: -2 }, 0, 'Kamu tetap fokus pada kehidupanmu.'],
  ]},
  { id: 'lov_16', title: 'Momen Romantis Saat Hujan', desc: 'Payungmu cukup lebar untuk berbagi dengan seseorang yang terburu-buru.', cat: 'Percintaan', min: 18, max: 60, icon: 'cloud-rain', c: [
    ['Tawarkan berbagi payung', { kebahagiaan: 10, reputasi: 6 }, 0, 'Ia berterima kasih hangat dan kalian berbincang sepanjang jalan.'],
    ['Berikan payung cadangan', { kebahagiaan: 7, reputasi: 5 }, -50000, 'Perbuatan kecilmu mencerahkan harinya.'],
  ]},
  { id: 'lov_17', title: 'Godaan Pihak Ketiga', desc: 'Seseorang di pesta berusaha terlalu dekat meski tahu statusmu.', cat: 'Percintaan', min: 21, max: 65, cond: { hasPartner: true }, icon: 'shield', c: [
    ['Tolak tegas & setia', { kebahagiaan: 8, reputasi: 8 }, 0, 'Integritas dan kesetiaanmu tak tergoyahkan.'],
    ['Ajak ngobrol terlalu lama', { kebahagiaan: 2, stres: 8, reputasi: -8 }, 0, 'Rumor sempat beredar sebelum kamu mengklarifikasinya.'],
  ]},
  { id: 'lov_18', title: 'Kenangan Emas Bersama', desc: 'Kalian membuka kembali kotak berisi tiket konser dan foto lama.', cat: 'Percintaan', min: 30, max: 85, cond: { hasPartner: true }, icon: 'heart', c: [
    ['Rencanakan kencan nostalgia', { kebahagiaan: 16, stres: -10 }, -1500000, 'Cinta kalian terasa hangat seperti hari pertama.'],
    ['Nikmati sore bercerita di rumah', { kebahagiaan: 13, stres: -8 }, 0, 'Rasa syukur mengalir begitu dalam.'],
  ]},

  // === PERSAHABATAN (15) ===
  { id: 'frd_01', title: 'Sahabat Mengajak Petualangan', desc: 'Temanmu mengajak mendaki bukit untuk melihat matahari terbit.', cat: 'Persahabatan', min: 14, max: 45, icon: 'mountain', c: [
    ['Ikut & nikmati pemandangan', { kebahagiaan: 14, kebugaran: 6, stres: -10 }, -400000, 'Puncak bukit menyuguhkan panorama memukau.'],
    ['Tolak karena ingin tidur', { energi: 10, kebahagiaan: 2 }, 0, 'Akhir pekan santai di rumah juga menyenangkan.'],
  ]},
  { id: 'frd_02', title: 'Teman Meminjam Uang', desc: 'Kawan lama meminta bantuan pinjaman untuk modal usaha kecil.', cat: 'Persahabatan', min: 20, max: 65, icon: 'coins', c: [
    ['Pinjamkan dengan perjanjian', { kebahagiaan: 6, reputasi: 5 }, -5000000, 'Ia berjanji mengembalikan saat bisnisnya mulai jalan.'],
    ['Bantu promosi saja', { reputasi: 4 }, 0, 'Temanmu menghargai dukungan moralmu.'],
    ['Tolak dengan sopan', { stres: -2, reputasi: -2 }, 0, 'Uangmu tetap aman tanpa risiko piutang.'],
  ]},
  { id: 'frd_03', title: 'Undangan Pernikahan Sahabat', desc: 'Salah satu sahabat terbaikmu akan menikah bulan depan.', cat: 'Persahabatan', min: 21, max: 55, icon: 'heart', c: [
    ['Hadir penuh suka cita', { kebahagiaan: 12, reputasi: 6 }, -800000, 'Kalian berpelukan haru di pelaminan.'],
    ['Kirim kado spesial', { kebahagiaan: 7, reputasi: 4 }, -1500000, 'Sahabatmu sangat senang meski kamu berhalangan hadir.'],
    ['Abaikan undangan', { kebahagiaan: -4, reputasi: -8 }, 0, 'Persahabatan kalian mulai merenggang.'],
  ]},
  { id: 'frd_04', title: 'Kumpul Nostalgia Akhir Pekan', desc: 'Geng sekolah dulu mengajak makan malam bersama.', cat: 'Persahabatan', min: 19, max: 70, icon: 'utensils', c: [
    ['Hadir & traktir minuman', { kebahagiaan: 13, reputasi: 7 }, -600000, 'Tawa pecah mengingat kisah masa muda.'],
    ['Datang & bayar sendiri', { kebahagiaan: 10 }, -200000, 'Obrolan tetap hangat sampai malam.'],
  ]},
  { id: 'frd_05', title: 'Turnamen Game Lokal', desc: 'Temanmu mengajak membentuk tim untuk lomba esports kota.', cat: 'Persahabatan', min: 13, max: 35, icon: 'gamepad-2', c: [
    ['Ikut bertanding seru', { kebahagiaan: 12, stres: -4 }, 2500000, 'Timmu sukses masuk semifinal dan membawa pulang hadiah!', 55, 'Kalah di babak awal, tapi pengalaman tim sangat seru.'],
    ['Jadi pendukung saja', { kebahagiaan: 6 }, 0, 'Suasana arena tetap meriah.'],
  ]},
  { id: 'frd_06', title: 'Sahabat Pindah ke Luar Negeri', desc: 'Kawan dekatmu mendapat pekerjaan di Eropa dan akan berangkat.', cat: 'Persahabatan', min: 20, max: 55, icon: 'plane', c: [
    ['Beri jamuan perpisahan', { kebahagiaan: 10, reputasi: 5 }, -700000, 'Kalian berjanji tetap rutin menghubungi satu sama lain.'],
    ['Antar langsung ke bandara', { kebahagiaan: 9 }, -150000, 'Momen perpisahan penuh doa dan harapan.'],
  ]},
  { id: 'frd_07', title: 'Rekomendasi Buku Bagus', desc: 'Temanmu meminjamkan buku pengembangan diri favoritnya.', cat: 'Persahabatan', min: 14, max: 70, icon: 'book-open', c: [
    ['Baca sampai tuntas', { kecerdasan: 6, kebahagiaan: 5 }, 0, 'Isinya memberi banyak sudut pandang segar.'],
    ['Simpan di rak dulu', { kecerdasan: 1 }, 0, 'Suatu hari nanti pasti akan kamu baca.'],
  ]},
  { id: 'frd_08', title: 'Diajak Jadi Saksi Acara', desc: 'Teman dekat memintamu menjadi pembawa acara di syukurannya.', cat: 'Persahabatan', min: 18, max: 60, icon: 'mic', c: [
    ['Terima dengan senang hati', { kebahagiaan: 9, reputasi: 8 }, 0, 'Acara berlangsung meriah berkat pembawaanmu.'],
    ['Tolak karena demam panggung', { stres: -2 }, 0, 'Temanmu memahaminya dengan santai.'],
  ]},
  { id: 'frd_09', title: 'Kesalahpahaman di Grup Chat', desc: 'Leluconmu disalahartikan oleh salah satu teman di grup.', cat: 'Persahabatan', min: 14, max: 55, icon: 'message-circle', c: [
    ['Minta maaf dengan tulus', { reputasi: 6, kebahagiaan: 4 }, 0, 'Suasana grup kembali damai dan cair.'],
    ['Keluar dari grup', { stres: -2, reputasi: -6 }, 0, 'Hubungan dengan beberapa teman menjadi dingin.'],
  ]},
  { id: 'frd_10', title: 'Komunitas Lari Pagi', desc: 'Temanmu mengajak bergabung dengan klub lari akhir pekan.', cat: 'Persahabatan', min: 15, max: 65, icon: 'footprints', c: [
    ['Ikut berlari rutin', { kebugaran: 8, kesehatan: 6, kebahagiaan: 7 }, 0, 'Tubuh makin bugar dan teman bertambah banyak.'],
    ['Nongkrong sarapannya saja', { kebahagiaan: 6 }, -100000, 'Tetap seru tanpa berkeringat terlalu banyak.'],
  ]},
  { id: 'frd_11', title: 'Kabar Buruk Sahabat', desc: 'Sahabatmu baru saja kehilangan pekerjaannya dan merasa terpukul.', cat: 'Persahabatan', min: 20, max: 65, icon: 'heart-handshake', c: [
    ['Temani & bantu cari lowongan', { kebahagiaan: 8, reputasi: 9 }, -300000, 'Dukunganmu menjadi penyemangat terbesarnya.'],
    ['Kirim makanan favoritnya', { kebahagiaan: 6, reputasi: 5 }, -250000, 'Pesan kecilmu berhasil membuatnya tersenyum lagi.'],
  ]},
  { id: 'frd_12', title: 'Kolaborasi Proyek Hobi', desc: 'Seorang kawan mengajak membuat podcast mingguan bersama.', cat: 'Persahabatan', min: 17, max: 50, icon: 'radio', c: [
    ['Mulai episode pertama', { kebahagiaan: 10, reputasi: 6, kecerdasan: 4 }, -1200000, 'Episode perdana langsung didengar ratusan orang!'],
    ['Tunda sampai ada waktu', { stres: -2 }, 0, 'Kamu menyimpan ide itu untuk masa depan.'],
  ]},
  { id: 'frd_13', title: 'Pesta Kejutan Ulang Tahun', desc: 'Teman-teman merencanakan pesta kecil tanpa sepengetahuanmu.', cat: 'Persahabatan', min: 12, max: 65, icon: 'party-popper', c: [
    ['Nikmati setiap momen', { kebahagiaan: 15, stres: -10 }, 0, 'Kamu merasa sangat dihargai oleh sahabatmu.'],
    ['Balas dengan traktiran es krim', { kebahagiaan: 13, reputasi: 6 }, -400000, 'Malam penuh tawa yang tak terlupakan.'],
  ]},
  { id: 'frd_14', title: 'Teman Minta Saran Karier', desc: 'Junior atau teman bingung memilih jurusan/pekerjaan.', cat: 'Persahabatan', min: 20, max: 70, icon: 'compass', c: [
    ['Berbagi pengalaman jujur', { kebahagiaan: 8, reputasi: 7, kecerdasan: 2 }, 0, 'Nasihatmu sangat membantu langkah mereka.'],
    ['Berikan tautan bacaan bagus', { kebahagiaan: 4, reputasi: 3 }, 0, 'Ia berterima kasih atas referensimu.'],
  ]},
  { id: 'frd_15', title: 'Kunjungan Rumah Sahabat Lama', desc: 'Setelah bertahun-tahun, kamu mampir ke rumah kawan masa kecil.', cat: 'Persahabatan', min: 25, max: 85, icon: 'home', c: [
    ['Bawa oleh-oleh khas', { kebahagiaan: 12, reputasi: 6 }, -400000, 'Kalian bercerita nostalgia hingga senja.'],
    ['Mampir sebentar saja', { kebahagiaan: 7 }, 0, 'Silaturahmi tetap terjalin hangat.'],
  ]},

  // === KEUANGAN (18) ===
  { id: 'fin_01', title: 'Menemukan Dompet di Jalan', desc: 'Di trotoar tergeletak dompet tebal berisi uang tunai dan KTP.', cat: 'Keuangan', min: 12, max: 80, icon: 'wallet', c: [
    ['Kembalikan ke pemiliknya', { reputasi: 14, kebahagiaan: 10 }, 500000, 'Pemiliknya sangat lega dan memberimu hadiah terima kasih!'],
    ['Ambil uangnya saja', { reputasi: -12, stres: 8 }, 2500000, 'Uang bertambah, tetapi hatimu tidak tenang.'],
  ]},
  { id: 'fin_02', title: 'Diskon Besar Akhir Tahun', desc: 'Barang yang sudah lama kamu incar turun harga hingga 50%.', cat: 'Keuangan', min: 17, max: 75, icon: 'shopping-bag', c: [
    ['Beli sekarang mumpung diskon', { kebahagiaan: 10, penampilan: 3 }, -2500000, 'Kamu puas mendapatkan barang impian lebih murah.'],
    ['Tahan diri & tabung', { kecerdasan: 5, stres: -2 }, 0, 'Kedisiplinan finansialmu terjaga.'],
  ]},
  { id: 'fin_03', title: 'Dividen Saham Cair', desc: 'Salah satu perusahaan dalam portofolio membagikan dividen tunai.', cat: 'Keuangan', min: 19, max: 85, icon: 'trending-up', c: [
    ['Reinvestasikan lagi', { kecerdasan: 6, kebahagiaan: 8 }, 8000000, 'Efek bunga berbunga mulai bekerja untukmu!'],
    ['Nikmati untuk hiburan', { kebahagiaan: 11, stres: -6 }, 8000000, 'Menikmati hasil kerja cerdasmu.'],
  ]},
  { id: 'fin_04', title: 'Pengembalian Pajak', desc: 'Kantor pajak mengonfirmasi kelebihan pembayaran tahun lalu.', cat: 'Keuangan', min: 21, max: 75, icon: 'banknote', c: [
    ['Masukkan ke dana darurat', { kebahagiaan: 9, stres: -6 }, 6500000, 'Dana daruratmu makin aman.'],
    ['Gunakan untuk liburan', { kebahagiaan: 13, stres: -10 }, 6500000, 'Pikiranmu kembali segar setelah berlibur.'],
  ]},
  { id: 'fin_05', title: 'Tawaran Skema Cepat Kaya', desc: 'Seorang kenalan menawarkan investasi dengan janji untung 40% per bulan.', cat: 'Keuangan', min: 18, max: 75, icon: 'alert-triangle', c: [
    ['Tolak — terlalu bagus jadi nyata', { kecerdasan: 8, reputasi: 4 }, 0, 'Sebulan kemudian skema itu terbukti penipuan!'],
    ['Coba tanam modal kecil', { stres: 10, kebahagiaan: -8 }, -10000000, 'Pengelola tiba-tiba menghilang membawa uangmu.', 25, 'Beruntung kamu sempat menarik dana lebih awal.'],
  ]},
  { id: 'fin_06', title: 'Biaya Servis Mendadak', desc: 'Peralatan penting atau kendaraan di rumah butuh perbaikan segera.', cat: 'Keuangan', min: 19, max: 80, icon: 'wrench', c: [
    ['Perbaiki di bengkel resmi', { kebahagiaan: 2, stres: -2 }, -3200000, 'Kini semuanya kembali berfungsi normal dan aman.'],
    ['Perbaiki sendiri', { kecerdasan: 4, energi: -8 }, -600000, 'Kamu hemat banyak meski agak belepotan.', 65, 'Akhirnya tetap harus dibawa ke teknisi juga.'],
  ]},
  { id: 'fin_07', title: 'Peluang Lelang Barang Antik', desc: 'Sebuah toko antik menjual koleksi langka dengan harga miring.', cat: 'Keuangan', min: 22, max: 75, icon: 'gem', c: [
    ['Beli & jual kembali', { kecerdasan: 5, kebahagiaan: 8 }, 15000000, 'Kolektor membelinya jauh di atas harga belimu!', 60, 'Harganya biasa saja saat dijual ulang.'],
    ['Lewati saja', { stres: -2 }, 0, 'Uang tunaimu tetap utuh.'],
  ]},
  { id: 'fin_08', title: 'Kenaikan Harga Sewa & Hidup', desc: 'Inflasi membuat pengeluaran bulanan terasa lebih berat.', cat: 'Keuangan', min: 20, max: 80, icon: 'trending-down', c: [
    ['Atur ulang anggaran ketat', { kecerdasan: 6, stres: 3 }, 0, 'Kamu berhasil memangkas biaya tak perlu.'],
    ['Cari penghasilan tambahan', { stres: 6, energi: -8 }, 5500000, 'Pendapatan tambahan menutup kenaikan biaya hidup.'],
  ]},
  { id: 'fin_09', title: 'Cashback & Poin Kartu', desc: 'Poin loyalitasmu terkumpul cukup banyak untuk ditukar.', cat: 'Keuangan', min: 19, max: 75, icon: 'tag', c: [
    ['Tukar voucher belanja harian', { kebahagiaan: 6 }, 1200000, 'Belanja bulanan terasa jauh lebih ringan.'],
    ['Tukar tiket hiburan', { kebahagiaan: 10, stres: -6 }, 0, 'Akhir pekan penuh hiburan gratis!'],
  ]},
  { id: 'fin_10', title: 'Teman Ajak Patungan Beli Tanah', desc: 'Peluang membeli lahan kecil di kawasan berkembang.', cat: 'Keuangan', min: 25, max: 65, icon: 'map', c: [
    ['Ikut patungan setelah cek legalitas', { kecerdasan: 7, reputasi: 4 }, 22000000, 'Nilai lahan itu melonjak dalam beberapa waktu!', 65, 'Harga masih stagnan, perlu kesabaran.'],
    ['Tolak karena butuh likuiditas', { stres: -2 }, 0, 'Uang tunaimu tetap fleksibel.'],
  ]},
  { id: 'fin_11', title: 'Hadiah Undian Minimarket', desc: 'Struk belanja harianmu memenangkan undian bulanan!', cat: 'Keuangan', min: 14, max: 85, icon: 'gift', c: [
    ['Ambil hadiah uang tunai', { kebahagiaan: 12 }, 3500000, 'Rezeki tak terduga selalu menyenangkan!'],
    ['Bagi sebagian ke panti asuhan', { kebahagiaan: 14, reputasi: 8 }, 2000000, 'Berbagi membuat berkahnya berlipat ganda.'],
  ]},
  { id: 'fin_12', title: 'Kesempatan Melunasi Utang', desc: 'Bank menawarkan potongan bunga untuk pelunasan cepat.', cat: 'Keuangan', min: 21, max: 75, icon: 'check-circle', c: [
    ['Ambil penawaran hemat bunga', { kecerdasan: 6, stres: -10, kebahagiaan: 8 }, -2000000, 'Beban pikiranmu berkurang drastis.'],
    ['Pertahankan cicilan normal', { stres: 1 }, 0, 'Uang tunai tetap tersedia untuk kebutuhan lain.'],
  ]},
  { id: 'fin_13', title: 'Kursus Literasi Finansial', desc: 'Komunitas mengadakan kelas pengelolaan kekayaan modern.', cat: 'Keuangan', min: 18, max: 60, icon: 'book', c: [
    ['Ikuti dan terapkan ilmunya', { kecerdasan: 8, stres: -4 }, -500000, 'Rencana investasimu kini jauh lebih terarah.'],
    ['Pelajari ringkasannya saja', { kecerdasan: 3 }, 0, 'Lumayan sebagai pengingat dasar menabung.'],
  ]},
  { id: 'fin_14', title: 'Salah Transfer Masuk Rekening', desc: 'Uang cukup besar tiba-tiba masuk dari nomor tidak dikenal.', cat: 'Keuangan', min: 18, max: 80, icon: 'alert-circle', c: [
    ['Laporkan ke bank segera', { reputasi: 10, kebahagiaan: 6 }, 0, 'Bank memuji kejujuranmu dan mengembalikannya.'],
    ['Tunggu konfirmasi resmi', { kecerdasan: 4 }, 0, 'Kamu tidak menyentuh dana yang bukan hakmu.'],
  ]},
  { id: 'fin_15', title: 'Peluang Jual Karya Digital', desc: 'Foto dan desain buatanmu menarik minat pasar daring.', cat: 'Keuangan', min: 16, max: 60, icon: 'image', c: [
    ['Unggah ke marketplace', { kecerdasan: 5, kebahagiaan: 8 }, 6000000, 'Beberapa pembeli melisensikan karyamu!'],
    ['Bagikan gratis sebagai portofolio', { reputasi: 8, kebahagiaan: 6 }, 0, 'Namamu makin dikenal di komunitas kreatif.'],
  ]},
  { id: 'fin_16', title: 'Tawaran Asuransi Pendidikan', desc: 'Agen menawarkan proteksi jangka panjang bagi keluarga.', cat: 'Keuangan', min: 25, max: 55, icon: 'shield', c: [
    ['Ambil paket dasar', { stres: -6, kecerdasan: 4 }, -4500000, 'Masa depan keluarga terasa lebih terlindungi.'],
    ['Bandingkan dengan tabungan biasa', { kecerdasan: 6 }, 0, 'Kamu memilih instrumen paling efisien.'],
  ]},
  { id: 'fin_17', title: 'Royalti Kecil Tak Terduga', desc: 'Artikel atau video lamamu kembali viral dan menghasilkan pemasukan.', cat: 'Keuangan', min: 17, max: 70, icon: 'zap', c: [
    ['Manfaatkan momentum buat konten baru', { kebahagiaan: 10, reputasi: 6 }, 9500000, 'Pendapatan iklan melonjak drastis!'],
    ['Nikmati saja bonusnya', { kebahagiaan: 9 }, 5000000, 'Karya lama masih terus bekerja untukmu.'],
  ]},
  { id: 'fin_18', title: 'Audit Arus Kas Tahunan', desc: 'Kamu menyadari beberapa langganan aplikasi jarang terpakai.', cat: 'Keuangan', min: 18, max: 80, icon: 'calculator', c: [
    ['Hentikan semua yang mubazir', { kecerdasan: 5, kebahagiaan: 5 }, 2400000, 'Kamu menghemat jutaan rupiah per tahun!'],
    ['Sisakan satu yang favorit', { kebahagiaan: 6 }, 1200000, 'Tetap hemat tanpa mengorbankan hiburan.'],
  ]},

  // === KESEHATAN (15) ===
  { id: 'hth_01', title: 'Vaksinasi & Imunisasi', desc: 'Puskesmas mengadakan pemeriksaan dan vaksinasi rutin.', cat: 'Kesehatan', min: 1, max: 12, icon: 'shield', c: [
    ['Ikut dengan berani', { kesehatan: 10, kebahagiaan: 3 }, 0, 'Daya tahan tubuhmu kini semakin kuat.'],
    ['Minta ditemani orang tua', { kesehatan: 10, kebahagiaan: 5 }, 0, 'Rasa takut cepat hilang dengan dukungan mereka.'],
  ]},
  { id: 'hth_02', title: 'Tantangan Kebugaran 30 Hari', desc: 'Teman-teman mengajak rutin olahraga selama sebulan penuh.', cat: 'Kesehatan', min: 14, max: 65, icon: 'dumbbell', c: [
    ['Selesaikan sampai hari ke-30', { kebugaran: 10, kesehatan: 8, penampilan: 5 }, 0, 'Tubuh terasa jauh lebih ringan dan bertenaga!'],
    ['Ikut seminggu saja', { kebugaran: 3, kesehatan: 2 }, 0, 'Awal yang baik untuk membiasakan diri bergerak.'],
  ]},
  { id: 'hth_03', title: 'Kualitas Tidur Menurun', desc: 'Kamu sering terjaga lewat tengah malam menatap layar ponsel.', cat: 'Kesehatan', min: 15, max: 70, icon: 'moon', c: [
    ['Terapkan aturan tanpa layar sebelum tidur', { kesehatan: 7, energi: 14, stres: -8 }, 0, 'Bangun pagi kini terasa jauh lebih segar.'],
    ['Minum kopi lebih banyak', { energi: 8, stres: 6, kesehatan: -4 }, 0, 'Tetap terjaga, tetapi tubuh terasa kurang pulih.'],
  ]},
  { id: 'hth_04', title: 'Medical Check-Up Tahunan', desc: 'Klinik menawarkan paket pemeriksaan kesehatan menyeluruh.', cat: 'Kesehatan', min: 25, max: 90, icon: 'stethoscope', c: [
    ['Ambil pemeriksaan lengkap', { kesehatan: 8, stres: -8 }, -2500000, 'Hasilnya membantu menjaga kondisi tubuh sejak dini.'],
    ['Tunda ke tahun depan', { stres: 2 }, 0, 'Kamu merasa tubuhmu masih baik-baik saja.'],
  ]},
  { id: 'hth_05', title: 'Cedera Ringan Saat Olahraga', desc: 'Pergelangan kakimu terkilir ketika berlari cukup cepat.', cat: 'Kesehatan', min: 10, max: 70, icon: 'activity', c: [
    ['Istirahat & fisioterapi', { kesehatan: 6, kebugaran: -2, stres: -2 }, -1200000, 'Kaki cepat pulih sempurna tanpa komplikasi.'],
    ['Kompres es di rumah', { kesehatan: 2, stres: 2 }, 0, 'Lumayan meredakan bengkak dalam beberapa hari.'],
  ]},
  { id: 'hth_06', title: 'Alergi Makanan Musiman', desc: 'Tiba-tiba muncul ruam gatal setelah menyantap makanan laut.', cat: 'Kesehatan', min: 8, max: 80, icon: 'alert-circle', c: [
    ['Periksa ke dokter kulit', { kesehatan: 8, penampilan: 2 }, -800000, 'Obat resep segera meredakan gejala dalam sehari.'],
    ['Minum air & istirahat', { kesehatan: -2, energi: -5 }, 0, 'Gejala mereda perlahan dalam beberapa hari.'],
  ]},
  { id: 'hth_07', title: 'Sakit Gigi Mengganggu', desc: 'Nyeri gigi geraham membuatmu sulit makan dengan nyaman.', cat: 'Kesehatan', min: 6, max: 85, icon: 'smile', c: [
    ['Segera ke dokter gigi', { kesehatan: 7, penampilan: 3, kebahagiaan: 6 }, -1500000, 'Masalah teratasi dan senyummu kembali ceria!'],
    ['Tahan dengan obat pereda', { kesehatan: -3, stres: 5 }, -50000, 'Rasa sakit hilang sementara saja.'],
  ]},
  { id: 'hth_08', title: 'Pola Makan Sehat di Rumah', desc: 'Kamu memutuskan mulai rutin memasak sayur dan protein segar.', cat: 'Kesehatan', min: 18, max: 85, icon: 'apple', c: [
    ['Konsisten sebulan penuh', { kesehatan: 9, kebugaran: 6, penampilan: 3 }, -500000, 'Energi harianmu terasa stabil sepanjang hari.'],
    ['Campur dengan cheat day', { kebahagiaan: 6, kesehatan: 4 }, -300000, 'Seimbang dan mudah dipertahankan.'],
  ]},
  { id: 'hth_09', title: 'Tekanan Mental Menumpuk', desc: 'Banyak tuntutan hidup membuat pikiran terasa berat.', cat: 'Kesehatan', min: 16, max: 75, icon: 'brain', c: [
    ['Bicara dengan psikolog', { stres: -20, kebahagiaan: 14, kesehatan: 5 }, -1200000, 'Sesi konseling membantumu bernapas lega kembali.'],
    ['Meditasi dan jalan santai', { stres: -12, kebahagiaan: 8 }, 0, 'Ketenangan perlahan kembali menyapa.'],
  ]},
  { id: 'hth_10', title: 'Terapi Pijat Relaksasi', desc: 'Punggung dan bahumu terasa kaku setelah duduk berjam-jam.', cat: 'Kesehatan', min: 20, max: 85, icon: 'sparkles', c: [
    ['Ambil sesi pijat 90 menit', { stres: -14, energi: 12, kesehatan: 4 }, -450000, 'Otot-otot tubuhmu kembali rileks!'],
    ['Peregangan di rumah', { stres: -5, kebugaran: 2 }, 0, 'Lumayan membantu mengurangi pegal.'],
  ]},
  { id: 'hth_11', title: 'Donor Darah Sukarela', desc: 'Palang Merah membuka posko donor darah di dekat kantormu.', cat: 'Kesehatan', min: 18, max: 60, icon: 'heart', c: [
    ['Ikut mendonorkan darah', { kesehatan: 4, kebahagiaan: 10, reputasi: 10 }, 0, 'Satu kantong darahmu membantu menyelamatkan sesama.'],
    ['Bagikan infonya ke teman', { reputasi: 3 }, 0, 'Beberapa temanmu ikut mendaftar.'],
  ]},
  { id: 'hth_12', title: 'Mata Lelah Akibat Layar', desc: 'Pandangan terasa kabur setelah bekerja lama di depan komputer.', cat: 'Kesehatan', min: 15, max: 75, icon: 'eye', c: [
    ['Ganti kacamata antiradiasi', { kesehatan: 6, kecerdasan: 2 }, -1400000, 'Penglihatan kembali tajam dan nyaman.'],
    ['Terapkan jeda 20-20-20', { kesehatan: 4, stres: -3 }, 0, 'Mata terasa lebih segar tanpa biaya.'],
  ]},
  { id: 'hth_13', title: 'Flu Musiman Melanda', desc: 'Cuaca pancaroba membuat banyak orang di sekitarmu jatuh sakit.', cat: 'Kesehatan', min: 3, max: 90, icon: 'thermometer', c: [
    ['Istirahat total & vitamin', { kesehatan: 7, energi: 8 }, -300000, 'Tubuh cepat pulih sebelum flu memburuk.'],
    ['Tetap beraktivitas seperti biasa', { kesehatan: -6, energi: -10 }, 0, 'Flu bertahan jauh lebih lama dari seharusnya.'],
  ]},
  { id: 'hth_14', title: 'Pemeriksaan Jantung Lansia', desc: 'Dokter menyarankan jalan santai setiap pagi untuk menjaga jantung.', cat: 'Kesehatan', min: 55, max: 95, icon: 'heart-pulse', c: [
    ['Disiplin jalan pagi setiap hari', { kesehatan: 10, kebugaran: 8, kebahagiaan: 8 }, 0, 'Kondisi jantungmu tetap stabil dan bugar.'],
    ['Sesekali saja kalau sempat', { kesehatan: 2 }, 0, 'Dokter mengingatkan agar lebih konsisten.'],
  ]},
  { id: 'hth_15', title: 'Retret Kesehatan Alam', desc: 'Pusat wellness menawarkan program detoks digital 3 hari di pegunungan.', cat: 'Kesehatan', min: 22, max: 80, icon: 'flower', c: [
    ['Ikuti retret penuh ketenangan', { stres: -22, kesehatan: 8, kebahagiaan: 14, energi: 15 }, -4500000, 'Kamu pulang dengan jiwa dan raga yang baru.'],
    ['Matikan notifikasi sehari di rumah', { stres: -10, kebahagiaan: 6 }, 0, 'Hemat dan tetap menenangkan!'],
  ]},

  // === KECELAKAAN (12) ===
  { id: 'acc_01', title: 'Terpeleset di Lantai Licin', desc: 'Kamu kurang hati-hati saat melintas di dekat genangan air.', cat: 'Kecelakaan', min: 4, max: 85, icon: 'alert-triangle', c: [
    ['Berobat ke klinik', { kesehatan: -4, stres: 2 }, -400000, 'Hanya memar ringan dan cepat sembuh.'],
    ['Bangun & lanjut jalan', { kesehatan: -8, kebahagiaan: -4 }, 0, 'Tubuhmu terasa pegal selama beberapa hari.'],
  ]},
  { id: 'acc_02', title: 'Terserempet Motor', desc: 'Seorang pengendara kurang fokus di persimpangan jalan.', cat: 'Kecelakaan', min: 14, max: 80, icon: 'car', c: [
    ['Selesaikan secara kekeluargaan', { kesehatan: -5, reputasi: 4 }, 500000, 'Pengendara meminta maaf dan mengganti biaya obat.'],
    ['Laporkan ke petugas', { kesehatan: -5, stres: 4 }, 0, 'Polisi mencatat kejadian dan memediasi keduanya.'],
  ]},
  { id: 'acc_03', title: 'Layar Ponsel Retak', desc: 'Ponselmu tergelincir dari genggaman dan jatuh ke aspal.', cat: 'Kecelakaan', min: 12, max: 75, icon: 'smartphone', c: [
    ['Ganti layar baru', { kebahagiaan: 2 }, -2200000, 'Ponselmu kembali mulus seperti baru.'],
    ['Pakai dulu apa adanya', { kebahagiaan: -4, stres: 2 }, 0, 'Agak kurang nyaman tapi tetap berfungsi.'],
  ]},
  { id: 'acc_04', title: 'Listrik Korsleting Kecil', desc: 'Colokan lama di dapur sempat mengeluarkan percikan api.', cat: 'Kecelakaan', min: 18, max: 80, icon: 'zap', c: [
    ['Panggil teknisi listrik', { kesehatan: 1, stres: -5 }, -1500000, 'Instalasi listrik rumah kini aman kembali.'],
    ['Matikan saklar sementara', { stres: 4 }, 0, 'Untung tidak sampai memicu kebakaran.'],
  ]},
  { id: 'acc_05', title: 'Ketinggalan Kereta/Pesawat', desc: 'Kemacetan parah membuatmu terlambat tiba di terminal.', cat: 'Kecelakaan', min: 18, max: 75, icon: 'clock', c: [
    ['Beli tiket jadwal berikutnya', { stres: 6 }, -1800000, 'Kamu tetap sampai tujuan meski terlambat.'],
    ['Jadwal ulang besok', { stres: -2 }, -400000, 'Lebih santai dan tidak menguras emosi.'],
  ]},
  { id: 'acc_06', title: 'Banjir Genangi Jalan', desc: 'Hujan deras semalaman merendam jalur utama menuju rumah.', cat: 'Kecelakaan', min: 15, max: 80, icon: 'cloud-rain', c: [
    ['Putar balik cari jalur aman', { kesehatan: 2, stres: 3 }, 0, 'Keputusan bijak menghindarkan risiko mogok.'],
    ['Terjang genangan air', { stres: 8, kesehatan: -4 }, -2000000, 'Kendaraanmu sempat mogok dan butuh servis.'],
  ]},
  { id: 'acc_07', title: 'Luka Bakar Ringan di Dapur', desc: 'Wajan panas menyentuh lenganmu saat memasak cepat.', cat: 'Kecelakaan', min: 14, max: 80, icon: 'flame', c: [
    ['Siram air dingin & salep', { kesehatan: -2 }, -100000, 'Penanganan cepat mencegah luka makin parah.'],
    ['Biar saja sampai kering', { kesehatan: -6, stres: 3 }, 0, 'Terasa perih selama sepekan.'],
  ]},
  { id: 'acc_08', title: 'Ban Bocor di Jalan Sepi', desc: 'Kendaraanmu tiba-tiba oleng karena tertusuk paku.', cat: 'Kecelakaan', min: 18, max: 75, icon: 'wrench', c: [
    ['Tambal di bengkel terdekat', { stres: 2 }, -150000, 'Perjalanan segera bisa dilanjutkan.'],
    ['Ganti ban baru sekaligus', { stres: -3, kebahagiaan: 2 }, -900000, 'Lebih aman untuk perjalanan jauh.'],
  ]},
  { id: 'acc_09', title: 'Tersesat di Kota Asing', desc: 'Baterai ponselmu habis saat berjalan-jalan di kawasan baru.', cat: 'Kecelakaan', min: 16, max: 75, icon: 'map-pin', c: [
    ['Tanya arah warga lokal', { reputasi: 3, kebahagiaan: 4 }, 0, 'Warga ramah membantumu menemukan jalan pulang.'],
    ['Masuk kafe untuk isi daya', { kebahagiaan: 4 }, -80000, 'Sekalian beristirahat sambil menikmati minuman.'],
  ]},
  { id: 'acc_10', title: 'Pipa Air Bocor', desc: 'Dapur sempat tergenang air sebelum keran utama ditutup.', cat: 'Kecelakaan', min: 20, max: 80, icon: 'droplet', c: [
    ['Sewa tukang ledeng profesional', { stres: -4 }, -1600000, 'Masalah tuntas rapi tanpa bocor lagi.'],
    ['Tambal sementara dengan selotip', { stres: 4 }, -50000, 'Bertahan sementara sebelum perbaikan besar.'],
  ]},
  { id: 'acc_11', title: 'Gempa Bumi Ringan', desc: 'Getaran terasa beberapa detik membuat penghuni gedung panik.', cat: 'Kecelakaan', min: 5, max: 90, icon: 'activity', c: [
    ['Berlindung & evakuasi tertib', { kesehatan: 2, kecerdasan: 4 }, 0, 'Semua orang selamat berkat ketenanganmu.'],
    ['Bantu lansia turun tangga', { reputasi: 12, kebahagiaan: 8 }, 0, 'Keberanianmu menuai pujian banyak orang.'],
  ]},
  { id: 'acc_12', title: 'Insiden Koper Tertukar', desc: 'Saat tiba di bandara, koper di tanganmu ternyata milik penumpang lain.', cat: 'Kecelakaan', min: 18, max: 75, icon: 'briefcase', c: [
    ['Segera lapor ke petugas bagasi', { reputasi: 4, stres: 3 }, 0, 'Kopermu ditemukan utuh dalam hitungan jam!'],
    ['Hubungi pemilik dari tag nama', { reputasi: 6, kebahagiaan: 4 }, 0, 'Kalian saling bertukar koper dengan penuh senyum.'],
  ]},

  // === KRIMINALITAS (15) ===
  { id: 'cri_01', title: 'Tawaran Uang Cepat Misterius', desc: 'Seseorang menawarimu bayaran besar hanya untuk mengantar paket tanpa bertanya.', cat: 'Kriminalitas', min: 17, max: 55, icon: 'skull', c: [
    ['Tolak mentah-mentah', { reputasi: 8, kecerdasan: 4 }, 0, 'Kamu terhindar dari jebakan berbahaya.'],
    ['Terima dengan risiko tinggi', { stres: 12, reputasi: -10 }, 25000000, 'Paket terkirim tanpa masalah kali ini.', 55, 'Polisi mencegatmu dan menyita paket tersebut!'],
  ]},
  { id: 'cri_02', title: 'Dompet Jatuh di Tengah Keramaian', desc: 'Tidak ada yang melihat seseorang menjatuhkan uang tunai.', cat: 'Kriminalitas', min: 13, max: 70, icon: 'banknote', c: [
    ['Kejar & kembalikan', { reputasi: 10, kebahagiaan: 8 }, 0, 'Pemiliknya berterima kasih dengan tulus.'],
    ['Masukkan ke saku', { reputasi: -6, kebahagiaan: 4, stres: 5 }, 1800000, 'Kamu pergi cepat sebelum ada yang sadar.'],
  ]},
  { id: 'cri_03', title: 'Ajakkan Balapan Liar', desc: 'Anak muda di kompleks menantangmu balapan malam berhadiah.', cat: 'Kriminalitas', min: 17, max: 35, icon: 'car', c: [
    ['Tolak demi keselamatan', { kecerdasan: 5, reputasi: 4 }, 0, 'Kamu memilih jalan pulang yang aman.'],
    ['Ikut balapan liar', { kebahagiaan: 8, stres: 10, reputasi: -6 }, 8000000, 'Kamu finis terdepan dan kabur sebelum patroli tiba!', 48, 'Polisi membubarkan acara dan menilangmu berat.'],
  ]},
  { id: 'cri_04', title: 'Saksi Aksi Pencurian', desc: 'Kamu melihat seseorang membobol pintu toko di seberang jalan.', cat: 'Kriminalitas', min: 15, max: 75, icon: 'shield-alert', c: [
    ['Laporkan ke polisi', { reputasi: 10, kebahagiaan: 5 }, 0, 'Pelaku segera diamankan oleh patroli.'],
    ['Rekam & serahkan ke pemilik toko', { reputasi: 8 }, 1000000, 'Pemilik toko memberi imbalan atas bantuanmu.'],
    ['Berlalu pura-pura tak lihat', { stres: -2 }, 0, 'Kamu memilih tidak ikut campur.'],
  ]},
  { id: 'cri_05', title: 'Tawaran Jual Data Kantor', desc: 'Pesaing bisnis diam-diam menawarkan uang besar untuk daftar klien.', cat: 'Kriminalitas', min: 22, max: 60, cond: { hasJob: true }, icon: 'lock', c: [
    ['Tolak & lapor atasan', { reputasi: 14, kecerdasan: 5 }, 10000000, 'Manajemen memberimu penghargaan integritas!'],
    ['Jual diam-diam', { reputasi: -20, stres: 16 }, 85000000, 'Uang besar cair, tapi kamu selalu cemas.', 45, 'Jejakmu terlacak audit dan kamu dipecat!'],
  ]},
  { id: 'cri_06', title: 'Pengawasan Polisi di Lingkungan', desc: 'Razia identitas mendadak digelar di jalan raya.', cat: 'Kriminalitas', min: 17, max: 70, icon: 'shield', c: [
    ['Kooperatif & tunjukkan surat', { reputasi: 4, stres: -2 }, 0, 'Semua berjalan lancar dalam lima menit.'],
    ['Mencoba kabur menghindar', { stres: 12, reputasi: -10 }, -2500000, 'Kamu dihentikan dan didenda besar.', 30, 'Beruntung kamu sempat berbelok ke gang sepi.'],
  ]},
  { id: 'cri_07', title: 'Ancaman Pemerasan Online', desc: 'Akun anonim mencoba memerasmu dengan informasi palsu.', cat: 'Kriminalitas', min: 16, max: 65, icon: 'terminal', c: [
    ['Blokir & lapor polisi siber', { kecerdasan: 6, reputasi: 5 }, 0, 'Pelaku akhirnya berhenti mengganggu.'],
    ['Klarifikasi terbuka', { reputasi: 8, stres: 4 }, 0, 'Publik mendukung sikap tegasmu.'],
  ]},
  { id: 'cri_08', title: 'Ajakan Mencoret Dinding Umum', desc: 'Teman nakal mengajak membuat grafiti liar di tembok kota.', cat: 'Kriminalitas', min: 13, max: 22, icon: 'pen-tool', c: [
    ['Tolak & ajak ke ruang seni legal', { kecerdasan: 4, reputasi: 5 }, 0, 'Karya legal jauh lebih membanggakan.'],
    ['Ikut mencoret', { kebahagiaan: 5, reputasi: -6, stres: 6 }, 0, 'Kalian lari terbirit-birit saat satpam datang.'],
  ]},
  { id: 'cri_09', title: 'Suap di Loket Layanan', desc: 'Oknum menawarkan jalur cepat dengan biaya tambahan di luar aturan.', cat: 'Kriminalitas', min: 20, max: 75, icon: 'banknote', c: [
    ['Tolak & ikut antrean resmi', { reputasi: 8, kebahagiaan: 3 }, 0, 'Proses selesai bersih tanpa melanggar aturan.'],
    ['Bayar jalur cepat', { stres: -4, reputasi: -6 }, -750000, 'Urusan cepat selesai meski hati kurang nyaman.'],
  ]},
  { id: 'cri_10', title: 'Penipuan Telepon Hadiah', desc: 'Penipu berpura-pura jadi petugas bank meminta kode OTP.', cat: 'Kriminalitas', min: 16, max: 90, icon: 'phone', c: [
    ['Langsung tutup telepon', { kecerdasan: 5, stres: -2 }, 0, 'Data perbankanmu tetap aman terlindungi.'],
    ['Laporkan nomor penipu', { kecerdasan: 5, reputasi: 4 }, 0, 'Nomor tersebut segera diblokir sistem.'],
  ]},
  { id: 'cri_11', title: 'Tawaran Penyelundupan Barang Antik', desc: 'Jaringan gelap menawarkan komisi besar untuk transaksi rahasia.', cat: 'Kriminalitas', min: 21, max: 60, icon: 'package', c: [
    ['Tolak & jauhi jaringan itu', { reputasi: 8, stres: -4 }, 0, 'Hidup tenang jauh lebih berharga.'],
    ['Ambil peran sebagai perantara', { reputasi: -16, stres: 16 }, 120000000, 'Transaksi mulus dan komisi besar masuk!', 42, 'Penyergapan terjadi dan kamu rugi besar.'],
  ]},
  { id: 'cri_12', title: 'Tawaran Pengacara Cerdik', desc: 'Seorang pengacara handal menawarkan jasanya untuk menghapus risiko hukum.', cat: 'Kriminalitas', min: 18, max: 70, icon: 'scale', c: [
    ['Simpan kontaknya', { kecerdasan: 3, stres: -3 }, -3000000, 'Kini kamu punya konsultasi hukum tepercaya.'],
    ['Tolak karena tidak perlu', { kebahagiaan: 2 }, 0, 'Kamu yakin bisa menjaga diri tetap bersih.'],
  ]},
  { id: 'cri_13', title: 'Uang Palsu di Kembalian', desc: 'Kamu menemukan selembar uang mencurigakan di dompetmu.', cat: 'Kriminalitas', min: 15, max: 80, icon: 'alert-triangle', c: [
    ['Laporkan ke bank', { reputasi: 7, kebahagiaan: 2 }, -100000, 'Tindakan jujur mencegah peredaran uang palsu.'],
    ['Buang agar tak beredar', { reputasi: 3 }, -100000, 'Kamu mengikhlaskan kerugian kecil itu.'],
  ]},
  { id: 'cri_14', title: 'Kehidupan di Balik Jeruji', desc: 'Suasana penjara cukup keras; kamu harus menjaga sikap.', cat: 'Kriminalitas', min: 18, max: 80, cond: { inPrison: true }, icon: 'lock', c: [
    ['Rajin membaca di perpustakaan', { kecerdasan: 8, stres: -6, reputasi: 5 }, 0, 'Kamu memanfaatkan waktu untuk memperbaiki diri.'],
    ['Ikut kerja bengkel lapas', { kebugaran: 6, stres: -4 }, 1500000, 'Kelakuan baikmu dicatat oleh petugas.'],
  ]},
  { id: 'cri_15', title: 'Tawaran Rehabilitasi Sosial', desc: 'Program pembinaan membuka jalan kembali menjadi warga produktif.', cat: 'Kriminalitas', min: 18, max: 75, cond: { inPrison: true }, icon: 'heart-handshake', c: [
    ['Ikuti program dengan sungguh-sungguh', { reputasi: 10, kebahagiaan: 8, stres: -8 }, 0, 'Kamu siap memulai lembaran baru setelah bebas.'],
    ['Tolak & menyendiri', { stres: 5 }, 0, 'Hari-hari terasa lebih lambat berlalu.'],
  ]},

  // === POLITIK (15) ===
  { id: 'pol_01', title: 'Debat Panas di Media', desc: 'Lawan politik melontarkan kritik tajam terhadap programmu.', cat: 'Politik', min: 21, max: 80, cond: { inPolitics: true }, icon: 'megaphone', c: [
    ['Balas dengan data & solusi', { reputasi: 12, kecerdasan: 6 }, 0, 'Publik terkesan dengan ketenangan dan argumenmu!'],
    ['Serang balik secara emosional', { reputasi: -8, stres: 8 }, 0, 'Pendukung fanatik senang, tapi pemilih netral kecewa.'],
  ]},
  { id: 'pol_02', title: 'Kunjungan Pasar Rakyat', desc: 'Warga antusias menyambut kedatanganmu untuk menyerap aspirasi.', cat: 'Politik', min: 21, max: 80, cond: { inPolitics: true }, icon: 'users', c: [
    ['Dengarkan keluhan & catat solusi', { reputasi: 12, kebahagiaan: 8 }, -2500000, 'Tingkat kepuasan warga terhadapmu melonjak!'],
    ['Bagikan bantuan sembako', { reputasi: 10 }, -8000000, 'Nama baikmu makin harum di masyarakat.'],
  ]},
  { id: 'pol_03', title: 'Rancangan Kebijakan Publik', desc: 'Parlemen meminta sikapmu soal subsidi energi hijau.', cat: 'Politik', min: 22, max: 80, cond: { inPolitics: true }, icon: 'landmark', c: [
    ['Dukung penuh energi hijau', { reputasi: 11, kecerdasan: 5 }, 0, 'Generasi muda memuji visi masa depanmu.'],
    ['Usulkan transisi bertahap', { reputasi: 8, kecerdasan: 7 }, 0, 'Pelaku usaha dan warga sama-sama bisa menerima.'],
  ]},
  { id: 'pol_04', title: 'Tawaran Dana Kampanye Besar', desc: 'Donatur kuat bersedia menyokong kampanye dengan syarat proyek.', cat: 'Politik', min: 21, max: 80, cond: { inPolitics: true }, icon: 'coins', c: [
    ['Tolak — jaga independensi', { reputasi: 14, kebahagiaan: 6 }, 0, 'Integritasmu menjadi nilai jual utama di pemilu.'],
    ['Terima secara transparan tanpa syarat', { reputasi: 6 }, 50000000, 'Dana kampanye bertambah dengan batasan tegas.'],
  ]},
  { id: 'pol_05', title: 'Survei Elektabilitas Dirilis', desc: 'Lembaga survei nasional merilis daftar tokoh paling populer.', cat: 'Politik', min: 21, max: 80, cond: { inPolitics: true }, icon: 'bar-chart', c: [
    ['Gencarkan kampanye digital', { reputasi: 9, stres: 4 }, -12000000, 'Namamu naik dua peringkat dalam survei!'],
    ['Fokus bekerja nyata', { reputasi: 8, kecerdasan: 4 }, 0, 'Kinerja nyata membungkam para pengkritik.'],
  ]},
  { id: 'pol_06', title: 'Tawaran Jadi Aktivis Lingkungan', desc: 'Komunitas kota mengajakmu memimpin kampanye bersih sungai.', cat: 'Politik', min: 17, max: 70, icon: 'leaf', c: [
    ['Ikut memimpin aksi', { reputasi: 10, kebahagiaan: 8, kebugaran: 3 }, 0, 'Aksimu diliput media lokal dan diapresiasi warga.'],
    ['Dukung dengan donasi', { reputasi: 6, kebahagiaan: 4 }, -1500000, 'Peralatan kebersihan terkumpul berkat bantuanmu.'],
  ]},
  { id: 'pol_07', title: 'Pemilu Daerah Semakin Dekat', desc: 'Partai mulai memetakan figur potensial untuk kontestasi mendatang.', cat: 'Politik', min: 22, max: 75, icon: 'flag', c: [
    ['Daftar sebagai relawan kampanye', { reputasi: 7, kecerdasan: 4 }, 0, 'Kamu belajar langsung strategi politik lapangan.'],
    ['Jadi pengamat netral', { kecerdasan: 5 }, 0, 'Kamu menjaga jarak aman dari hiruk-pikuk politik.'],
  ]},
  { id: 'pol_08', title: 'Skandal Media Sosial', desc: 'Potongan video lama diramaikan kembali oleh pihak tak bertanggung jawab.', cat: 'Politik', min: 21, max: 80, cond: { inPolitics: true }, icon: 'tv', c: [
    ['Rilis video utuh & klarifikasi', { reputasi: 10, stres: 4 }, 0, 'Publik cepat menyadari konteks sebenarnya!'],
    ['Minta maaf & fokus solusi', { reputasi: 6, stres: 2 }, 0, 'Isu mereda dalam beberapa hari.'],
  ]},
  { id: 'pol_09', title: 'Koalisi Lintas Partai', desc: 'Dua partai besar mengajakmu bergabung dalam koalisi strategis.', cat: 'Politik', min: 25, max: 80, cond: { inPolitics: true }, icon: 'handshake', c: [
    ['Terima dengan kesepakatan program', { reputasi: 11, kecerdasan: 6 }, 0, 'Kekuatan politikmu semakin solid.'],
    ['Tetap pada jalur sendiri', { reputasi: 6 }, 0, 'Pendukung setiamu mengagumi konsistensimu.'],
  ]},
  { id: 'pol_10', title: 'Forum Pemimpin Muda', desc: 'Kamu diundang berdiskusi mengenai arah ekonomi masa depan.', cat: 'Politik', min: 20, max: 55, icon: 'globe', c: [
    ['Sampaikan gagasan inovatif', { reputasi: 10, kecerdasan: 6 }, 0, 'Peserta forum kagum dengan wawasanmu.'],
    ['Dengarkan & catat jejaring', { kecerdasan: 5, reputasi: 4 }, 0, 'Kamu mendapat banyak kenalan baru.'],
  ]},
  { id: 'pol_11', title: 'Rencana Pembangunan Taman Kota', desc: 'Warga meminta ruang terbuka hijau lebih banyak di pusat kota.', cat: 'Politik', min: 24, max: 80, cond: { inPolitics: true }, icon: 'trees', c: [
    ['Sahkan anggaran taman', { reputasi: 14, kebahagiaan: 10 }, -10000000, 'Taman kota baru menjadi ikon kebanggaan warga!'],
    ['Ajak sponsor swasta', { reputasi: 11, kecerdasan: 6 }, 0, 'Taman terbangun tanpa membebani kas daerah.'],
  ]},
  { id: 'pol_12', title: 'Demo Damai Mahasiswa', desc: 'Ratusan mahasiswa menyuarakan aspirasi pendidikan di depan gedung.', cat: 'Politik', min: 24, max: 80, cond: { inPolitics: true }, icon: 'megaphone', c: [
    ['Temui langsung perwakilan mereka', { reputasi: 13, kebahagiaan: 5 }, 0, 'Dialog terbuka berhasil meredakan ketegangan.'],
    ['Terima surat aspirasi saja', { reputasi: 4 }, 0, 'Situasi tetap terkendali dan kondusif.'],
  ]},
  { id: 'pol_13', title: 'Tawaran Wawancara Podcast Politik', desc: 'Podcast populer mengundangmu membahas visi kepemimpinan.', cat: 'Politik', min: 21, max: 75, cond: { inPolitics: true }, icon: 'mic', c: [
    ['Tampil santai & jujur', { reputasi: 12, kebahagiaan: 6 }, 0, 'Klip obrolanmu viral di kalangan pemilih muda!'],
    ['Gunakan bahasa formal', { reputasi: 5 }, 0, 'Respon penonton cukup positif meski agak kaku.'],
  ]},
  { id: 'pol_14', title: 'Bantuan Bencana Daerah', desc: 'Wilayah tetangga terdampak banjir bandang yang cukup parah.', cat: 'Politik', min: 20, max: 80, icon: 'heart-handshake', c: [
    ['Kirim bantuan logistik', { reputasi: 14, kebahagiaan: 10 }, -8000000, 'Bantuanmu sangat meringankan beban para pengungsi.'],
    ['Galang dana bersama komunitas', { reputasi: 10, kebahagiaan: 7 }, -1000000, 'Terkumpul donasi besar dari solidaritas warga.'],
  ]},
  { id: 'pol_15', title: 'Evaluasi Program 100 Hari', desc: 'Media nasional mengulas capaian awal kepemimpinanmu.', cat: 'Politik', min: 25, max: 80, cond: { inPolitics: true }, icon: 'check-circle', c: [
    ['Publikasikan laporan transparan', { reputasi: 12, kecerdasan: 5 }, 0, 'Transparansimu menuai pujian luas dari pengamat.'],
    ['Gelar konferensi pers', { reputasi: 9, stres: 3 }, 0, 'Sorotan media tetap hangat dan positif.'],
  ]},

  // === KETENARAN (15) ===
  { id: 'fam_01', title: 'Video Mendadak Viral', desc: 'Salah satu unggahan singkatmu tembus jutaan tayangan semalam!', cat: 'Ketenaran', min: 14, max: 60, icon: 'video', c: [
    ['Buat seri lanjutan', { kebahagiaan: 12, reputasi: 10 }, 15000000, 'Pengikutmu meroket dan iklan mulai berdatangan!'],
    ['Nikmati saja momennya', { kebahagiaan: 9, reputasi: 6 }, 5000000, 'Banyak orang kini mengenali wajahmu di jalan.'],
  ]},
  { id: 'fam_02', title: 'Tawaran Endorsement Merek', desc: 'Brand besar ingin mempromosikan produk lewat akunmu.', cat: 'Ketenaran', min: 16, max: 65, cond: { minFame: 15 }, icon: 'star', c: [
    ['Terima kontrak eksklusif', { kebahagiaan: 10, reputasi: 8 }, 45000000, 'Pendapatan sponsor melonjak tinggi!'],
    ['Pilih produk yang kamu suka saja', { reputasi: 12, kebahagiaan: 8 }, 20000000, 'Kepercayaan penggemarmu semakin kuat.'],
  ]},
  { id: 'fam_03', title: 'Undangan Karpet Merah', desc: 'Festival hiburan nasional mengundangmu sebagai tamu kehormatan.', cat: 'Ketenaran', min: 18, max: 70, cond: { minFame: 20 }, icon: 'sparkles', c: [
    ['Tampil dengan busana terbaik', { reputasi: 14, penampilan: 5, kebahagiaan: 10 }, -8000000, 'Fotografer memotretmu tanpa henti!'],
    ['Hadir elegan & sederhana', { reputasi: 10, kebahagiaan: 8 }, -1500000, 'Gaya klasikmu dipuji pengamat mode.'],
  ]},
  { id: 'fam_04', title: 'Gosip Panas Tabloid', desc: 'Media gosip menerbitkan rumor kurang akurat tentang kehidupan pribadimu.', cat: 'Ketenaran', min: 18, max: 75, cond: { minFame: 20 }, icon: 'alert-triangle', c: [
    ['Klarifikasi tenang lewat wawancara', { reputasi: 8, stres: 3 }, 0, 'Penggemar menghargai ketenanganmu.'],
    ['Biarkan berlalu sendiri', { stres: -2, reputasi: -3 }, 0, 'Gosip perlahan digantikan berita lain.'],
  ]},
  { id: 'fam_05', title: 'Bertemu Penggemar Setia', desc: 'Seorang anak muda menghampirimu dan berterima kasih atas karyamu.', cat: 'Ketenaran', min: 16, max: 85, cond: { minFame: 10 }, icon: 'heart', c: [
    ['Ajak foto bersama dengan ramah', { kebahagiaan: 14, reputasi: 10 }, 0, 'Momen hangat itu membuat harimu terasa bermakna.'],
    ['Tanda tangani bukunya', { kebahagiaan: 11, reputasi: 7 }, 0, 'Ia pergi dengan senyum lebar penuh semangat.'],
  ]},
  { id: 'fam_06', title: 'Tawaran Main Film', desc: 'Sutradara terkenal menawarkan peran pendukung di film layar lebar.', cat: 'Ketenaran', min: 17, max: 65, icon: 'film', c: [
    ['Ambil peran & berlatih akting', { reputasi: 14, kebahagiaan: 12, stres: 5 }, 65000000, 'Aktingmu mendapat pujian kritikus film!'],
    ['Tolak karena jadwal padat', { stres: -2 }, 0, 'Kamu fokus pada proyek utama saat ini.'],
  ]},
  { id: 'fam_07', title: 'Kolaborasi Kreator Top', desc: 'Figur populer mengajakmu membuat konten bersama.', cat: 'Ketenaran', min: 15, max: 55, icon: 'users', c: [
    ['Terima kolaborasi', { kebahagiaan: 10, reputasi: 11 }, 18000000, 'Jumlah pengikut kalian berdua melonjak drastis!'],
    ['Usulkan konsep berbeda', { kecerdasan: 4, reputasi: 6 }, 12000000, 'Ide segarmu disukai banyak penonton.'],
  ]},
  { id: 'fam_08', title: 'Komentar Negatif Online', desc: 'Gelombang komentar pedas memenuhi kolom unggahan terbarumu.', cat: 'Ketenaran', min: 14, max: 70, icon: 'message-circle', c: [
    ['Istirahat media sosial seminggu', { stres: -14, kebahagiaan: 8 }, 0, 'Pikiran kembali jernih dan tenang.'],
    ['Tanggapi dengan humor elegan', { reputasi: 9, kebahagiaan: 5 }, 0, 'Netizen berbalik memuji kedewasaanmu!'],
  ]},
  { id: 'fam_09', title: 'Tawaran Podcast Nasional', desc: 'Acara bincang populer ingin mengulas perjalanan hidupmu.', cat: 'Ketenaran', min: 19, max: 75, icon: 'mic', c: [
    ['Ceritakan kisah inspiratifmu', { reputasi: 13, kebahagiaan: 9 }, 15000000, 'Jutaan penonton tersentuh oleh ceritamu.'],
    ['Rahasiakan detail pribadi', { reputasi: 6, stres: -3 }, 10000000, 'Privasimu tetap terjaga dengan baik.'],
  ]},
  { id: 'fam_10', title: 'Rilis Merchandise Resmi', desc: 'Penggemar meminta kaus dan aksesori resmi darimu.', cat: 'Ketenaran', min: 17, max: 65, cond: { minFame: 15 }, icon: 'shopping-bag', c: [
    ['Luncurkan edisi terbatas', { kebahagiaan: 11, reputasi: 8 }, 55000000, 'Seluruh stok ludes terjual dalam dua jam!'],
    ['Sumbangkan sebagian keuntungan', { reputasi: 16, kebahagiaan: 14 }, 25000000, 'Citra positifmu semakin tak tertandingi.'],
  ]},
  { id: 'fam_11', title: 'Nominasi Penghargaan Hiburan', desc: 'Namamu masuk daftar nominasi figur terpopuler tahun ini.', cat: 'Ketenaran', min: 18, max: 75, cond: { minFame: 25 }, icon: 'trophy', c: [
    ['Hadiri malam penganugerahan', { reputasi: 16, kebahagiaan: 15 }, 25000000, 'Kamu membawa pulang piala utama!', 62, 'Belum menang tahun ini, tapi namamu makin besar.'],
    ['Sampaikan terima kasih daring', { reputasi: 8, kebahagiaan: 6 }, 0, 'Penggemar tetap bangga atas pencapaianmu.'],
  ]},
  { id: 'fam_12', title: 'Konser Amal Besar', desc: 'Panitia mengajakmu tampil bersama musisi papan atas.', cat: 'Ketenaran', min: 18, max: 75, icon: 'music', c: [
    ['Tampil tanpa bayaran', { reputasi: 16, kebahagiaan: 14 }, 0, 'Donasi miliaran terkumpul malam itu.'],
    ['Bantu promosi acara', { reputasi: 9, kebahagiaan: 7 }, 0, 'Tiket terjual habis berkat dukunganmu.'],
  ]},
  { id: 'fam_13', title: 'Tawaran Menjadi Juri', desc: 'Kompetisi bakat televisi memintamu jadi juri tamu.', cat: 'Ketenaran', min: 22, max: 75, cond: { minFame: 20 }, icon: 'tv', c: [
    ['Beri komentar membangun', { reputasi: 12, kebahagiaan: 9 }, 35000000, 'Penonton menyukai gaya penjurianmu yang adil.'],
    ['Gaya penjurian tegas', { reputasi: 5, stres: 3 }, 35000000, 'Rating acara naik karena komentar tajammu.'],
  ]},
  { id: 'fam_14', title: 'Paparazzi di Depan Rumah', desc: 'Seorang fotografer menunggu di luar pagar untuk mengambil foto.', cat: 'Ketenaran', min: 20, max: 75, cond: { minFame: 35 }, icon: 'camera', c: [
    ['Tersenyum singkat & masuk', { reputasi: 6, stres: 2 }, 0, 'Mereka segera pergi setelah mendapat satu foto.'],
    ['Tingkatkan keamanan rumah', { stres: -8 }, -12000000, 'Privasimu kini terlindungi jauh lebih baik.'],
  ]},
  { id: 'fam_15', title: 'Majalah Gaya Hidup', desc: 'Majalah bergengsi ingin menjadikanmu sampul depan edisi tahunan.', cat: 'Ketenaran', min: 20, max: 75, cond: { minFame: 25 }, icon: 'book', c: [
    ['Setujui pemotretan eksklusif', { reputasi: 15, penampilan: 5, kebahagiaan: 12 }, 30000000, 'Sampul majalahmu langsung jadi bahan perbincangan!'],
    ['Minta sesi wawancara saja', { reputasi: 10, kecerdasan: 3 }, 15000000, 'Artikel mendalam itu menginspirasi banyak pembaca.'],
  ]},

  // === BISNIS (15) ===
  { id: 'biz_01', title: 'Tawaran Akuisisi Bisnis', desc: 'Investor besar tertarik membeli sebagian saham usahamu.', cat: 'Bisnis', min: 21, max: 75, cond: { hasBusiness: true }, icon: 'building-2', c: [
    ['Terima suntikan modal 20%', { reputasi: 12, kebahagiaan: 10 }, 180000000, 'Dana ekspansi membuat usahamu melesat cepat!'],
    ['Tolak — pertahankan kendali penuh', { reputasi: 6, stres: 2 }, 0, 'Kamu tetap memegang 100% kepemilikan.'],
  ]},
  { id: 'biz_02', title: 'Ulasan Pelanggan Viral', desc: 'Produk usahamu diulas positif oleh kreator terkenal.', cat: 'Bisnis', min: 19, max: 75, cond: { hasBusiness: true }, icon: 'sparkles', c: [
    ['Tambah stok & lembur produksi', { kebahagiaan: 12, stres: 6 }, 75000000, 'Pesanan mengalir deras selama berbulan-bulan!'],
    ['Jaga kualitas & layanan', { reputasi: 12, kebahagiaan: 9 }, 45000000, 'Banyak pembeli baru menjadi pelanggan setia.'],
  ]},
  { id: 'biz_03', title: 'Ide Usaha Sampingan Baru', desc: 'Kamu melihat kebutuhan pasar yang belum banyak dilayani.', cat: 'Bisnis', min: 18, max: 65, icon: 'lightbulb', c: [
    ['Uji pasar skala kecil', { kecerdasan: 6, kebahagiaan: 7 }, 14000000, 'Respon awal sangat menjanjikan!', 65, 'Minat pasar belum cukup kuat, kamu belajar cepat.'],
    ['Catat di buku rencana bisnis', { kecerdasan: 4 }, 0, 'Ide ini tersimpan rapi untuk waktu yang tepat.'],
  ]},
  { id: 'biz_04', title: 'Pemasok Naikkan Harga', desc: 'Harga bahan baku tiba-tiba melonjak 18% bulan ini.', cat: 'Bisnis', min: 20, max: 75, cond: { hasBusiness: true }, icon: 'trending-up', c: [
    ['Cari pemasok alternatif lokal', { kecerdasan: 6, stres: 4 }, 12000000, 'Margin keuntungan tetap aman terjaga!'],
    ['Sesuaikan harga jual perlahan', { reputasi: -2, stres: 2 }, 5000000, 'Mayoritas pelanggan tetap memahami penyesuaian itu.'],
  ]},
  { id: 'biz_05', title: 'Pameran Dagang Nasional', desc: 'Stand pameran membuka peluang bertemu ratusan distributor.', cat: 'Bisnis', min: 20, max: 75, cond: { hasBusiness: true }, icon: 'store', c: [
    ['Sewa booth utama', { reputasi: 12, kebahagiaan: 8 }, 38000000, 'Kamu menandatangani tiga kontrak distribusi baru!'],
    ['Hadir sebagai pengunjung', { kecerdasan: 5, reputasi: 4 }, -1000000, 'Kamu memetakan strategi para pesaing.'],
  ]},
  { id: 'biz_06', title: 'Karyawan Kunci Minta Naik Gaji', desc: 'Staf terbaikmu mendapat tawaran dari perusahaan pesaing.', cat: 'Bisnis', min: 21, max: 75, cond: { hasBusiness: true }, icon: 'users', c: [
    ['Naikkan gaji & beri bonus', { reputasi: 10, kebahagiaan: 6 }, -15000000, 'Ia memilih bertahan dan produktivitas tim stabil!'],
    ['Promosikan jadi manajer', { reputasi: 9, stres: -3 }, -8000000, 'Ia sangat antusias memimpin tim lebih besar.'],
  ]},
  { id: 'biz_07', title: 'Peluang Waralaba', desc: 'Pengusaha dari kota lain ingin membuka cabang merekmu.', cat: 'Bisnis', min: 22, max: 75, cond: { hasBusiness: true }, icon: 'globe', c: [
    ['Setujui kontrak waralaba', { reputasi: 12, kebahagiaan: 12 }, 95000000, 'Biaya lisensi langsung meningkatkan laba tahunan!'],
    ['Kelola cabang sendiri nanti', { kecerdasan: 4 }, 0, 'Kamu ingin standar kualitas tetap 100% terjaga.'],
  ]},
  { id: 'biz_08', title: 'Penghargaan UMKM Terbaik', desc: 'Usahamu terpilih sebagai bisnis lokal paling inovatif.', cat: 'Bisnis', min: 21, max: 80, cond: { hasBusiness: true }, icon: 'trophy', c: [
    ['Hadiri upacara penghargaan', { reputasi: 14, kebahagiaan: 12 }, 25000000, 'Hadiah pembinaan & liputan media mengangkat penjualan!'],
    ['Bagikan bonus untuk karyawan', { reputasi: 16, kebahagiaan: 14 }, 10000000, 'Loyalitas tim meningkat luar biasa.'],
  ]},
  { id: 'biz_09', title: 'Digitalisasi Sistem Kasir', desc: 'Pembaruan software dapat mempercepat laporan penjualan harian.', cat: 'Bisnis', min: 20, max: 75, cond: { hasBusiness: true }, icon: 'code', c: [
    ['Terapkan sistem baru', { kecerdasan: 6, stres: -6 }, -8000000, 'Operasional bisnis kini jauh lebih rapi dan hemat waktu.'],
    ['Gunakan pencatatan manual dulu', { stres: 3 }, 0, 'Biaya hemat, meski rekap bulanan agak lama.'],
  ]},
  { id: 'biz_10', title: 'Tawaran Kolaborasi Brand', desc: 'Kedai lokal mengajak membuat produk edisi terbatas bersama.', cat: 'Bisnis', min: 19, max: 75, icon: 'handshake', c: [
    ['Luncurkan kolaborasi', { reputasi: 9, kebahagiaan: 8 }, 18000000, 'Pelanggan kedua merek antusias memborongnya!'],
    ['Fokus lini produk sendiri', { stres: -2 }, 0, 'Strategi bisnismu tetap terfokus.'],
  ]},
  { id: 'biz_11', title: 'Komplain Pelanggan Berat', desc: 'Seorang pembeli mengeluh pesanan terlambat tiba.', cat: 'Bisnis', min: 20, max: 75, cond: { hasBusiness: true }, icon: 'alert-circle', c: [
    ['Ganti rugi penuh & minta maaf', { reputasi: 10, kebahagiaan: 4 }, -2000000, 'Pelanggan terkesan dan mengubah ulasannya jadi bintang 5!'],
    ['Beri voucher diskon berikutnya', { reputasi: 5 }, -500000, 'Masalah terselesaikan cukup baik.'],
  ]},
  { id: 'biz_12', title: 'Rapat Strategi Tahunan', desc: 'Saatnya menentukan fokus pertumbuhan perusahaan tahun depan.', cat: 'Bisnis', min: 21, max: 75, cond: { hasBusiness: true }, icon: 'bar-chart', c: [
    ['Ekspansi pemasaran digital', { reputasi: 9, kecerdasan: 5 }, 30000000, 'Pendapatan tahunan menunjukkan tren menanjak!'],
    ['Perkuat efisiensi biaya', { kecerdasan: 7, stres: -4 }, 22000000, 'Laba bersih meningkat tanpa risiko besar.'],
  ]},
  { id: 'biz_13', title: 'Kunjungan Investor Asing', desc: 'Delegasi bisnis dari Singapura datang meninjau potensimu.', cat: 'Bisnis', min: 23, max: 75, cond: { hasBusiness: true }, icon: 'plane', c: [
    ['Presentasikan visi 5 tahun', { reputasi: 14, kecerdasan: 7 }, 110000000, 'Mereka terkesan dan menandatangani kemitraan awal!'],
    ['Tunjukkan laporan keuangan konservatif', { reputasi: 8, kecerdasan: 5 }, 40000000, 'Kepercayaan dibangun perlahan tapi pasti.'],
  ]},
  { id: 'biz_14', title: 'Inkubator Bisnis Kota', desc: 'Program akselerator membuka pendaftaran bagi pendiri lokal.', cat: 'Bisnis', min: 18, max: 45, icon: 'rocket', c: [
    ['Ikut seleksi & presentasi', { kecerdasan: 8, reputasi: 8 }, 25000000, 'Usahamu mendapat hibah pengembangan!', 62, 'Belum lolos, tapi umpan balik juri sangat berharga.'],
    ['Bangun jaringan lewat seminarnya', { reputasi: 5, kecerdasan: 4 }, 0, 'Banyak kenalan sesama pengusaha baru.'],
  ]},
  { id: 'biz_15', title: 'Pelatihan Layanan Prima', desc: 'Meningkatkan keramahan tim dapat mendorong pembelian ulang.', cat: 'Bisnis', min: 20, max: 75, cond: { hasBusiness: true }, icon: 'smile', c: [
    ['Adakan workshop tim', { reputasi: 9, kebahagiaan: 6 }, -4000000, 'Kepuasan pelanggan meningkat signifikan.'],
    ['Berbagi tips dalam rapat pagi', { reputasi: 5, kecerdasan: 3 }, 0, 'Tim makin kompak melayani pembeli.'],
  ]},

  // === WARISAN (10) ===
  { id: 'war_01', title: 'Wasiat Kerabat Jauh', desc: 'Seorang paman jauh meninggalkan sebidang kenangan dan tabungan kecil.', cat: 'Warisan', min: 18, max: 80, icon: 'scroll', c: [
    ['Terima dengan rasa syukur', { kebahagiaan: 10 }, 25000000, 'Kamu menyimpan sebagian untuk mengenang jasa beliau.'],
    ['Donasikan sepersepuluh', { kebahagiaan: 13, reputasi: 8 }, 22500000, 'Kebaikan beliau terus hidup lewat amal.'],
  ]},
  { id: 'war_02', title: 'Pusaka Jam Tangan Kakek', desc: 'Keluarga menyerahkan jam tangan klasik peninggalan kakek.', cat: 'Warisan', min: 15, max: 80, icon: 'watch', c: [
    ['Rawat & simpan selamanya', { kebahagiaan: 10, reputasi: 6 }, 0, 'Nilai sentimentalnya tak ternilai dengan uang.'],
    ['Jual ke kolektor', { kebahagiaan: -2, reputasi: -4 }, 18000000, 'Dana tunai bertambah, meski terasa agak kehilangan.'],
  ]},
  { id: 'war_03', title: 'Tanah Warisan Keluarga', desc: 'Sertifikat tanah di kampung halaman resmi dialihkan atas namamu.', cat: 'Warisan', min: 22, max: 85, icon: 'map', c: [
    ['Pertahankan untuk anak cucu', { kebahagiaan: 12, reputasi: 8 }, 0, 'Aset jangka panjang keluarga tetap utuh.'],
    ['Sewakan sebagai kebun/lahan', { kecerdasan: 5, kebahagiaan: 8 }, 45000000, 'Lahan kini menghasilkan pendapatan pasif!'],
  ]},
  { id: 'war_04', title: 'Perhiasan Antik Nenek', desc: 'Kotak beludru tua berisi liontin bersejarah diberikan padamu.', cat: 'Warisan', min: 18, max: 85, icon: 'gem', c: [
    ['Simpan sebagai warisan dinasti', { kebahagiaan: 11, reputasi: 7 }, 0, 'Pusaka keluarga diteruskan ke generasi berikutnya.'],
    ['Taksir nilainya di galeri', { kecerdasan: 4 }, 0, 'Ternyata nilainya jauh lebih tinggi dari dugaan!'],
  ]},
  { id: 'war_05', title: 'Koleksi Buku Tua', desc: 'Ratusan buku langka peninggalan keluarga menanti dirawat.', cat: 'Warisan', min: 16, max: 85, icon: 'book-open', c: [
    ['Bangun sudut baca pribadi', { kecerdasan: 8, kebahagiaan: 9 }, -1000000, 'Rumahmu kini terasa seperti perpustakaan hangat.'],
    ['Sumbangkan ke perpustakaan kota', { reputasi: 12, kebahagiaan: 10 }, 0, 'Ribuan pembaca kini menikmati koleksi berharga itu.'],
  ]},
  { id: 'war_06', title: 'Dana Amanah Pendidikan', desc: 'Kakek-nenek menyiapkan dana khusus untuk pendidikan generasi muda.', cat: 'Warisan', min: 18, max: 35, icon: 'graduation-cap', c: [
    ['Gunakan untuk pengembangan diri', { kecerdasan: 8, kebahagiaan: 10 }, 35000000, 'Masa depanmu semakin cerah berkat dukungan keluarga.'],
    ['Simpan dalam tabungan berbunga', { kecerdasan: 6, stres: -4 }, 35000000, 'Dana amanah terus bertumbuh nilainya.'],
  ]},
  { id: 'war_07', title: 'Sengketa Kecil Lahan', desc: 'Kerabat jauh mempertanyakan batas tanah warisan.', cat: 'Warisan', min: 25, max: 80, icon: 'scale', c: [
    ['Selesaikan melalui musyawarah', { reputasi: 9, kebahagiaan: 5, stres: -2 }, -2000000, 'Semua pihak puas dan silaturahmi tetap terjaga.'],
    ['Ukur ulang resmi oleh badan pertanahan', { kecerdasan: 6, reputasi: 5 }, -5000000, 'Batas resmi mengakhiri perdebatan selamanya.'],
  ]},
  { id: 'war_08', title: 'Tabungan Rekening Lama', desc: 'Buku tabungan lama yang terlupakan ditemukan di laci lemari.', cat: 'Warisan', min: 20, max: 85, icon: 'banknote', c: [
    ['Cairkan & gabungkan ke tabungan', { kebahagiaan: 11 }, 14000000, 'Kejutan finansial yang sangat menyenangkan!'],
    ['Jadikan dana liburan keluarga', { kebahagiaan: 15, stres: -8 }, 14000000, 'Momen hangat mengenang keluarga.'],
  ]},
  { id: 'war_09', title: 'Resep Rahasia Keluarga', desc: 'Catatan tulisan tangan berisi resep kuliner turun-temurun.', cat: 'Warisan', min: 14, max: 85, icon: 'utensils', c: [
    ['Masak untuk acara kumpul keluarga', { kebahagiaan: 13, reputasi: 7 }, -300000, 'Aromanya membangkitkan kenangan masa kecil semua orang.'],
    ['Rintis usaha kuliner kecil', { kecerdasan: 5, kebahagiaan: 9 }, 16000000, 'Resep keluarga sangat digemari tetangga!'],
  ]},
  { id: 'war_10', title: 'Menyusun Surat Wasiat Pribadi', desc: 'Sebagai kepala keluarga, saatnya merencanakan masa depan ahli waris.', cat: 'Warisan', min: 45, max: 95, icon: 'file-text', c: [
    ['Catat resmi di notaris', { stres: -8, kecerdasan: 5, reputasi: 6 }, -3500000, 'Semua aset terdata rapi untuk generasi berikutnya.'],
    ['Diskusikan terbuka dengan anak', { kebahagiaan: 10, reputasi: 5 }, 0, 'Keluarga memahami dan menghormati rencanamu.'],
  ]},

  // === SEHARI-HARI (20) ===
  { id: 'day_01', title: 'Cuaca Cerah Akhir Pekan', desc: 'Langit biru bersih tanpa awan sangat menggoda untuk keluar rumah.', cat: 'Sehari-hari', min: 5, max: 90, icon: 'sun', c: [
    ['Jalan santai di taman kota', { kebahagiaan: 9, kesehatan: 3, stres: -7 }, 0, 'Udara pagi membuat suasana hatimu cerah!'],
    ['Bersih-bersih kamar', { kebahagiaan: 5, stres: -5 }, 0, 'Ruangan rapi bikin pikiran terasa lebih lega.'],
  ]},
  { id: 'day_02', title: 'Makanan Kaki Lima Baru', desc: 'Kedai jajanan baru di ujung jalan selalu dipadati antrean.', cat: 'Sehari-hari', min: 8, max: 80, icon: 'utensils', c: [
    ['Ikut antre mencicipi', { kebahagiaan: 8, stres: -4 }, -50000, 'Rasanya memang luar biasa lezat!'],
    ['Bungkus buat keluarga di rumah', { kebahagiaan: 10, reputasi: 4 }, -120000, 'Semua orang di rumah ikut senang.'],
  ]},
  { id: 'day_03', title: 'Membantu Tetangga Lansia', desc: 'Tetanggamu kesulitan membawa belanjaan menaiki tangga.', cat: 'Sehari-hari', min: 10, max: 75, icon: 'heart-handshake', c: [
    ['Bantu bawakan sampai pintu', { reputasi: 9, kebahagiaan: 8 }, 0, 'Beliau tersenyum hangat dan mendoakan kebaikanmu.'],
    ['Buka pintu & beri salam', { reputasi: 4, kebahagiaan: 3 }, 0, 'Sapaan ramah selalu mencerahkan hari.'],
  ]},
  { id: 'day_04', title: 'Hujan Deras Sore Hari', desc: 'Rintik hujan deras memaksa kamu berteduh cukup lama.', cat: 'Sehari-hari', min: 6, max: 85, icon: 'cloud-rain', c: [
    ['Nikmati teh hangat & buku', { kebahagiaan: 8, kecerdasan: 3, stres: -8 }, -30000, 'Suasana sore terasa begitu tenang dan syahdu.'],
    ['Dengarkan musik favorit', { kebahagiaan: 7, stres: -6 }, 0, 'Waktu berlalu cepat penuh nostalgia.'],
  ]},
  { id: 'day_05', title: 'Pameran Seni Kota', desc: 'Galeri lokal membuka pameran fotografi gratis akhir pekan ini.', cat: 'Sehari-hari', min: 12, max: 85, icon: 'image', c: [
    ['Keliling menikmati karya', { kebahagiaan: 8, kecerdasan: 4, stres: -5 }, 0, 'Kamu pulang dengan banyak inspirasi visual.'],
    ['Ajak teman berdiskusi', { kebahagiaan: 10, reputasi: 3 }, -50000, 'Sore yang penuh ide segar.'],
  ]},
  { id: 'day_06', title: 'Menemukan Kedai Kopi Nyaman', desc: 'Sebuah sudut kafe tenang cocok sekali untuk bekerja atau membaca.', cat: 'Sehari-hari', min: 16, max: 80, icon: 'coffee', c: [
    ['Pesan kopi & baca artikel', { kebahagiaan: 7, kecerdasan: 3, stres: -5 }, -60000, 'Kamu menemukan tempat favorit barumu!'],
    ['Ajak ngobrol pemilik kafe', { reputasi: 4, kebahagiaan: 6 }, -60000, 'Ternyata ia punya banyak kisah inspiratif.'],
  ]},
  { id: 'day_07', title: 'Hobi Berkebun di Balkon', desc: 'Kamu mencoba menanam cabai dan tanaman hias sendiri.', cat: 'Sehari-hari', min: 14, max: 90, icon: 'leaf', c: [
    ['Rawat rutin tiap pagi', { kebahagiaan: 9, kesehatan: 2, stres: -9 }, -200000, 'Tunas hijau yang tumbuh memberi kepuasan tersendiri.'],
    ['Beli tanaman hias siap pajang', { kebahagiaan: 6, stres: -4 }, -150000, 'Rumah terlihat jauh lebih asri.'],
  ]},
  { id: 'day_08', title: 'Festival Budaya Tahunan', desc: 'Karnaval musik dan kuliner tradisional meramaikan alun-alun.', cat: 'Sehari-hari', min: 6, max: 85, icon: 'party-popper', c: [
    ['Tonton parade dari barisan depan', { kebahagiaan: 12, stres: -8 }, -100000, 'Kemeriahan festival menyegarkan semangatmu.'],
    ['Belanja kerajinan lokal', { kebahagiaan: 9, reputasi: 4 }, -350000, 'Kamu mendukung seniman daerah sekaligus dapat suvenir.'],
  ]},
  { id: 'day_09', title: 'Pelajaran Memasak Menu Baru', desc: 'Kamu mencoba resep pasta atau rendang rumahan untuk pertama kali.', cat: 'Sehari-hari', min: 14, max: 85, icon: 'utensils', c: [
    ['Ikuti resep dengan teliti', { kebahagiaan: 10, kecerdasan: 3 }, -180000, 'Hasilnya lezat di luar dugaan!'],
    ['Bereksperimen bumbu sendiri', { kebahagiaan: 6 }, -150000, 'Rasanya cukup unik, tapi menyenangkan dicoba.'],
  ]},
  { id: 'day_10', title: 'Menulis Jurnal Pribadi', desc: 'Kamu meluangkan malam tenang untuk merefleksikan perjalanan tahun ini.', cat: 'Sehari-hari', min: 12, max: 95, icon: 'book', c: [
    ['Tulis 5 hal yang disyukuri', { kebahagiaan: 11, stres: -10 }, 0, 'Hati terasa lebih lapang dan penuh harapan.'],
    ['Susun target tahun depan', { kecerdasan: 6, kebahagiaan: 6 }, 0, 'Langkahmu ke depan terasa semakin jelas.'],
  ]},
  { id: 'day_11', title: 'Malam Langit Berbintang', desc: 'Listrik sempat padam, memperlihatkan gugusan bintang yang memukau.', cat: 'Sehari-hari', min: 5, max: 95, icon: 'star', c: [
    ['Duduk di teras menikmati langit', { kebahagiaan: 11, stres: -10 }, 0, 'Momen sederhana yang sulit dilupakan.'],
    ['Cerita seru bersama keluarga', { kebahagiaan: 13, stres: -8 }, 0, 'Cahaya lilin membuat malam terasa begitu hangat.'],
  ]},
  { id: 'day_12', title: 'Kunjungan ke Pasar Buku Bekas', desc: 'Kamu menemukan novel klasik edisi lama dengan harga murah.', cat: 'Sehari-hari', min: 12, max: 85, icon: 'book-open', c: [
    ['Beli dan langsung baca', { kecerdasan: 6, kebahagiaan: 8 }, -60000, 'Ceritanya begitu memikat sepanjang akhir pekan!'],
    ['Hadiahkan kepada sahabat', { kebahagiaan: 8, reputasi: 5 }, -60000, 'Sahabatmu sangat menyukai kejutan itu.'],
  ]},
  { id: 'day_13', title: 'Berjalan Tanpa Tujuan di Kota', desc: 'Kamu menemukan lorong seni dan toko unik yang tak pernah terlihat sebelumnya.', cat: 'Sehari-hari', min: 15, max: 75, icon: 'compass', c: [
    ['Jelajahi & ambil foto', { kebahagiaan: 9, kebugaran: 3, stres: -7 }, 0, 'Petualangan kecil menyegarkan kreativitasmu.'],
    ['Mampir minum es segar', { kebahagiaan: 7, stres: -5 }, -40000, 'Rasa lelah hilang seketika.'],
  ]},
  { id: 'day_14', title: 'Bersih-Bersih Lemari Baju', desc: 'Banyak pakaian masih sangat layak tetapi jarang terpakai.', cat: 'Sehari-hari', min: 14, max: 85, icon: 'heart', c: [
    ['Donasikan ke panti sosial', { kebahagiaan: 11, reputasi: 7 }, 0, 'Lemari lebih lega dan hati terasa hangat.'],
    ['Jual online', { kebahagiaan: 6 }, 900000, 'Lumayan menambah uang saku akhir bulan.'],
  ]},
  { id: 'day_15', title: 'Nonton Matahari Terbenam', desc: 'Langit sore berwarna jingga keemasan begitu indah dari atap.', cat: 'Sehari-hari', min: 6, max: 95, icon: 'sun', c: [
    ['Nikmati dalam diam', { kebahagiaan: 9, stres: -9 }, 0, 'Rasa damai memenuhi pikiranmu.'],
    ['Abadikan dengan kamera', { kebahagiaan: 8, penampilan: 1 }, 0, 'Foto senjamu mendapat banyak pujian teman.'],
  ]},
  { id: 'day_16', title: 'Main Papan Catur di Taman', desc: 'Seorang kakek ramah menantangmu bermain catur santai.', cat: 'Sehari-hari', min: 12, max: 90, icon: 'brain', c: [
    ['Terima tantangan dengan antusias', { kecerdasan: 7, kebahagiaan: 8 }, 0, 'Permainan berlangsung sengit dan penuh tawa!'],
    ['Belajar trik pembukaan baru', { kecerdasan: 8, kebahagiaan: 6 }, 0, 'Kamu pulang dengan wawasan strategi baru.'],
  ]},
  { id: 'day_17', title: 'Pesan Teh Manis Gratis', desc: 'Kafe favoritmu membagikan minuman gratis untuk merayakan hari jadi.', cat: 'Sehari-hari', min: 12, max: 85, icon: 'coffee', c: [
    ['Nikmati & beri ulasan bintang 5', { kebahagiaan: 7, reputasi: 3 }, 0, 'Pemilik kafe tersenyum berterima kasih.'],
    ['Bawa pulang satu untuk teman', { kebahagiaan: 8, reputasi: 4 }, 0, 'Kejutan kecil membuat temanmu senang.'],
  ]},
  { id: 'day_18', title: 'Perawatan Sepatu & Tas', desc: 'Merawat barang favorit membuatnya tampak seperti baru kembali.', cat: 'Sehari-hari', min: 16, max: 85, icon: 'sparkles', c: [
    ['Rawat dengan telaten', { penampilan: 5, kebahagiaan: 6 }, -120000, 'Penampilanmu kini terlihat jauh lebih rapi.'],
    ['Bawa ke jasa laundry khusus', { penampilan: 6, stres: -3 }, -250000, 'Bersih sempurna tanpa repot!'],
  ]},
  { id: 'day_19', title: 'Mengajar Anak Kecil Menggambar', desc: 'Keponakan atau anak tetangga meminta bantuan membuat sketsa.', cat: 'Sehari-hari', min: 14, max: 90, icon: 'pen-tool', c: [
    ['Menggambar bersama penuh tawa', { kebahagiaan: 12, reputasi: 5, stres: -7 }, 0, 'Karya warna-warni kalian ditempel di dinding.'],
    ['Berikan pensil warna baru', { kebahagiaan: 9, reputasi: 4 }, -80000, 'Wajah ceria anak itu tak ternilai harganya.'],
  ]},
  { id: 'day_20', title: 'Menikmati Pagi Tanpa Alarm', desc: 'Akhir pekan ini kamu bebas bangun saat tubuh benar-benar segar.', cat: 'Sehari-hari', min: 10, max: 95, icon: 'moon', c: [
    ['Tidur nyenyak & sarapan santai', { energi: 22, stres: -12, kebahagiaan: 10 }, 0, 'Awal hari paling nyaman sepanjang bulan!'],
    ['Bangun pagi & olahraga ringan', { energi: 14, kebugaran: 6, kesehatan: 5 }, 0, 'Tubuh dan pikiran sama-sama terasa prima.'],
  ]},
];

export const LIFE_EVENTS: LifeEvent[] = expand(RAW_EVENTS);
