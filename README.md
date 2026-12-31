# Ultimate Life Simulator

Game simulasi kehidupan modern berbasis teks & pilihan (*mobile-first*), berbahasa Indonesia, dengan arsitektur modular **React + TypeScript + Vite + Framer Motion + IndexedDB + PWA + Capacitor (Android)**.

## Fitur Utama

- **Sistem Kelahiran & 9 Latar Belakang Keluarga**: Buat karakter manual atau acak (Miskin, Sederhana, Menengah, Kaya, Miliarder, Terkenal, Pejabat, Pengusaha, Kriminal).
- **Perkembangan Usia (0 tahun sampai wafat)**: 8 statistik lengkap (Kesehatan, Kebahagiaan, Kecerdasan, Penampilan, Energi, Stres, Kebugaran, Reputasi) dan penuaan realistis.
- **Sistem Pendidikan**: TK, SD, SMP, SMA, SMK, Universitas dengan **32 jurusan**, beasiswa, kuliah luar negeri, nilai, tinggal kelas, dan putus sekolah.
- **Sistem Karier**: **58 jenis pekerjaan** di 13 kategori (Medis, Hukum, Pendidikan, Teknologi, Bisnis, Pemerintahan, Militer, Kepolisian, Hiburan, Olahraga, Transportasi, Umum, Kriminal) dengan wawancara, negosiasi gaji, promosi, resign, dan pensiun.
- **Ekonomi & Keuangan**: Uang tunai, rekening bank berbunga, pajak, inflasi dunia dinamis, pinjaman/cicilan, saham/kripto, bisnis, dan **54 barang/aset** (Rumah, Apartemen, Mobil, Motor, Kapal, Pesawat, Barang Mewah).
- **NPC Otonom & Hubungan Sosial**: **100+ variasi interaksi sosial** berbasis kepribadian, ikatan (*bond*), dan kepercayaan (*trust*). NPC tumbuh, bekerja, pindah kota, punya anak (cucu), dan wafat secara mandiri setiap tahun.
- **Event Engine**: **215 kejadian kehidupan** lintas 14 kategori dengan pemicu usia, kondisi karakter, peluang sukses/gagal, dan sistem *anti-repeat cooldown*.
- **Aktivitas, Kriminalitas, Politik & Ketenaran**: **54 aktivitas**, sistem polisi/pengadilan/penjara, karier politik hingga Presiden, pengikut media sosial, dan sponsor.
- **Dynasty Mode & Kematian**: Obituary lengkap, pajak warisan, dan opsi melanjutkan sebagai anak/ahli waris lintas generasi.
- **Save System (IndexedDB)**: Autosave otomatis, manual save, dan 3 save slots dengan fallback `localStorage`.
- **Prestasi**: **55 achievement** dengan evaluasi otomatis.

## Struktur Proyek

```text
src/
├── components/        # UI mobile-first (Header, BottomNav, Modal, 5 Views)
├── data/              # Data murni (world, education, careers, items, activities, events, achievements, socialInteractions)
├── engine/            # Game Engine murni terpisah dari UI (character, npc, education, career, economy, relationship, crime, fame/politics, event, save)
├── styles/app.css     # Sistem desain dark mode modern
├── types/game.ts      # Tipe TypeScript lengkap
├── App.tsx
└── main.tsx
tests/
└── gameEngine.test.ts # Unit test Vitest
```

## Cara Menjalankan (Web & PWA)

```bash
npm install
npm run dev
```

Build produksi & jalankan pengujian:

```bash
npm test
npm run build
```

## Cara Membangun Versi Android (Capacitor)

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Setelah Android Studio terbuka, jalankan ke emulator/perangkat atau pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Lisensi & Catatan Integrasi

Seluruh kode dalam repository ini ditulis ulang secara original berlisensi **MIT**. Lihat `INTEGRATION_NOTES.md` untuk laporan jujur pemeriksaan 4 repository GitHub referensi.
