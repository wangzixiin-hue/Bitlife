import { COUNTRIES, PERSONALITY_TRAITS } from '../data/world';
import { JOBS } from '../data/careers';
import { Character, Gender, NPC, RelationshipType } from '../types/game';
import { chance, clamp, pickRandom, randInt, uid } from './utils';

export function makeRandomNpcName(countryName: string, gender: Gender, fixedLastName?: string): string {
  const c = COUNTRIES.find((x) => x.name === countryName) ?? COUNTRIES[0];
  const first = pickRandom(gender === 'Laki-laki' ? c.firstNamesMale : c.firstNamesFemale);
  const last = fixedLastName || pickRandom(c.lastNames);
  return `${first} ${last}`;
}

export function createNpc(
  countryName: string,
  city: string,
  relationshipType: RelationshipType,
  age: number,
  generation: number,
  opts?: {
    gender?: Gender;
    lastName?: string;
    wealth?: number;
    occupation?: string;
    bond?: number;
    trust?: number;
  }
): NPC {
  const gender: Gender = opts?.gender ?? (chance(50) ? 'Laki-laki' : 'Perempuan');
  const job = opts?.occupation ?? (age >= 22 && age <= 62 ? pickRandom(JOBS.filter((j) => j.category !== 'Kriminal')).title : age < 6 ? 'Balita' : age < 22 ? 'Pelajar' : 'Pensiunan');
  const trait = pickRandom(PERSONALITY_TRAITS).label;
  return {
    id: uid('npc'),
    name: makeRandomNpcName(countryName, gender, opts?.lastName),
    age,
    gender,
    occupation: job,
    personality: trait,
    city,
    wealth: opts?.wealth ?? randInt(5_000_000, 150_000_000),
    health: randInt(68, 98),
    relationshipType,
    bond: opts?.bond ?? randInt(48, 82),
    trust: opts?.trust ?? randInt(45, 80),
    alive: true,
    isHeirEligible: relationshipType === 'Anak' || relationshipType === 'Cucu',
    generation,
    history: [`Berhubungan sebagai ${relationshipType} denganmu.`],
    avatarHue: randInt(0, 359),
  };
}

export function seedInitialFamily(c: Character): void {
  const parts = c.fullName.split(' ');
  const lastName = parts.length > 1 ? parts[parts.length - 1] : undefined;
  const familyWealthBase =
    c.backgroundId === 'miliarder'
      ? 5_000_000_000
      : c.backgroundId === 'kaya'
      ? 800_000_000
      : c.backgroundId === 'menengah'
      ? 120_000_000
      : c.backgroundId === 'miskin'
      ? 5_000_000
      : 45_000_000;

  const father = createNpc(c.country, c.city, 'Ayah', randInt(25, 38), c.generation - 1, {
    gender: 'Laki-laki',
    lastName,
    wealth: familyWealthBase,
    bond: randInt(65, 92),
    trust: randInt(68, 94),
  });
  const mother = createNpc(c.country, c.city, 'Ibu', randInt(23, 35), c.generation - 1, {
    gender: 'Perempuan',
    wealth: Math.round(familyWealthBase * 0.6),
    bond: randInt(72, 96),
    trust: randInt(74, 96),
  });
  father.spouseId = mother.id;
  mother.spouseId = father.id;

  c.npcs.push(father, mother);

  // 0-2 saudara kandung
  const siblingCount = randInt(0, 2);
  for (let i = 0; i < siblingCount; i++) {
    c.npcs.push(
      createNpc(c.country, c.city, 'Saudara', randInt(0, 8), c.generation, {
        lastName,
        wealth: randInt(0, 5_000_000),
        occupation: 'Anak-anak',
        bond: randInt(52, 84),
        trust: randInt(50, 82),
      })
    );
  }
}

export function simulateAutonomousNpcs(c: Character, year: number): string[] {
  const logs: string[] = [];
  const countryObj = COUNTRIES.find((x) => x.name === c.country) ?? COUNTRIES[0];

  for (const npc of c.npcs) {
    if (!npc.alive) continue;

    npc.age += 1;

    // Perubahan kesehatan alami
    if (npc.age >= 55) npc.health = clamp(npc.health - randInt(1, 5));
    else if (npc.age >= 40) npc.health = clamp(npc.health - randInt(0, 2));

    // Perkembangan pekerjaan & kekayaan NPC mandiri
    if (npc.age === 6 && npc.occupation === 'Balita') {
      npc.occupation = 'Pelajar SD';
    } else if (npc.age === 18 && npc.occupation.includes('Pelajar')) {
      npc.occupation = pickRandom(JOBS.filter((j) => j.category !== 'Kriminal')).title;
      npc.history.push(`Mulai bekerja sebagai ${npc.occupation} (${year}).`);
    } else if (npc.age >= 22 && npc.age <= 62 && chance(8)) {
      const nextJob = pickRandom(JOBS.filter((j) => j.category !== 'Kriminal')).title;
      npc.occupation = nextJob;
      npc.history.push(`Pindah karier menjadi ${nextJob} (${year}).`);
    }

    if (npc.age >= 22 && npc.age <= 65) {
      const wealthDelta = randInt(-10_000_000, 45_000_000);
      npc.wealth = Math.max(0, npc.wealth + wealthDelta);
      if (wealthDelta > 35_000_000 && chance(30)) {
        logs.push(`${npc.name} (${npc.relationshipType}) sukses meningkatkan pendapatannya tahun ini.`);
      }
    }

    // NPC pindah kota sesekali
    if (npc.age >= 20 && npc.relationshipType !== 'Pasangan' && npc.relationshipType !== 'Anak' && chance(4)) {
      const newCity = pickRandom(countryObj.cities);
      if (newCity !== npc.city) {
        npc.city = newCity;
        npc.history.push(`Pindah ke kota ${newCity} (${year}).`);
      }
    }

    // Anak tumbuh dewasa dan berpotensi punya anak (cucu pemain!)
    if (npc.relationshipType === 'Anak' && npc.age >= 24 && npc.age <= 38 && chance(9)) {
      const existingGrandkids = c.npcs.filter((x) => x.relationshipType === 'Cucu').length;
      if (existingGrandkids < 6) {
        const grandchild = createNpc(c.country, npc.city, 'Cucu', 0, c.generation + 2, {
          occupation: 'Balita',
          wealth: 0,
          bond: randInt(72, 92),
          trust: randInt(75, 95),
        });
        c.npcs.push(grandchild);
        npc.history.push(`Melahirkan ${grandchild.name} (${year}).`);
        logs.push(`Kabar bahagia! ${npc.name} dikaruniai seorang anak bernama ${grandchild.name}.`);
      }
    }

    // Sedikit peluruhan bond jika jarang berinteraksi
    if (npc.relationshipType !== 'Ayah' && npc.relationshipType !== 'Ibu' && chance(35)) {
      npc.bond = clamp(npc.bond - 1);
    }

    // Risiko meninggal dunia untuk NPC
    let deathProb = 0;
    if (npc.age >= 68) deathProb = (npc.age - 67) * 0.85;
    if (npc.age >= 82) deathProb += 5;
    if (npc.health <= 10) deathProb += 18;
    if (deathProb > 0 && chance(deathProb)) {
      npc.alive = false;
      npc.history.push(`Wafat pada usia ${npc.age} tahun (${year}).`);
      logs.push(`${npc.relationshipType}mu, ${npc.name}, meninggal dunia pada usia ${npc.age} tahun.`);

      // Warisan kecil dari orang tua ketika wafat
      if ((npc.relationshipType === 'Ayah' || npc.relationshipType === 'Ibu') && npc.wealth > 0) {
        const share = Math.round(npc.wealth * 0.5);
        c.bankBalance += share;
        logs.push(`Kamu menerima warisan sebesar Rp${share.toLocaleString('id-ID')} dari mendiang ${npc.name}.`);
      }
    }
  }

  return logs;
}
