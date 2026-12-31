import { Character } from '../types/game';
import { chance, clamp, randInt } from './utils';

export function resolveCrimeAttempt(
  c: Character,
  offenseName: string,
  riskPercent: number,
  cashReward: number,
  year: number
): { caught: boolean; message: string } {
  c.counters.crimesCommitted += 1;
  const stealthReduction = c.talent === 'Kriminal Licin' ? 14 : 0;
  const finalRisk = clamp(riskPercent - stealthReduction, 10, 90);

  if (chance(finalRisk)) {
    c.counters.arrests += 1;
    c.wantedLevel = clamp(c.wantedLevel + 25);
    const fine = Math.round(cashReward * 0.8 + randInt(1_000_000, 15_000_000));
    const jailYears = randInt(1, 5);
    c.inPrison = true;
    c.prisonYearsLeft = jailYears;
    c.bankBalance -= fine;
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 22);
    c.stats.reputasi = clamp(c.stats.reputasi - 24);
    c.stats.stres = clamp(c.stats.stres + 22);
    c.criminalRecord.push({
      year,
      age: c.age,
      offense: offenseName,
      penalty: `Penjara ${jailYears} thn & denda Rp${fine.toLocaleString('id-ID')}`,
    });
    return {
      caught: true,
      message: `Tertangkap basah! Pengadilan memvonismu ${jailYears} tahun penjara dan denda Rp${fine.toLocaleString('id-ID')} atas kasus ${offenseName}.`,
    };
  }

  c.cash += cashReward;
  c.wantedLevel = clamp(c.wantedLevel + 8);
  return {
    caught: false,
    message: `Aksi "${offenseName}" lolos dari patroli! Kamu memperoleh Rp${cashReward.toLocaleString('id-ID')}.`,
  };
}

export function simulatePrisonYear(c: Character): string[] {
  const logs: string[] = [];
  if (!c.inPrison) {
    if (c.wantedLevel > 0) c.wantedLevel = clamp(c.wantedLevel - 4);
    return logs;
  }

  c.counters.yearsInPrison += 1;
  c.prisonYearsLeft -= 1;
  c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 4);
  c.stats.stres = clamp(c.stats.stres + 3);

  if (c.prisonYearsLeft <= 0) {
    c.inPrison = false;
    c.prisonYearsLeft = 0;
    c.wantedLevel = 0;
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + 16);
    logs.push('Masa hukuman berakhir! Kamu resmi menghirup udara bebas kembali.');
  } else {
    logs.push(`Sisa masa tahananmu di penjara: ${c.prisonYearsLeft} tahun lagi.`);
  }
  return logs;
}
