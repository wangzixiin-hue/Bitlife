import { MAJORS, SCHOOL_NAMES } from '../data/education';
import { Character, EducationLevel } from '../types/game';
import { chance, clamp, pickRandom, randInt, spendMoney } from './utils';

const LEVEL_YEARS: Partial<Record<EducationLevel, number>> = {
  TK: 2,
  SD: 6,
  SMP: 3,
  SMA: 3,
  SMK: 3,
  Universitas: 4,
};

export function progressEducationYear(c: Character): string[] {
  const logs: string[] = [];
  if (c.inPrison) return logs;

  // Auto enroll di usia sekolah
  if (!c.education) {
    if (c.age === 4) {
      c.education = {
        level: 'TK',
        schoolName: pickRandom(SCHOOL_NAMES.TK),
        grade: randInt(70, 95),
        yearsInLevel: 0,
        totalYears: LEVEL_YEARS.TK!,
        scholarship: false,
        abroad: false,
        suspended: false,
        repeatedCount: 0,
      };
      c.highestEducation = 'TK';
      logs.push(`Kamu mulai bersekolah di ${c.education.schoolName} (TK).`);
      return logs;
    }
    if (c.age === 6 && (c.highestEducation === 'Belum Sekolah' || c.highestEducation === 'TK')) {
      c.education = {
        level: 'SD',
        schoolName: pickRandom(SCHOOL_NAMES.SD),
        grade: randInt(65, 92),
        yearsInLevel: 0,
        totalYears: LEVEL_YEARS.SD!,
        scholarship: false,
        abroad: false,
        suspended: false,
        repeatedCount: 0,
      };
      c.highestEducation = 'SD';
      logs.push(`Kamu resmi masuk ${c.education.schoolName} (SD).`);
      return logs;
    }
    return logs;
  }

  const ed = c.education;
  if (ed.suspended) {
    ed.suspended = false;
    logs.push('Masa skorsingmu berakhir, kamu kembali aktif di kelas.');
  }

  // Hitung nilai tahunan
  const studyBoost = (c.stats.kecerdasan - 50) * 0.25 + (c.stats.kesehatan - 50) * 0.1 - c.stats.stres * 0.08;
  ed.grade = clamp(ed.grade + studyBoost + randInt(-6, 7), 15, 100);

  // Biaya kuliah bila tidak beasiswa
  if (ed.level === 'Universitas' && !ed.scholarship && ed.majorId) {
    const major = MAJORS.find((m) => m.id === ed.majorId);
    const fee = major ? (ed.abroad ? major.tuitionPerYear * 2 : major.tuitionPerYear) : 18_000_000;
    if (!spendMoney(c, fee)) {
      c.loans.push({
        id: `edu_${c.age}`,
        label: `Pinjaman Kuliah ${ed.majorName ?? ''}`.trim(),
        principal: fee,
        remaining: fee,
        annualInterest: 0.06,
        installmentPerYear: Math.round(fee / 5),
        yearsLeft: 5,
      });
      logs.push(`Dana tidak cukup untuk UKT kuliah; otomatis dicatat sebagai pinjaman pendidikan.`);
    }
  }

  // Cek tinggal kelas
  if (ed.grade < 32 && ed.repeatedCount < 1) {
    ed.repeatedCount += 1;
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 8);
    logs.push(`Nilaimu kurang mencukupi di ${ed.level}. Kamu harus mengulang kelas tahun ini.`);
    return logs;
  }

  ed.yearsInLevel += 1;
  c.stats.kecerdasan = clamp(c.stats.kecerdasan + randInt(1, 3));

  if (ed.grade >= 90 && chance(35)) {
    c.stats.reputasi = clamp(c.stats.reputasi + 3);
    logs.push(`Prestasi akademik gemilang! Nilaimu ${ed.grade}/100 di ${ed.schoolName}.`);
  }

  // Lulus jenjang
  if (ed.yearsInLevel >= ed.totalYears) {
    if (ed.level === 'TK') {
      c.education = {
        level: 'SD',
        schoolName: pickRandom(SCHOOL_NAMES.SD),
        grade: randInt(70, 92),
        yearsInLevel: 0,
        totalYears: LEVEL_YEARS.SD!,
        scholarship: false,
        abroad: false,
        suspended: false,
        repeatedCount: 0,
      };
      c.highestEducation = 'SD';
      logs.push(`Kamu lulus TK dan melanjutkan ke ${c.education.schoolName} (SD).`);
    } else if (ed.level === 'SD') {
      c.education = {
        level: 'SMP',
        schoolName: pickRandom(SCHOOL_NAMES.SMP),
        grade: randInt(68, 92),
        yearsInLevel: 0,
        totalYears: LEVEL_YEARS.SMP!,
        scholarship: false,
        abroad: false,
        suspended: false,
        repeatedCount: 0,
      };
      c.highestEducation = 'SMP';
      logs.push(`Kamu lulus SD dan diterima di ${c.education.schoolName} (SMP).`);
    } else if (ed.level === 'SMP') {
      const nextLevel: EducationLevel = c.stats.kecerdasan >= 50 ? 'SMA' : 'SMK';
      c.education = {
        level: nextLevel,
        schoolName: pickRandom(SCHOOL_NAMES[nextLevel]),
        grade: randInt(65, 92),
        yearsInLevel: 0,
        totalYears: LEVEL_YEARS[nextLevel]!,
        scholarship: c.stats.kecerdasan >= 82,
        abroad: false,
        suspended: false,
        repeatedCount: 0,
      };
      c.highestEducation = nextLevel;
      if (c.education.scholarship) c.counters.scholarshipsWon += 1;
      logs.push(`Kamu lulus SMP dan melanjutkan ke ${c.education.schoolName} (${nextLevel}).`);
    } else if (ed.level === 'SMA' || ed.level === 'SMK') {
      c.highestEducation = ed.level;
      c.education = null;
      c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + 10);
      logs.push(`Selamat! Kamu lulus dari ${ed.schoolName} (${ed.level}) dengan nilai akhir ${ed.grade}. Kamu bisa langsung bekerja atau mendaftar kuliah.`);
    } else if (ed.level === 'Universitas') {
      c.highestEducation = 'Lulus S1';
      c.completedMajorId = ed.majorId;
      c.completedMajorName = ed.majorName;
      c.education = null;
      c.stats.kebahagiaan = clamp(c.stats.kebahagiaan + 16);
      c.stats.reputasi = clamp(c.stats.reputasi + 8);
      logs.push(`Wisuda! Kamu resmi lulus S1 jurusan ${ed.majorName} dari ${ed.schoolName}.`);
    }
  }

  return logs;
}

export function enrollUniversity(
  c: Character,
  majorId: string,
  options: { abroad?: boolean; applyScholarship?: boolean } = {}
): { ok: boolean; message: string } {
  const major = MAJORS.find((m) => m.id === majorId);
  if (!major) return { ok: false, message: 'Jurusan tidak ditemukan.' };
  if (c.education) return { ok: false, message: 'Kamu masih menempuh pendidikan aktif.' };
  if (c.highestEducation !== 'SMA' && c.highestEducation !== 'SMK' && c.highestEducation !== 'Lulus S1') {
    return { ok: false, message: 'Selesaikan SMA/SMK terlebih dahulu.' };
  }
  if (c.stats.kecerdasan < major.requiredSmarts - 10) {
    return { ok: false, message: `Kecerdasan belum memenuhi syarat jurusan ${major.name} (minimal sekitar ${major.requiredSmarts - 10}).` };
  }

  const scholarship = Boolean(options.applyScholarship && (c.stats.kecerdasan >= 72 || c.backgroundId === 'miskin' && c.stats.kecerdasan >= 62));
  const schoolName = options.abroad ? 'Universitas Global Internasional' : pickRandom(SCHOOL_NAMES.Universitas);
  c.education = {
    level: 'Universitas',
    schoolName,
    majorId: major.id,
    majorName: major.name,
    grade: clamp(65 + Math.round((c.stats.kecerdasan - 50) * 0.4), 55, 95),
    yearsInLevel: 0,
    totalYears: 4,
    scholarship,
    abroad: Boolean(options.abroad),
    suspended: false,
    repeatedCount: 0,
  };
  if (scholarship) c.counters.scholarshipsWon += 1;
  if (options.abroad) c.counters.studiedAbroad = true;

  return {
    ok: true,
    message: `Diterima kuliah jurusan ${major.name} di ${schoolName}${scholarship ? ' dengan BEASISWA penuh!' : '.'}`,
  };
}

export function dropOutSchool(c: Character): { ok: boolean; message: string } {
  if (!c.education) return { ok: false, message: 'Kamu tidak sedang bersekolah.' };
  if (c.age < 15) return { ok: false, message: 'Belum bisa putus sekolah di bawah usia 15 tahun.' };
  const old = c.education.level;
  c.education = null;
  if (c.highestEducation === 'Belum Sekolah') c.highestEducation = 'Putus Sekolah';
  c.stats.reputasi = clamp(c.stats.reputasi - 8);
  return { ok: true, message: `Kamu memutuskan keluar dari ${old}.` };
}

export function studyHarder(c: Character): { ok: boolean; message: string } {
  if (!c.education) return { ok: false, message: 'Kamu tidak sedang menempuh pendidikan.' };
  c.education.grade = clamp(c.education.grade + randInt(5, 11));
  c.stats.kecerdasan = clamp(c.stats.kecerdasan + randInt(2, 4));
  c.stats.stres = clamp(c.stats.stres + 4);
  return { ok: true, message: `Kamu belajar lebih giat! Nilaimu naik menjadi ${c.education.grade}/100.` };
}
