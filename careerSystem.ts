import { JOBS } from '../data/careers';
import { COUNTRIES } from '../data/world';
import { Character, EducationLevel, JobDefinition } from '../types/game';
import { chance, clamp, pickRandom, randInt } from './utils';

const EDU_RANK: Record<EducationLevel, number> = {
  'Belum Sekolah': 0,
  'Putus Sekolah': 0,
  TK: 1,
  SD: 2,
  SMP: 3,
  SMA: 4,
  SMK: 4,
  Universitas: 4,
  'Lulus S1': 5,
};

export function isEligibleForJob(c: Character, job: JobDefinition): { ok: boolean; reason?: string } {
  if (c.inPrison) return { ok: false, reason: 'Sedang dipenjara' };
  if (c.age < 17) return { ok: false, reason: 'Minimal usia 17 tahun' };
  if (EDU_RANK[c.highestEducation] < EDU_RANK[job.minEducation]) {
    return { ok: false, reason: `Butuh pendidikan ${job.minEducation}` };
  }
  if (job.requiredMajors && job.requiredMajors.length > 0 && job.category !== 'Kriminal') {
    if (!c.completedMajorId || !job.requiredMajors.includes(c.completedMajorId)) {
      return { ok: false, reason: `Jurusan disarankan: ${job.requiredMajors.join(' / ')}` };
    }
  }
  if (c.stats.kecerdasan < job.minSmarts) {
    return { ok: false, reason: `Kecerdasan minimal ${job.minSmarts}` };
  }
  if (job.minFitness && c.stats.kebugaran < job.minFitness) {
    return { ok: false, reason: `Kebugaran minimal ${job.minFitness}` };
  }
  if (job.minLooks && c.stats.penampilan < job.minLooks) {
    return { ok: false, reason: `Penampilan minimal ${job.minLooks}` };
  }
  if (job.minReputation && c.stats.reputasi < job.minReputation) {
    return { ok: false, reason: `Reputasi minimal ${job.minReputation}` };
  }
  if (job.category === 'Kepolisian' || job.category === 'Militer' || job.category === 'Hukum') {
    if (c.criminalRecord.length > 0) {
      return { ok: false, reason: 'Catatan kriminal tidak bersih' };
    }
  }
  return { ok: true };
}

export function applyForJob(
  c: Character,
  jobId: string,
  salaryNegotiationPercent = 0
): { ok: boolean; message: string } {
  const job = JOBS.find((j) => j.id === jobId);
  if (!job) return { ok: false, message: 'Pekerjaan tidak ditemukan.' };
  const elig = isEligibleForJob(c, job);
  if (!elig.ok) return { ok: false, message: `Lamaran ditolak: ${elig.reason}.` };

  const interviewScore =
    55 +
    (c.stats.kecerdasan - job.minSmarts) * 0.6 +
    (c.stats.reputasi - 40) * 0.35 -
    salaryNegotiationPercent * 1.4;

  if (!chance(clamp(interviewScore, 20, 96))) {
    return {
      ok: false,
      message: `Wawancara untuk posisi ${job.title} belum berhasil. Coba tingkatkan statistik atau turunkan ekspektasi gaji.`,
    };
  }

  const finalSalary = Math.round(job.baseSalary * (1 + salaryNegotiationPercent / 100));
  const countryObj = COUNTRIES.find((x) => x.name === c.country) ?? COUNTRIES[0];
  const makeName = () => `${pickRandom(countryObj.firstNamesMale)} ${pickRandom(countryObj.lastNames)}`;

  c.career = {
    jobId: job.id,
    title: job.title,
    category: job.category,
    salary: finalSalary,
    workHours: job.workHours,
    performance: randInt(58, 78),
    yearsInRole: 0,
    bossName: makeName(),
    coworkerNames: [makeName(), makeName()],
    risk: job.risk,
    fireChance: job.fireChance,
    retirementAge: job.retirementAge,
    promotionTo: job.promotionTo,
  };
  c.retired = false;
  c.counters.jobsHeld += 1;
  if (finalSalary > c.counters.highestCareerSalary) {
    c.counters.highestCareerSalary = finalSalary;
    c.counters.highestCareerTitle = job.title;
  }

  return {
    ok: true,
    message: `Selamat! Kamu diterima sebagai ${job.title} dengan gaji Rp${finalSalary.toLocaleString('id-ID')}/tahun.`,
  };
}

export function workHarder(c: Character): { ok: boolean; message: string } {
  if (!c.career) return { ok: false, message: 'Kamu belum memiliki pekerjaan.' };
  c.career.performance = clamp(c.career.performance + randInt(7, 14));
  c.stats.stres = clamp(c.stats.stres + 5);
  c.stats.energi = clamp(c.stats.energi - 10);
  c.stats.reputasi = clamp(c.stats.reputasi + 2);
  return {
    ok: true,
    message: `Kinerjamu meningkat menjadi ${c.career.performance}%. Atasan memperhatikan dedikasimu!`,
  };
}

export function requestPromotion(c: Character): { ok: boolean; message: string } {
  if (!c.career) return { ok: false, message: 'Kamu belum bekerja.' };
  if (c.career.performance < 70 || c.career.yearsInRole < 1) {
    return {
      ok: false,
      message: 'Butuh kinerja minimal 70% dan masa kerja minimal 1 tahun untuk promosi.',
    };
  }

  if (c.career.promotionTo) {
    const nextJob = JOBS.find((j) => j.id === c.career!.promotionTo);
    if (nextJob) {
      c.career = {
        ...c.career,
        jobId: nextJob.id,
        title: nextJob.title,
        salary: Math.max(nextJob.baseSalary, Math.round(c.career.salary * 1.35)),
        yearsInRole: 0,
        promotionTo: nextJob.promotionTo,
        fireChance: nextJob.fireChance,
      };
      c.counters.promotions += 1;
      if (c.career.salary > c.counters.highestCareerSalary) {
        c.counters.highestCareerSalary = c.career.salary;
        c.counters.highestCareerTitle = c.career.title;
      }
      return {
        ok: true,
        message: `Promosi berhasil! Jabatan barumu adalah ${c.career.title} dengan gaji Rp${c.career.salary.toLocaleString('id-ID')}/tahun.`,
      };
    }
  }

  // Kenaikan gaji jika di puncak tangga
  const raise = Math.round(c.career.salary * 0.12);
  c.career.salary += raise;
  c.counters.promotions += 1;
  if (c.career.salary > c.counters.highestCareerSalary) {
    c.counters.highestCareerSalary = c.career.salary;
  }
  return {
    ok: true,
    message: `Kamu mendapat kenaikan gaji sebesar Rp${raise.toLocaleString('id-ID')}/tahun!`,
  };
}

export function resignJob(c: Character): { ok: boolean; message: string } {
  if (!c.career) return { ok: false, message: 'Kamu sedang tidak bekerja.' };
  const old = c.career.title;
  c.career = null;
  c.stats.stres = clamp(c.stats.stres - 12);
  return { ok: true, message: `Kamu resmi mengundurkan diri dari posisi ${old}.` };
}

export function retireJob(c: Character): { ok: boolean; message: string } {
  if (!c.career) return { ok: false, message: 'Kamu tidak memiliki pekerjaan aktif.' };
  if (c.age < Math.min(55, c.career.retirementAge)) {
    return { ok: false, message: `Usia pensiun minimal sekitar ${Math.min(55, c.career.retirementAge)} tahun.` };
  }
  const pension = Math.round(c.career.salary * 2.5);
  c.bankBalance += pension;
  c.career = null;
  c.retired = true;
  c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + 12);
  c.stats.stres = clamp(c.stats.stres - 20);
  return { ok: true, message: `Selamat pensiun! Kamu menerima dana pesangon Rp${pension.toLocaleString('id-ID')}.` };
}

export function simulateCareerYear(c: Character): string[] {
  const logs: string[] = [];
  if (!c.career) return logs;
  if (c.inPrison) {
    const old = c.career.title;
    c.career = null;
    logs.push(`Kamu diberhentikan dari pekerjaan ${old} karena masuk penjara.`);
    return logs;
  }

  c.career.yearsInRole += 1;
  c.career.performance = clamp(c.career.performance + randInt(-5, 6));
  c.stats.stres = clamp(c.stats.stres + Math.round((c.career.workHours - 38) * 0.45));

  // Risiko dipecat
  const fireRisk = c.career.performance < 35 ? c.career.fireChance + 20 : c.career.fireChance;
  if (chance(fireRisk * 0.35)) {
    const old = c.career.title;
    c.career = null;
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 12);
    c.stats.stres = clamp(c.stats.stres + 10);
    logs.push(`Kabar buruk: Kamu diberhentikan dari posisi ${old}.`);
  }

  return logs;
}
