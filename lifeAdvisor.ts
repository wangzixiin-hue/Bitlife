import { GameState } from '../types/game';
import { computeNetWorth } from './utils';

export interface LifeAdviceTip {
  priority: 'kritis' | 'peringatan' | 'saran';
  title: string;
  message: string;
}

/**
 * Diadaptasi dari pola ai-advice.ts (markhryt/bitlife-clone).
 * Memberikan analisis & saran hidup kontekstual secara lokal tanpa API eksternal.
 */
export function getLifeAdvice(state: GameState): LifeAdviceTip {
  const c = state.character;
  const nw = computeNetWorth(c);

  if (c.diseases.length > 0 || c.stats.kesehatan < 35) {
    return {
      priority: 'kritis',
      title: 'Prioritaskan Kesehatan',
      message: `Kesehatanmu berada di ${c.stats.kesehatan}%${c.diseases.length > 0 ? ` (${c.diseases.join(', ')})` : ''}. Kunjungi dokter atau rumah sakit di menu Aktivitas.`,
    };
  }
  if (c.stats.stres >= 78) {
    return {
      priority: 'peringatan',
      title: 'Stres Terlalu Tinggi',
      message: 'Coba meditasi, berlibur, atau beristirahat total agar tidak menurunkan kesehatan dan kebahagiaan.',
    };
  }
  if (c.bankBalance < -5_000_000 || (nw < 0 && c.age >= 20)) {
    return {
      priority: 'peringatan',
      title: 'Keuangan Defisit',
      message: 'Kurangi pengeluaran, jual aset tak terpakai, atau ambil kerja sampingan untuk melunasi utang.',
    };
  }
  if (c.education && c.education.grade < 55) {
    return {
      priority: 'peringatan',
      title: 'Nilai Akademik Menurun',
      message: `Nilai di ${c.education.schoolName} saat ini ${c.education.grade}/100. Gunakan tombol Belajar Lebih Giat di tab Karier.`,
    };
  }
  if (c.age >= 20 && !c.career && !c.education && !c.retired && !c.inPrison) {
    return {
      priority: 'saran',
      title: 'Bangun Karier atau Kuliah',
      message: 'Kamu sedang tidak bekerja maupun kuliah. Lamar pekerjaan atau daftar universitas di tab Karier.',
    };
  }
  if (c.age >= 25 && c.bankBalance >= 100_000_000 && c.businesses.length === 0 && c.stocks.length === 0) {
    return {
      priority: 'saran',
      title: 'Saatnya Mengembangkan Aset',
      message: 'Saldomu cukup kuat untuk mulai membeli saham atau membuka bisnis pertama di tab Aset.',
    };
  }
  if (c.stats.kebahagiaan < 40) {
    return {
      priority: 'saran',
      title: 'Jaga Kebahagiaan',
      message: 'Luangkan waktu bersama keluarga, sahabat, atau lakukan hobi favorit di menu Aktivitas.',
    };
  }

  return {
    priority: 'saran',
    title: 'Ritme Hidup Stabil',
    message: 'Kondisimu cukup seimbang. Tekan + Usia untuk melanjutkan perjalanan atau eksplorasi peluang baru.',
  };
}
