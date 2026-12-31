import {
  COUNTRIES,
  FAMILY_BACKGROUNDS,
  INNATE_TALENTS,
  MARKET_STOCKS,
  PERSONALITY_TRAITS,
  POLITICAL_PARTIES,
} from '../data/world';
import {
  Character,
  CharacterStats,
  CustomBirthInput,
  LifetimeCounters,
  Obituary,
} from '../types/game';
import {
  applyStatDelta,
  chance,
  clamp,
  computeNetWorth,
  pickRandom,
  randInt,
  uid,
} from './utils';

export function createEmptyCounters(): LifetimeCounters {
  return {
    activitiesDone: 0,
    eventsResolved: 0,
    jobsHeld: 0,
    promotions: 0,
    crimesCommitted: 0,
    arrests: 0,
    yearsInPrison: 0,
    marriages: 0,
    divorces: 0,
    affairs: 0,
    childrenHad: 0,
    childrenAdopted: 0,
    businessesFounded: 0,
    investmentsMade: 0,
    scholarshipsWon: 0,
    studiedAbroad: false,
    bankruptcies: 0,
    donationsMade: 0,
    scandalsSurvived: 0,
    maxNetWorth: 0,
    highestCareerTitle: 'Belum Bekerja',
    highestCareerSalary: 0,
    electionsWon: 0,
    diedOfOldAge: false,
    marriedOnceTo100Bond: false,
    maxFriendsCount: 0,
    hospitalVisits: 0,
    surgeriesDone: 0,
    propertiesOwnedMax: 0,
    luxuryItemsOwnedMax: 0,
  };
}

export function generateCharacter(
  input: CustomBirthInput = {},
  currentYear = 2026,
  generation = 1
): Character {
  const countryObj =
    COUNTRIES.find((c) => c.name === input.country) ?? pickRandom(COUNTRIES);
  const city =
    input.city && countryObj.cities.includes(input.city)
      ? input.city
      : pickRandom(countryObj.cities);
  const gender = input.gender ?? (chance(50) ? 'Laki-laki' : 'Perempuan');
  const firstPool =
    gender === 'Laki-laki' ? countryObj.firstNamesMale : countryObj.firstNamesFemale;
  const fullName =
    input.fullName && input.fullName.trim().length >= 2
      ? input.fullName.trim()
      : `${pickRandom(firstPool)} ${pickRandom(countryObj.lastNames)}`;

  const bg =
    FAMILY_BACKGROUNDS.find((b) => b.id === input.backgroundId) ??
    pickRandom(FAMILY_BACKGROUNDS);

  const traitCount = randInt(2, 3);
  const shuffledTraits = [...PERSONALITY_TRAITS].sort(() => Math.random() - 0.5);
  const personality = shuffledTraits.slice(0, traitCount).map((t) => t.label);
  const talent = input.talent || pickRandom(INNATE_TALENTS);

  const baseStats: CharacterStats = {
    kesehatan: randInt(72, 98),
    kebahagiaan: randInt(60, 92),
    kecerdasan: randInt(40, 88),
    penampilan: randInt(38, 90),
    energi: randInt(82, 100),
    stres: randInt(5, 22),
    kebugaran: randInt(60, 90),
    reputasi: randInt(35, 60),
  };

  const stats = applyStatDelta(baseStats, bg.statBonuses);
  const cash = randInt(bg.startingCashRange[0], bg.startingCashRange[1]);
  const bankBalance = randInt(bg.startingBankRange[0], bg.startingBankRange[1]);

  const birthDay = randInt(1, 28);
  const birthMonth = randInt(1, 12);
  const birthDate = `${String(birthDay).padStart(2, '0')}/${String(birthMonth).padStart(2, '0')}/${currentYear}`;

  const character: Character = {
    id: uid('char'),
    fullName,
    gender,
    country: countryObj.name,
    city,
    birthDate,
    birthYear: currentYear,
    age: 0,
    generation,
    backgroundId: bg.id,
    socialStatus: bg.socialStatus,
    personality,
    talent,
    stats,
    cash,
    bankBalance,
    savingsInterestRate: 0.035,
    annualLivingExpense: 0,
    taxRate: 0.12,
    diseases: [],
    education: null,
    highestEducation: 'Belum Sekolah',
    career: null,
    retired: false,
    ownedItems: [],
    stocks: MARKET_STOCKS.slice(0, 0).map((s) => ({
      symbol: s.symbol,
      name: s.name,
      shares: 0,
      avgPrice: s.basePrice,
      currentPrice: s.basePrice,
      volatility: s.volatility,
    })),
    businesses: [],
    loans: [],
    npcs: [],
    fame: {
      career: 'Tidak Ada',
      popularity: bg.id === 'terkenal' ? 28 : 0,
      followers: bg.id === 'terkenal' ? randInt(15_000, 65_000) : 0,
      fans: bg.id === 'terkenal' ? randInt(5_000, 20_000) : 0,
      sponsors: 0,
      scandals: 0,
    },
    politics: {
      rank: 'Tidak Aktif',
      party: pickRandom(POLITICAL_PARTIES),
      approval: 40,
      campaignBudget: 0,
      termsServed: 0,
      scandals: 0,
      policiesPassed: [],
    },
    criminalRecord: [],
    wantedLevel: 0,
    inPrison: false,
    prisonYearsLeft: 0,
    alive: true,
    counters: createEmptyCounters(),
  };

  character.counters.maxNetWorth = computeNetWorth(character);
  return character;
}

export function applyAgingEffects(c: Character): string[] {
  const notes: string[] = [];
  c.age += 1;
  c.stats.energi = clamp(Math.max(c.stats.energi, 78) + randInt(-6, 8));

  if (c.age >= 26 && c.age <= 40) {
    if (chance(25)) c.stats.kebugaran = clamp(c.stats.kebugaran - 1);
  } else if (c.age >= 41 && c.age <= 60) {
    c.stats.kebugaran = clamp(c.stats.kebugaran - randInt(1, 2));
    c.stats.kesehatan = clamp(c.stats.kesehatan - randInt(0, 2));
    if (chance(40)) c.stats.penampilan = clamp(c.stats.penampilan - 1);
  } else if (c.age >= 61) {
    c.stats.kebugaran = clamp(c.stats.kebugaran - randInt(2, 4));
    c.stats.kesehatan = clamp(c.stats.kesehatan - randInt(2, 5));
    c.stats.penampilan = clamp(c.stats.penampilan - randInt(1, 3));
    if (c.age >= 75) {
      c.stats.energi = clamp(c.stats.energi - randInt(2, 4));
    }
  }

  // Efek penyakit aktif
  if (c.diseases.length > 0) {
    const loss = c.diseases.length * randInt(3, 6);
    c.stats.kesehatan = clamp(c.stats.kesehatan - loss);
    notes.push(`Kondisi kesehatan terdampak oleh: ${c.diseases.join(', ')}.`);
  }

  // Efek stres tinggi
  if (c.stats.stres >= 80) {
    c.stats.kesehatan = clamp(c.stats.kesehatan - 4);
    c.stats.kebahagiaan = clamp(c.stats.kebahagiaan - 5);
    notes.push('Stres berat mulai memengaruhi kesehatan fisik dan batinmu.');
  }

  return notes;
}

export function checkMortality(c: Character): { died: boolean; cause?: string } {
  if (c.stats.kesehatan <= 0) {
    return {
      died: true,
      cause: c.diseases.length > 0 ? `Komplikasi ${c.diseases[0]}` : 'Kegagalan organ & kelelahan berat',
    };
  }

  let deathChance = 0;
  if (c.age >= 65) deathChance += (c.age - 64) * 0.45;
  if (c.age >= 80) deathChance += (c.age - 79) * 1.4;
  if (c.age >= 95) deathChance += (c.age - 94) * 4.5;
  if (c.age >= 108) deathChance += 35;

  if (c.stats.kesehatan < 25) deathChance += 8;
  if (c.diseases.length > 0) deathChance += c.diseases.length * 2.2;
  if (c.inPrison) deathChance += 0.4;

  if (deathChance > 0 && chance(deathChance)) {
    const causes =
      c.diseases.length > 0
        ? [`Komplikasi ${c.diseases[0]}`, 'Usia lanjut dengan damai']
        : ['Usia lanjut dengan damai', 'Henti jantung mendadak saat tidur', 'Faktor usia senja'];
    const cause = pickRandom(causes);
    if (cause.includes('Usia')) {
      c.counters.diedOfOldAge = true;
    }
    return { died: true, cause };
  }

  return { died: false };
}

export function buildObituary(
  c: Character,
  deathYear: number,
  achievementsUnlocked: number
): Obituary {
  const netWorth = computeNetWorth(c);
  const taxRate = netWorth > 1_000_000_000 ? 0.1 : 0.05;
  const inheritanceTax = Math.max(0, Math.round(netWorth * taxRate));
  const inheritanceAmount = Math.max(0, netWorth - inheritanceTax);
  const spouse = c.npcs.find((n) => n.relationshipType === 'Pasangan' && n.alive);
  const heirs = c.npcs
    .filter((n) => n.alive && (n.relationshipType === 'Anak' || n.relationshipType === 'Cucu' || n.relationshipType === 'Pasangan' || n.relationshipType === 'Saudara'))
    .sort((a, b) => {
      const order: Record<string, number> = { Anak: 1, Cucu: 2, Pasangan: 3, Saudara: 4 };
      return (order[a.relationshipType] ?? 9) - (order[b.relationshipType] ?? 9);
    })
    .slice(0, 8)
    .map((h) => ({ id: h.id, name: h.name, age: h.age, relation: h.relationshipType }));

  const epitaph =
    c.politics.rank === 'Presiden'
      ? 'Pemimpin bangsa yang dikenang sepanjang sejarah.'
      : netWorth >= 1_000_000_000_000
      ? 'Membangun kerajaan kekayaan legendaris lintas generasi.'
      : c.fame.followers >= 100_000
      ? 'Menginspirasi jutaan orang melalui karyanya.'
      : c.counters.childrenHad >= 3
      ? 'Meninggalkan keluarga besar yang hangat dan saling menyayangi.'
      : 'Menjalani hidup dengan caranya sendiri yang unik.';

  return {
    name: c.fullName,
    gender: c.gender,
    country: c.country,
    city: c.city,
    ageAtDeath: c.age,
    birthYear: c.birthYear,
    deathYear,
    causeOfDeath: c.causeOfDeath ?? 'Usia lanjut',
    highestCareer: c.counters.highestCareerTitle,
    netWorth,
    inheritanceAmount,
    inheritanceTax,
    childrenCount: c.counters.childrenHad + c.counters.childrenAdopted,
    spouseName: spouse?.name,
    achievementsUnlocked,
    generation: c.generation,
    heirs,
    epitaph,
  };
}
