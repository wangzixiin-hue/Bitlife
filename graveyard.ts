import { GameState } from '../types/game';
import { computeEarnedRibbons } from './ribbons';
import { computeNetWorth } from './utils';

export interface PastLifeRecord {
  id: string;
  name: string;
  generation: number;
  age: number;
  causeOfDeath: string;
  netWorth: number;
  city: string;
  country: string;
  yearDied: number;
  ribbons: string[];
  epitaph: string;
}

const GRAVEYARD_KEY = 'uls_graveyard_v1';

/**
 * Diadaptasi dari graveyard.ts (t3lemetry/lifepath).
 * Menyimpan arsip permanen kehidupan yang telah selesai (lintas save slot).
 */
export function listGraveyard(): PastLifeRecord[] {
  try {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(GRAVEYARD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PastLifeRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function archiveToGraveyard(state: GameState): void {
  const c = state.character;
  if (c.alive) return;
  try {
    if (typeof localStorage === 'undefined') return;
    const list = listGraveyard();
    if (list.some((row) => row.id === c.id)) return;
    const ribbons = computeEarnedRibbons(state).map((r) => r.name);
    const entry: PastLifeRecord = {
      id: c.id,
      name: c.fullName,
      generation: c.generation,
      age: c.age,
      causeOfDeath: c.causeOfDeath ?? 'Usia lanjut',
      netWorth: computeNetWorth(c),
      city: c.city,
      country: c.country,
      yearDied: state.world.currentYear,
      ribbons,
      epitaph: state.obituary?.epitaph ?? 'Menjalani kehidupan yang tak terlupakan.',
    };
    localStorage.setItem(GRAVEYARD_KEY, JSON.stringify([entry, ...list].slice(0, 50)));
  } catch {
    // Abaikan quota storage error
  }
}
