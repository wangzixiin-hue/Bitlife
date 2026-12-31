import { Character, FameCareer, PoliticalRank } from '../types/game';
import { chance, clamp, randInt, spendMoney } from './utils';

const POLITICAL_LADDER: PoliticalRank[] = [
  'Tidak Aktif',
  'Aktivis',
  'Anggota Partai',
  'Anggota Dewan',
  'Wali Kota',
  'Gubernur',
  'Menteri',
  'Presiden',
];

const RANK_COST: Record<PoliticalRank, number> = {
  'Tidak Aktif': 0,
  Aktivis: 0,
  'Anggota Partai': 5_000_000,
  'Anggota Dewan': 35_000_000,
  'Wali Kota': 120_000_000,
  Gubernur: 400_000_000,
  Menteri: 750_000_000,
  Presiden: 2_000_000_000,
};

export function runForNextPoliticalOffice(c: Character): { ok: boolean; message: string } {
  if (c.age < 21) return { ok: false, message: 'Usia minimal untuk berpolitik adalah 21 tahun.' };
  if (c.inPrison) return { ok: false, message: 'Tidak dapat berkampanye saat berada di penjara.' };
  if (c.criminalRecord.length > 0) return { ok: false, message: 'Catatan kriminal menghalangi pencalonan politik.' };

  const currentIdx = POLITICAL_LADDER.indexOf(c.politics.rank);
  if (currentIdx >= POLITICAL_LADDER.length - 1) {
    return { ok: false, message: 'Kamu sudah berada di puncak jabatan tertinggi (Presiden)!' };
  }

  const nextRank = POLITICAL_LADDER[currentIdx + 1];
  const cost = RANK_COST[nextRank];
  if (cost > 0 && !spendMoney(c, cost)) {
    return { ok: false, message: `Dana kampanye tidak cukup (butuh Rp${cost.toLocaleString('id-ID')}).` };
  }

  const winChance = clamp(
    42 +
      c.stats.reputasi * 0.35 +
      c.stats.kecerdasan * 0.18 +
      c.politics.approval * 0.25 +
      (c.talent === 'Orator Ulung' ? 12 : 0) -
      currentIdx * 6,
    18,
    92
  );

  if (chance(winChance)) {
    c.politics.rank = nextRank;
    c.politics.termsServed += 1;
    c.politics.approval = clamp(c.politics.approval + randInt(8, 18));
    c.counters.electionsWon += 1;
    c.stats.reputasi = clamp(c.stats.reputasi + 12);
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + 16);
    c.fame.popularity = clamp(c.fame.popularity + 14);
    c.fame.career = 'Politikus';
    return {
      ok: true,
      message: `Kemenangan gemilang! Kamu resmi terpilih menjadi ${nextRank}!`,
    };
  }

  c.stats.stres = clamp(c.stats.stres + 10);
  c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 8);
  return {
    ok: false,
    message: `Perolehan suara untuk ${nextRank} belum mencukupi kali ini. Tingkatkan reputasi dan coba lagi!`,
  };
}

export function setFameCareer(c: Character, career: FameCareer): { ok: boolean; message: string } {
  c.fame.career = career;
  c.fame.popularity = clamp(c.fame.popularity + 5);
  c.fame.followers += randInt(1_000, 5_000);
  return { ok: true, message: `Kamu kini dikenal publik sebagai ${career}!` };
}

export function simulateFameAndPoliticsYear(c: Character): string[] {
  const logs: string[] = [];

  if (c.fame.popularity > 0 || c.fame.followers > 0) {
    const organicGrowth = Math.round(c.fame.followers * (0.04 + c.fame.popularity / 500));
    c.fame.followers += organicGrowth;
    c.fame.fans = Math.round(c.fame.followers * 0.28);
    if (c.fame.followers >= 50_000) {
      const sponsorIncome = Math.round(c.fame.followers * 120);
      c.bankBalance += sponsorIncome;
      logs.push(`Pendapatan sponsor & endorsement masuk Rp${sponsorIncome.toLocaleString('id-ID')}.`);
    }
  }

  if (c.politics.rank !== 'Tidak Aktif') {
    const approvalDrift = randInt(-6, 7);
    c.politics.approval = clamp(c.politics.approval + approvalDrift);
  }

  return logs;
}
