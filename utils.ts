import { AgeStage, Character, CharacterStats } from '../types/game';

export function clamp(val: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function chance(percent: number): boolean {
  return Math.random() * 100 < percent;
}

export function formatRp(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(Math.round(amount));
  if (abs >= 1_000_000_000_000) {
    return `${sign}Rp${(abs / 1_000_000_000_000).toFixed(2).replace('.', ',')} T`;
  }
  if (abs >= 1_000_000_000) {
    return `${sign}Rp${(abs / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
  }
  if (abs >= 1_000_000) {
    return `${sign}Rp${(abs / 1_000_000).toFixed(1).replace('.', ',')} jt`;
  }
  return `${sign}Rp${abs.toLocaleString('id-ID')}`;
}

export function formatRpFull(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return `${sign}Rp${Math.abs(Math.round(amount)).toLocaleString('id-ID')}`;
}

export function getAgeStage(age: number): AgeStage {
  if (age <= 5) return 'bayi';
  if (age <= 12) return 'anak';
  if (age <= 17) return 'remaja';
  if (age <= 25) return 'dewasa_muda';
  if (age <= 40) return 'dewasa';
  if (age <= 60) return 'paruh_baya';
  return 'lansia';
}

export function getAgeStageLabel(age: number): string {
  const stage = getAgeStage(age);
  const map: Record<AgeStage, string> = {
    bayi: 'Bayi & Balita',
    anak: 'Anak-anak',
    remaja: 'Remaja',
    dewasa_muda: 'Dewasa Muda',
    dewasa: 'Dewasa',
    paruh_baya: 'Paruh Baya',
    lansia: 'Lansia',
  };
  return map[stage];
}

export function applyStatDelta(stats: CharacterStats, delta: Partial<CharacterStats>): CharacterStats {
  const next: CharacterStats = { ...stats };
  (Object.keys(delta) as (keyof CharacterStats)[]).forEach((key) => {
    const val = delta[key];
    if (typeof val === 'number') {
      next[key] = clamp(next[key] + val, 0, 100);
    }
  });
  return next;
}

export function summarizeDelta(delta?: Partial<CharacterStats>, cashDelta = 0): string {
  const parts: string[] = [];
  if (cashDelta !== 0) {
    parts.push(`${cashDelta > 0 ? '+' : ''}${formatRp(cashDelta)}`);
  }
  if (delta) {
    const labels: Record<keyof CharacterStats, string> = {
      kesehatan: 'Kesehatan',
      kebahagiaan: 'Bahagia',
      kecerdasan: 'Cerdas',
      penampilan: 'Penampilan',
      energi: 'Energi',
      stres: 'Stres',
      kebugaran: 'Bugar',
      reputasi: 'Reputasi',
    };
    (Object.keys(delta) as (keyof CharacterStats)[]).forEach((k) => {
      const v = delta[k];
      if (v && v !== 0) {
        parts.push(`${labels[k]} ${v > 0 ? '+' : ''}${v}`);
      }
    });
  }
  return parts.join(' • ');
}

export function computeNetWorth(c: Character): number {
  const assetsValue = c.ownedItems.reduce((sum, item) => sum + item.currentValue, 0);
  const stocksValue = c.stocks.reduce((sum, s) => sum + s.shares * s.currentPrice, 0);
  const bizValue = c.businesses.reduce((sum, b) => sum + b.capital + Math.max(0, (b.revenuePerYear - b.expensesPerYear) * 2), 0);
  const debtTotal = c.loans.reduce((sum, l) => sum + l.remaining, 0);
  return Math.round(c.cash + c.bankBalance + assetsValue + stocksValue + bizValue - debtTotal);
}

export function spendMoney(c: Character, amount: number): boolean {
  if (amount <= 0) return true;
  if (c.cash >= amount) {
    c.cash -= amount;
    return true;
  }
  const total = c.cash + c.bankBalance;
  if (total >= amount) {
    const rem = amount - c.cash;
    c.cash = 0;
    c.bankBalance -= rem;
    return true;
  }
  return false;
}
