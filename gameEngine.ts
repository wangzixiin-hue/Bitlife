import { ACHIEVEMENTS } from '../data/achievements';
import { ACTIVITIES } from '../data/activities';
import { DISEASES, FAMILY_BACKGROUNDS, GLOBAL_HEADLINES } from '../data/world';
import {
  CustomBirthInput,
  GameState,
  LifeLogEntry,
} from '../types/game';
import {
  applyAgingEffects,
  buildObituary,
  checkMortality,
  generateCharacter,
} from './characterSystem';
import { simulateCareerYear } from './careerSystem';
import { resolveCrimeAttempt, simulatePrisonYear } from './crimeAndLawSystem';
import {
  simulateCharacterEconomyYear,
  simulateWorldEconomy,
} from './economySystem';
import { progressEducationYear } from './educationSystem';
import { applyEventChoice, pickNextEvent } from './eventEngine';
import { simulateFameAndPoliticsYear } from './fameAndPoliticsSystem';
import { archiveToGraveyard } from './graveyard';
import { seedInitialFamily, simulateAutonomousNpcs } from './npcSystem';
import {
  applyStatDelta,
  chance,
  clamp,
  computeNetWorth,
  pickRandom,
  randInt,
  spendMoney,
  summarizeDelta,
  uid,
} from './utils';

export function cloneState(state: GameState): GameState {
  return JSON.parse(JSON.stringify(state)) as GameState;
}

export function addLog(
  state: GameState,
  category: LifeLogEntry['category'],
  title: string,
  text: string,
  deltaSummary?: string
): void {
  state.log.unshift({
    id: uid('log'),
    age: state.character.age,
    year: state.world.currentYear,
    category,
    title,
    text,
    deltaSummary,
  });
  if (state.log.length > 260) {
    state.log = state.log.slice(0, 260);
  }
}

export function createNewGame(
  input: CustomBirthInput = {},
  slotId = 'slot_1'
): GameState {
  const startYear = 2026;
  const character = generateCharacter(input, startYear, 1);
  seedInitialFamily(character);
  const bg = FAMILY_BACKGROUNDS.find((b) => b.id === character.backgroundId);
  const father = character.npcs.find((n) => n.relationshipType === 'Ayah');
  const mother = character.npcs.find((n) => n.relationshipType === 'Ibu');

  const state: GameState = {
    version: '1.0.0',
    slotId,
    character,
    world: {
      currentYear: startYear,
      inflationRate: 0.032,
      marketTrend: 0.06,
      economyLabel: 'Tumbuh',
      globalHeadline: GLOBAL_HEADLINES[0],
    },
    log: [],
    pendingEvent: null,
    recentEventIds: [],
    unlockedAchievements: [],
    dynastyHistory: [],
    obituary: null,
    lastSavedAt: new Date().toISOString(),
    totalYearsSimulated: 0,
  };

  addLog(
    state,
    'Sistem',
    'Kelahiran Baru',
    `Aku lahir sebagai ${character.gender.toLowerCase()} bernama ${character.fullName} di ${character.city}, ${character.country} (${bg?.label ?? 'Keluarga Menengah'}). Bakat bawaan: ${character.talent}. Ayahku ${father?.name} (${father?.occupation}) dan ibuku ${mother?.name} (${mother?.occupation}).`
  );
  return state;
}

export function evaluateAchievements(state: GameState): string[] {
  const c = state.character;
  const nw = computeNetWorth(c);
  const childrenCount = c.counters.childrenHad + c.counters.childrenAdopted;
  const newlyUnlocked: string[] = [];

  const check = (key: string): boolean => {
    switch (key) {
      case 'age_1': return c.age >= 1;
      case 'age_17': return c.age >= 17;
      case 'age_18': return c.age >= 18;
      case 'age_30': return c.age >= 30;
      case 'age_50': return c.age >= 50;
      case 'age_75': return c.age >= 75;
      case 'age_90': return c.age >= 90;
      case 'age_100': return c.age >= 100;
      case 'edu_sma': return c.highestEducation === 'SMA' || c.highestEducation === 'SMK' || c.highestEducation === 'Lulus S1';
      case 'edu_s1': return c.highestEducation === 'Lulus S1';
      case 'scholarship': return c.counters.scholarshipsWon >= 1;
      case 'abroad': return c.counters.studiedAbroad;
      case 'smarts_95': return c.stats.kecerdasan >= 95;
      case 'fitness_95': return c.stats.kebugaran >= 95;
      case 'looks_95': return c.stats.penampilan >= 95;
      case 'happy_100': return c.stats.kebahagiaan >= 100;
      case 'health_100': return c.stats.kesehatan >= 100;
      case 'rep_95': return c.stats.reputasi >= 95;
      case 'jobs_1': return c.counters.jobsHeld >= 1;
      case 'jobs_3': return c.counters.jobsHeld >= 3;
      case 'promo_1': return c.counters.promotions >= 1;
      case 'promo_3': return c.counters.promotions >= 3;
      case 'retired': return c.retired;
      case 'salary_500m': return c.counters.highestCareerSalary >= 500_000_000;
      case 'nw_100m': return nw >= 100_000_000;
      case 'nw_1b': return nw >= 1_000_000_000;
      case 'nw_10b': return nw >= 10_000_000_000;
      case 'nw_100b': return nw >= 100_000_000_000;
      case 'nw_1t': return nw >= 1_000_000_000_000;
      case 'invest_1': return c.counters.investmentsMade >= 1;
      case 'invest_5': return c.counters.investmentsMade >= 5;
      case 'biz_1': return c.counters.businessesFounded >= 1;
      case 'biz_3': return c.businesses.length >= 3;
      case 'prop_1': return c.counters.propertiesOwnedMax >= 1;
      case 'prop_3': return c.counters.propertiesOwnedMax >= 3;
      case 'lux_3': return c.counters.luxuryItemsOwnedMax >= 3;
      case 'donate_1': return c.counters.donationsMade >= 1;
      case 'marry_1': return c.counters.marriages >= 1;
      case 'child_1': return childrenCount >= 1;
      case 'child_4': return childrenCount >= 4;
      case 'child_10': return childrenCount >= 10;
      case 'gen_2': return c.generation >= 2;
      case 'gen_3': return c.generation >= 3;
      case 'gen_5': return c.generation >= 5;
      case 'fame_60': return c.fame.popularity >= 60;
      case 'followers_100k': return c.fame.followers >= 100_000;
      case 'followers_1m': return c.fame.followers >= 1_000_000;
      case 'pol_active': return c.politics.rank !== 'Tidak Aktif';
      case 'pol_mayor': return c.politics.rank === 'Wali Kota' || c.politics.rank === 'Gubernur' || c.politics.rank === 'Menteri' || c.politics.rank === 'Presiden';
      case 'pol_president': return c.politics.rank === 'Presiden';
      case 'clean_50': return c.age >= 50 && c.criminalRecord.length === 0;
      case 'crime_1': return c.counters.crimesCommitted >= 1;
      case 'arrest_1': return c.counters.arrests >= 1 && !c.inPrison;
      case 'events_25': return c.counters.eventsResolved >= 25;
      case 'act_20': return c.counters.activitiesDone >= 20;
      default: return false;
    }
  };

  for (const ach of ACHIEVEMENTS) {
    if (!state.unlockedAchievements.includes(ach.id) && check(ach.conditionKey)) {
      state.unlockedAchievements.push(ach.id);
      newlyUnlocked.push(ach.title);
      addLog(state, 'Sistem', `Prestasi Terbuka: ${ach.title}`, ach.description);
    }
  }
  return newlyUnlocked;
}

export function advanceAge(prevState: GameState): GameState {
  const state = cloneState(prevState);
  const c = state.character;
  if (!c.alive || state.pendingEvent) return state;

  simulateWorldEconomy(state.world);
  state.totalYearsSimulated += 1;

  const agingNotes = applyAgingEffects(c);
  const eduLogs = progressEducationYear(c);
  const careerLogs = simulateCareerYear(c);
  const econLogs = simulateCharacterEconomyYear(c, state.world);
  const prisonLogs = simulatePrisonYear(c);
  const npcLogs = simulateAutonomousNpcs(c, state.world.currentYear);
  const fameLogs = simulateFameAndPoliticsYear(c);

  // Peluang penyakit tahunan alami
  if (c.age >= 5 && chance(c.age >= 60 ? 10 : 4)) {
    const dis = pickRandom(DISEASES);
    if (!c.diseases.includes(dis.name) && c.diseases.length < 3) {
      c.diseases.push(dis.name);
      addLog(state, 'Kesehatan', 'Diagnosis Medis', `Dokter mendiagnosis kamu mengalami ${dis.name}. Segera periksakan diri di menu Aktivitas!`);
    }
  }

  const allNotes = [
    ...agingNotes,
    ...eduLogs,
    ...careerLogs,
    ...econLogs,
    ...prisonLogs,
    ...npcLogs,
    ...fameLogs,
  ];
  if (allNotes.length > 0) {
    addLog(state, 'Sistem', `Ringkasan Usia ${c.age} Tahun`, allNotes.join(' '));
  }

  // Cek kematian
  const mortality = checkMortality(c);
  if (mortality.died) {
    c.alive = false;
    c.causeOfDeath = mortality.cause;
    const obit = buildObituary(c, state.world.currentYear, state.unlockedAchievements.length);
    state.obituary = obit;
    state.dynastyHistory.push({
      generation: c.generation,
      name: c.fullName,
      birthYear: c.birthYear,
      deathYear: state.world.currentYear,
      ageAtDeath: c.age,
      highestCareer: c.counters.highestCareerTitle,
      netWorth: obit.netWorth,
      childrenCount: obit.childrenCount,
      causeOfDeath: obit.causeOfDeath,
    });
    addLog(state, 'Sistem', 'Akhir Perjalanan', `${c.fullName} wafat pada usia ${c.age} tahun karena ${obit.causeOfDeath}.`);
    evaluateAchievements(state);
    archiveToGraveyard(state);
    return state;
  }

  // Pilih kejadian kehidupan tahunan (anti-repeat)
  const event = pickNextEvent(c, state.recentEventIds);
  if (event && chance(88)) {
    state.pendingEvent = event;
    state.recentEventIds = [
      { id: event.id, age: c.age },
      ...state.recentEventIds.filter((r) => r.id !== event.id).slice(0, 60),
    ];
  }

  evaluateAchievements(state);
  return state;
}

export function resolvePendingEvent(prevState: GameState, choiceId: string): GameState {
  const state = cloneState(prevState);
  if (!state.pendingEvent) return state;
  const event = state.pendingEvent;
  const choice = event.choices.find((ch) => ch.id === choiceId) ?? event.choices[0];
  const outcome = applyEventChoice(state.character, choice);
  addLog(state, event.category, event.title, outcome.text, outcome.deltaSummary);
  state.pendingEvent = null;
  evaluateAchievements(state);
  return state;
}

export function executeActivity(prevState: GameState, activityId: string): { state: GameState; ok: boolean; message: string } {
  const state = cloneState(prevState);
  const c = state.character;
  const act = ACTIVITIES.find((a) => a.id === activityId);
  if (!act) return { state, ok: false, message: 'Aktivitas tidak ditemukan.' };
  if (c.age < act.minAge || (act.maxAge && c.age > act.maxAge)) {
    return { state, ok: false, message: 'Aktivitas tidak sesuai usia saat ini.' };
  }
  if (c.inPrison && act.category !== 'Kesehatan & Kebugaran' && act.category !== 'Pendidikan & Skill') {
    return { state, ok: false, message: 'Tidak tersedia selama berada di penjara.' };
  }
  if (act.cost > 0 && !spendMoney(c, act.cost)) {
    return { state, ok: false, message: `Dana tidak cukup (butuh Rp${act.cost.toLocaleString('id-ID')}).` };
  }

  // Kriminalitas lewat sistem hukum
  if (act.crimeRisk && act.cashRange) {
    const reward = randInt(act.cashRange[0], act.cashRange[1]);
    const res = resolveCrimeAttempt(c, act.label, act.crimeRisk, reward, state.world.currentYear);
    c.stats = applyStatDelta(c.stats, act.statEffects);
    c.stats.energi = clamp(c.stats.energi - act.energyCost);
    c.counters.activitiesDone += 1;
    addLog(state, 'Kriminalitas', act.label, res.message);
    evaluateAchievements(state);
    return { state, ok: true, message: res.message };
  }

  c.stats = applyStatDelta(c.stats, act.statEffects);
  c.stats.energi = clamp(c.stats.energi - act.energyCost);
  let cashDelta = -act.cost;

  if (act.cashRange) {
    const earned = randInt(act.cashRange[0], act.cashRange[1]);
    c.cash += earned;
    cashDelta += earned;
  }
  if (act.fameDelta) c.fame.popularity = clamp(c.fame.popularity + act.fameDelta);
  if (act.followersDelta) c.fame.followers += act.followersDelta;
  if (act.id === 'donasi_amal') c.counters.donationsMade += 1;
  if (act.id === 'berobat' || act.id === 'operasi') {
    c.counters.hospitalVisits += 1;
    if (act.id === 'operasi') c.counters.surgeriesDone += 1;
    if (c.diseases.length > 0 && chance(act.id === 'operasi' ? 92 : 68)) {
      const cured = c.diseases.shift()!;
      addLog(state, 'Kesehatan', 'Sembuh!', `Perawatan berhasil menyembuhkan ${cured}.`);
    }
  }

  c.counters.activitiesDone += 1;
  const summary = summarizeDelta(act.statEffects, cashDelta);
  addLog(state, 'Sistem', act.label, act.description, summary);
  evaluateAchievements(state);
  return { state, ok: true, message: `${act.label} selesai! ${summary}` };
}

export function continueAsHeir(prevState: GameState, heirNpcId?: string): GameState {
  const state = cloneState(prevState);
  const old = state.character;
  const obit = state.obituary;
  const inheritance = obit?.inheritanceAmount ?? Math.max(0, computeNetWorth(old));

  const targetHeir =
    old.npcs.find((n) => n.id === heirNpcId && n.alive) ??
    old.npcs.find((n) => n.alive && n.relationshipType === 'Anak') ??
    old.npcs.find((n) => n.alive && n.relationshipType === 'Cucu') ??
    old.npcs.find((n) => n.alive && n.relationshipType === 'Pasangan');

  if (!targetHeir) {
    return createNewGame({}, state.slotId);
  }

  const nextChar = generateCharacter(
    {
      fullName: targetHeir.name,
      gender: targetHeir.gender,
      country: old.country,
      city: targetHeir.city,
    },
    state.world.currentYear - targetHeir.age,
    old.generation + 1
  );
  nextChar.age = targetHeir.age;
  nextChar.cash = Math.round(inheritance * 0.15);
  nextChar.bankBalance = Math.round(inheritance * 0.85);
  nextChar.highestEducation = targetHeir.age >= 22 ? 'Lulus S1' : targetHeir.age >= 18 ? 'SMA' : 'SMP';
  nextChar.ownedItems = [...old.ownedItems];
  nextChar.businesses = [...old.businesses];
  nextChar.npcs = old.npcs
    .filter((n) => n.id !== targetHeir.id && n.alive)
    .map((n) => ({
      ...n,
      relationshipType: n.relationshipType === 'Anak' ? 'Saudara' : 'Keluarga Besar',
    }));

  state.character = nextChar;
  state.pendingEvent = null;
  state.obituary = null;
  addLog(
    state,
    'Warisan',
    `Generasi ke-${nextChar.generation} Dimulai`,
    `Kamu melanjutkan dinasti sebagai ${nextChar.fullName} (usia ${nextChar.age} thn), mewarisi Rp${inheritance.toLocaleString('id-ID')} serta aset peninggalan ${old.fullName}.`
  );
  evaluateAchievements(state);
  return state;
}
