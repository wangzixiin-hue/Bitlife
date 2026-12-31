import { GameState } from '../types/game';
import { computeNetWorth } from './utils';

export interface RibbonDef {
  id: string;
  name: string;
  hint: string;
}

/**
 * Diadaptasi dari ribbons.ts (t3lemetry/lifepath) dan disesuaikan ke Bahasa Indonesia.
 * Gelar kehormatan kehidupan (Life Ribbons) yang tercatat di Obituary dan Makam Dinasti.
 */
export const LIFE_RIBBONS: RibbonDef[] = [
  { id: 'sarjana', name: 'Sarjana Cendekia', hint: 'Lulus universitas' },
  { id: 'beasiswa', name: 'Bintang Beasiswa', hint: 'Meraih beasiswa kuliah' },
  { id: 'global', name: 'Penjelajah Dunia', hint: 'Menempuh kuliah di luar negeri' },
  { id: 'pekerja', name: 'Pekerja Andal', hint: 'Berhasil bekerja penuh waktu' },
  { id: 'eksekutif', name: 'Bintang Korporat', hint: 'Mendapat minimal 2 promosi' },
  { id: 'pengusaha', name: 'Pendiri Usaha', hint: 'Mendirikan bisnis sendiri' },
  { id: 'miliarder', name: 'Taipan Miliarder', hint: 'Kekayaan bersih ≥ Rp1 miliar' },
  { id: 'triliuner', name: 'Legenda Kekayaan', hint: 'Kekayaan bersih ≥ Rp1 triliun' },
  { id: 'menikah', name: 'Setia Sampai Akhir', hint: 'Menikah dalam hidup' },
  { id: 'orang_tua', name: 'Penerus Generasi', hint: 'Memiliki atau mengadopsi anak' },
  { id: 'juragan', name: 'Juragan Properti', hint: 'Memiliki minimal 2 properti' },
  { id: 'terkenal', name: 'Figur Publik', hint: 'Mencapai popularitas ≥ 50%' },
  { id: 'presiden', name: 'Pemimpin Bangsa', hint: 'Menjadi Presiden' },
  { id: 'dermawan', name: 'Hati Emas', hint: 'Berdonasi untuk sesama' },
  { id: 'teladan', name: 'Warga Teladan', hint: 'Usia ≥ 50 tanpa catatan kriminal' },
  { id: 'kriminal', name: 'Buronan Dunia Bawah', hint: 'Memiliki ≥ 3 catatan kriminal' },
  { id: 'seabad', name: 'Satu Abad', hint: 'Hidup mencapai usia 100 tahun' },
  { id: 'dinasti', name: 'Pembangun Dinasti', hint: 'Mencapai generasi ke-2 atau lebih' },
];

export function computeEarnedRibbons(state: GameState): RibbonDef[] {
  const c = state.character;
  const nw = computeNetWorth(c);
  const children = c.counters.childrenHad + c.counters.childrenAdopted;

  const check: Record<string, boolean> = {
    sarjana: c.highestEducation === 'Lulus S1',
    beasiswa: c.counters.scholarshipsWon >= 1,
    global: c.counters.studiedAbroad,
    pekerja: c.counters.jobsHeld >= 1,
    eksekutif: c.counters.promotions >= 2,
    pengusaha: c.counters.businessesFounded >= 1,
    miliarder: nw >= 1_000_000_000,
    triliuner: nw >= 1_000_000_000_000,
    menikah: c.counters.marriages >= 1,
    orang_tua: children >= 1,
    juragan: c.counters.propertiesOwnedMax >= 2,
    terkenal: c.fame.popularity >= 50,
    presiden: c.politics.rank === 'Presiden',
    dermawan: c.counters.donationsMade >= 1,
    teladan: c.age >= 50 && c.criminalRecord.length === 0,
    kriminal: c.criminalRecord.length >= 3,
    seabad: c.age >= 100,
    dinasti: c.generation >= 2,
  };

  return LIFE_RIBBONS.filter((r) => Boolean(check[r.id]));
}
